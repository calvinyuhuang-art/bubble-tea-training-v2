import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import OwnerDashboardBackLink from '../../components/OwnerDashboardBackLink.jsx';
import OwnerViewingNotice from '../../components/OwnerViewingNotice.jsx';
import { ROLES } from '../../roles/roles.js';
import {
  approveAiDraft,
  assignAiDraft,
  generateNextExamDraft,
  getManualQuestionOptions,
  regenerateAiDraftQuestions,
  saveManualDraftQuestion,
} from '../../services/aiApi.js';
import { getCurrentAssignment } from '../../services/assignmentsApi.js';
import { getTrainees } from '../../services/managerApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';
import {
  getTraineeHistory,
  resetTraineeData,
} from '../../services/submissionsApi.js';

const AI_DRAFT_QUESTION_COUNT = 10;
const ACTIVE_ASSIGNMENT_GENERATION_MESSAGE =
  'Next exam already assigned. Wait for trainee to complete the assigned exam before generating another draft.';

const emptyTraineeProfile = {
  traineeName: '',
  traineeUsername: null,
  traineeEmail: '',
  trainingStatus: 'Not started',
  currentExamNumber: 1,
  roundHistory: [],
  currentWeakAreas: [],
  repeatedWeakAreas: [],
  recipeMistakeHistory: [],
};

function normalizeQuestionKey(value) {
  return String(value || '').trim().toLowerCase();
}

function getDraftQuestionKey(question) {
  return normalizeQuestionKey(question?.drinkCondition || question?.questionText);
}

function getDrinkFamilyKeyFromCondition(drinkCondition) {
  return normalizeQuestionKey(drinkCondition)
    .replace(/\bmedium\b/g, ' ')
    .replace(/\blarge\b/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\bsugar\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sortSugarLevels(left, right) {
  const numericDelta = Number(left) - Number(right);
  return Number.isFinite(numericDelta) && numericDelta !== 0
    ? numericDelta
    : String(left).localeCompare(String(right));
}

function normalizeManualQuestionOptions(options) {
  if (!Array.isArray(options) && options && typeof options === 'object') {
    return {
      drinks: Array.isArray(options.drinks) ? options.drinks : [],
      recipes: Array.isArray(options.recipes) ? options.recipes : [],
    };
  }

  if (!Array.isArray(options)) {
    return { drinks: [], recipes: [] };
  }

  const drinkMap = new Map();

  options.forEach((recipe) => {
    if (!recipe?.drinkName) {
      return;
    }

    if (!drinkMap.has(recipe.drinkName)) {
      drinkMap.set(recipe.drinkName, {
        drinkName: recipe.drinkName,
        sizes: new Set(),
        sugarLevelsBySize: new Map(),
      });
    }

    const drinkOption = drinkMap.get(recipe.drinkName);

    if (recipe.size) {
      drinkOption.sizes.add(recipe.size);

      if (!drinkOption.sugarLevelsBySize.has(recipe.size)) {
        drinkOption.sugarLevelsBySize.set(recipe.size, new Set());
      }

      if (recipe.sugarLevel) {
        drinkOption.sugarLevelsBySize
          .get(recipe.size)
          .add(String(recipe.sugarLevel));
      }
    }
  });

  const drinks = Array.from(drinkMap.values())
    .map((drinkOption) => ({
      drinkName: drinkOption.drinkName,
      sizes: Array.from(drinkOption.sizes).sort((left, right) =>
        String(left).localeCompare(String(right)),
      ),
      sugarLevelsBySize: Object.fromEntries(
        Array.from(drinkOption.sugarLevelsBySize.entries()).map(
          ([size, sugarLevels]) => [
            size,
            Array.from(sugarLevels).sort(sortSugarLevels),
          ],
        ),
      ),
    }))
    .sort((left, right) => left.drinkName.localeCompare(right.drinkName));

  return {
    drinks,
    recipes: options,
  };
}

export default function TraineeProfilePage() {
  const navigate = useNavigate();
  const user = getSessionUser();
  const isOwner = user?.role === ROLES.owner;
  const [searchParams] = useSearchParams();
  const requestedTraineeUsername = searchParams.get('traineeUsername') || '';
  const legacyTraineeName = searchParams.get('traineeName') || '';
  const [profile, setProfile] = useState(emptyTraineeProfile);
  const [fallbackMessage, setFallbackMessage] = useState(
    'Select a trainee to load training history.',
  );
  const [status, setStatus] = useState('loading');
  const [profileReloadKey, setProfileReloadKey] = useState(0);
  const [aiDraftState, setAiDraftState] = useState('idle');
  const [aiMessage, setAiMessage] = useState('');
  const [aiDraftExam, setAiDraftExam] = useState(null);
  const [draftActionState, setDraftActionState] = useState('idle');
  const [selectedDraftQuestionKeys, setSelectedDraftQuestionKeys] = useState(
    () => new Set(),
  );
  const [manualQuestionOptions, setManualQuestionOptions] = useState({
    drinks: [],
    recipes: [],
  });
  const initializedDraftSelectionId = useRef(null);
  const [manualBuilderState, setManualBuilderState] = useState({
    targetIndex: null,
    drinkName: '',
    size: '',
    sugarLevel: '',
    drinkCondition: '',
    selectedComponentNames: [],
    status: 'idle',
    message: '',
  });
  const [trainees, setTrainees] = useState([]);
  const [selectedTraineeUsername, setSelectedTraineeUsername] = useState('');
  const [resetReason, setResetReason] = useState('');
  const [resetState, setResetState] = useState('idle');
  const [resetMessage, setResetMessage] = useState('');
  const [currentActiveAssignment, setCurrentActiveAssignment] = useState(null);

  const selectedTrainee =
    trainees.find((trainee) => trainee.username === selectedTraineeUsername) ||
    null;
  const traineeDisplayName =
    profile.traineeName ||
    selectedTrainee?.displayName ||
    legacyTraineeName ||
    'No trainee selected';
  const traineeHistoryIdentity =
    selectedTraineeUsername || requestedTraineeUsername || legacyTraineeName;
  const currentDraftQuestionKeys =
    aiDraftExam?.draftQuestions?.map(getDraftQuestionKey).filter(Boolean) || [];
  const selectedCurrentDraftQuestionCount = currentDraftQuestionKeys.filter(
    (questionKey) => selectedDraftQuestionKeys.has(questionKey),
  ).length;
  const draftQuestionCount = aiDraftExam?.draftQuestions?.length || 0;
  const allDraftQuestionsSelected =
    draftQuestionCount === AI_DRAFT_QUESTION_COUNT &&
    selectedCurrentDraftQuestionCount === AI_DRAFT_QUESTION_COUNT;
  const draftQuestionsToGenerate = Math.max(
    AI_DRAFT_QUESTION_COUNT - selectedCurrentDraftQuestionCount,
    0,
  );
  const manualDrinkOptions = manualQuestionOptions.drinks || [];
  const manualRecipeOptions = manualQuestionOptions.recipes || [];
  const selectedManualDrink =
    manualDrinkOptions.find(
      (drink) => drink.drinkName === manualBuilderState.drinkName,
    ) || null;
  const selectedManualRecipe =
    manualRecipeOptions.find(
      (recipe) =>
        recipe.drinkName === manualBuilderState.drinkName &&
        recipe.size === manualBuilderState.size &&
        recipe.sugarLevel === manualBuilderState.sugarLevel,
    ) || null;
  const manualSizeOptions = selectedManualDrink?.sizes || [];
  const manualSugarOptions =
    selectedManualDrink?.sugarLevelsBySize?.[manualBuilderState.size] || [];
  const selectedManualDrinkFamilyKey = normalizeQuestionKey(
    selectedManualRecipe?.drinkName,
  );
  const selectedManualConditionFamilyKey = getDrinkFamilyKeyFromCondition(
    manualBuilderState.drinkCondition,
  );
  const isManualDuplicateDrinkFamily =
    Boolean(selectedManualRecipe) &&
    aiDraftExam?.draftQuestions?.some((question, index) => {
      if (index === manualBuilderState.targetIndex) {
        return false;
      }

      const sourceRecipe =
        question.source?.type === 'recipeBank'
          ? manualRecipeOptions.find(
              (recipe) => recipe.recipeId === question.source.recipeId,
            )
          : manualRecipeOptions.find(
              (recipe) =>
                normalizeQuestionKey(recipe.drinkCondition) ===
                normalizeQuestionKey(question.drinkCondition),
            );
      const questionFamilyKey =
        normalizeQuestionKey(sourceRecipe?.drinkName) ||
        getDrinkFamilyKeyFromCondition(question.drinkCondition);

      return (
        questionFamilyKey &&
        (questionFamilyKey === selectedManualDrinkFamilyKey ||
          questionFamilyKey === selectedManualConditionFamilyKey)
      );
    });

  useEffect(() => {
    if (!aiDraftExam?.draftId || !aiDraftExam?.draftQuestions) {
      initializedDraftSelectionId.current = null;
      setSelectedDraftQuestionKeys(new Set());
      return;
    }

    if (initializedDraftSelectionId.current === aiDraftExam.draftId) {
      return;
    }

    initializedDraftSelectionId.current = aiDraftExam.draftId;
    setSelectedDraftQuestionKeys(
      new Set(aiDraftExam.draftQuestions.map(getDraftQuestionKey).filter(Boolean)),
    );
  }, [aiDraftExam?.draftId, aiDraftExam?.draftQuestions]);

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      if (!traineeHistoryIdentity) {
        setProfile(emptyTraineeProfile);
        setFallbackMessage('Select a trainee to load training history.');
        setStatus('loaded');
        return;
      }

      try {
        const loadedProfile = await getTraineeHistory(traineeHistoryIdentity);

        if (isMounted) {
          setProfile(loadedProfile);
          setFallbackMessage('');
          setStatus('loaded');
        }
      } catch {
        if (isMounted) {
          setProfile(emptyTraineeProfile);
          setFallbackMessage(
            'Trainee history is unavailable from the backend.',
          );
          setStatus('fallback');
        }
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [traineeHistoryIdentity, profileReloadKey]);

  useEffect(() => {
    let isMounted = true;

    async function loadTrainees() {
      try {
        const loadedTrainees = await getTrainees();

        if (!isMounted) {
          return;
        }

        setTrainees(loadedTrainees);
        const matchingTrainee = loadedTrainees.find(
          (trainee) =>
            trainee.username === requestedTraineeUsername ||
            (!requestedTraineeUsername &&
              legacyTraineeName &&
              trainee.displayName === legacyTraineeName),
        );
        setSelectedTraineeUsername(
          matchingTrainee?.username || loadedTrainees[0]?.username || '',
        );
      } catch {
        if (isMounted) {
          setTrainees([]);
          setSelectedTraineeUsername('');
        }
      }
    }

    loadTrainees();

    return () => {
      isMounted = false;
    };
  }, [requestedTraineeUsername, legacyTraineeName]);

  useEffect(() => {
    let isMounted = true;
    const targetTraineeUsername =
      selectedTraineeUsername || profile.traineeUsername;

    async function loadCurrentAssignment() {
      if (!targetTraineeUsername) {
        setCurrentActiveAssignment(null);
        return;
      }

      try {
        const assignment = await getCurrentAssignment(targetTraineeUsername);

        if (isMounted) {
          setCurrentActiveAssignment(assignment);
        }
      } catch {
        if (isMounted) {
          setCurrentActiveAssignment(null);
        }
      }
    }

    loadCurrentAssignment();

    return () => {
      isMounted = false;
    };
  }, [selectedTraineeUsername, profile.traineeUsername]);

  async function handleGenerateDraft() {
    const targetTraineeUsername =
      selectedTraineeUsername || profile.traineeUsername;

    if (!targetTraineeUsername) {
      setAiMessage('Select a trainee before generating an AI draft.');
      return;
    }

    if (currentActiveAssignment) {
      setAiMessage(ACTIVE_ASSIGNMENT_GENERATION_MESSAGE);
      return;
    }

    setAiDraftState('loading');
    setAiMessage('');
    setAiDraftExam(null);

    try {
      const response = await generateNextExamDraft({
        traineeUsername: targetTraineeUsername,
        numberOfQuestions: 10,
        generatedByUsername: user?.username,
      });

      if (response.aiEnabled && response.draftExam) {
        setAiDraftExam(response.draftExam);
        setAiMessage(response.message || 'AI draft generated successfully.');
        setAiDraftState('loaded');
        return;
      }

      setAiMessage(response.message || 'AI exam generation is unavailable.');
      setAiDraftState('message');
    } catch (error) {
      setAiMessage(error.message || 'Failed to generate AI exam draft.');
      setAiDraftState('error');
    }
  }

  async function handleApproveDraft() {
    if (!aiDraftExam?.draftId) {
      setAiMessage('Generate a validated AI draft before approving.');
      return;
    }

    if (!allDraftQuestionsSelected) {
      setAiMessage('Select all 10 questions before approving this draft.');
      return;
    }

    setDraftActionState('approving');
    setAiMessage('');

    try {
      const response = await approveAiDraft({
        draftId: aiDraftExam.draftId,
        approvedByUsername: user?.username,
      });

      setAiDraftExam(response.draftExam);
      setAiMessage('AI draft approved for assignment.');
      setDraftActionState('idle');
    } catch (error) {
      setAiMessage(error.message || 'Failed to approve AI draft.');
      setDraftActionState('idle');
    }
  }

  function handleDraftQuestionSelection(question, checked) {
    const questionKey = getDraftQuestionKey(question);

    if (!questionKey) {
      return;
    }

    setSelectedDraftQuestionKeys((currentKeys) => {
      const nextKeys = new Set(currentKeys);

      if (checked) {
        nextKeys.add(questionKey);
      } else {
        nextKeys.delete(questionKey);
      }

      return nextKeys;
    });
  }

  async function handleRegenerateDraftQuestions() {
    if (!aiDraftExam?.draftId) {
      setAiMessage('Generate a validated AI draft before regenerating questions.');
      return;
    }

    if (aiDraftExam.approvalStatus !== 'draft') {
      setAiMessage('Only draft AI exams can be regenerated.');
      return;
    }

    if (draftQuestionsToGenerate <= 0) {
      setAiMessage('Uncheck at least one question before regenerating.');
      return;
    }

    setDraftActionState('regenerating');
    setAiMessage('');

    try {
      const response = await regenerateAiDraftQuestions({
        draftId: aiDraftExam.draftId,
        selectedQuestionKeys: currentDraftQuestionKeys.filter((questionKey) =>
          selectedDraftQuestionKeys.has(questionKey),
        ),
      });

      setAiDraftExam(response.draftExam);
      setSelectedDraftQuestionKeys(
        new Set(
          response.draftExam.draftQuestions.map(getDraftQuestionKey).filter(Boolean),
        ),
      );
      setAiMessage(
        `${draftQuestionsToGenerate} question(s) regenerated. All draft questions are selected.`,
      );
      setDraftActionState('idle');
    } catch (error) {
      setAiMessage(error.message || 'Failed to regenerate AI draft questions.');
      setDraftActionState('idle');
    }
  }

  async function handleOpenManualBuilder(question, index) {
    setManualBuilderState({
      targetIndex: index,
      drinkName: '',
      size: '',
      sugarLevel: '',
      drinkCondition: '',
      selectedComponentNames: [],
      status: 'loading',
      message: '',
    });

    try {
      const hasLoadedManualOptions =
        manualQuestionOptions.drinks.length > 0 ||
        manualQuestionOptions.recipes.length > 0;
      const response = hasLoadedManualOptions
        ? { options: manualQuestionOptions }
        : await getManualQuestionOptions();
      const options = normalizeManualQuestionOptions(response.options);

      setManualQuestionOptions(options);
      setManualBuilderState({
        targetIndex: index,
        targetQuestionKey: getDraftQuestionKey(question),
        drinkName: '',
        size: '',
        sugarLevel: '',
        drinkCondition: '',
        selectedComponentNames: [],
        status: 'idle',
        message:
          options.drinks.length === 0 ? 'No drink options available.' : '',
      });
    } catch (error) {
      setManualBuilderState((currentState) => ({
        ...currentState,
        status: 'error',
        message: error.message || 'Failed to load manual question options.',
      }));
    }
  }

  function handleCancelManualBuilder() {
    setManualBuilderState({
      targetIndex: null,
      drinkName: '',
      size: '',
      sugarLevel: '',
      drinkCondition: '',
      selectedComponentNames: [],
      status: 'idle',
      message: '',
    });
  }

  function handleManualDrinkNameChange(drinkName) {
    setManualBuilderState((currentState) => ({
      ...currentState,
      drinkName,
      size: '',
      sugarLevel: '',
      drinkCondition: '',
      selectedComponentNames: [],
      message: '',
    }));
  }

  function handleManualSizeChange(size) {
    setManualBuilderState((currentState) => ({
      ...currentState,
      size,
      sugarLevel: '',
      drinkCondition: '',
      selectedComponentNames: [],
      message: '',
    }));
  }

  function handleManualSugarLevelChange(sugarLevel) {
    const nextRecipe = manualRecipeOptions.find(
      (recipe) =>
        recipe.drinkName === manualBuilderState.drinkName &&
        recipe.size === manualBuilderState.size &&
        recipe.sugarLevel === sugarLevel,
    );

    setManualBuilderState((currentState) => ({
      ...currentState,
      sugarLevel,
      drinkCondition: nextRecipe?.drinkCondition || '',
      selectedComponentNames: [],
      message: '',
    }));
  }

  function handleManualComponentToggle(componentName, checked) {
    setManualBuilderState((currentState) => {
      const selectedNames = new Set(currentState.selectedComponentNames);

      if (checked) {
        selectedNames.add(componentName);
      } else {
        selectedNames.delete(componentName);
      }

      return {
        ...currentState,
        selectedComponentNames: Array.from(selectedNames),
        message: '',
      };
    });
  }

  async function handleSaveManualQuestion() {
    if (!aiDraftExam?.draftId || manualBuilderState.targetIndex === null) {
      setManualBuilderState((currentState) => ({
        ...currentState,
        status: 'error',
        message: 'Select a draft question to replace.',
      }));
      return;
    }

    if (!manualBuilderState.drinkCondition) {
      setManualBuilderState((currentState) => ({
        ...currentState,
        status: 'error',
        message: 'Select drink name, size, and sugar level.',
      }));
      return;
    }

    if (manualBuilderState.selectedComponentNames.length === 0) {
      setManualBuilderState((currentState) => ({
        ...currentState,
        status: 'error',
        message: 'Select at least one test area.',
      }));
      return;
    }

    setManualBuilderState((currentState) => ({
      ...currentState,
      status: 'saving',
      message: '',
    }));

    try {
      const response = await saveManualDraftQuestion({
        draftId: aiDraftExam.draftId,
        targetQuestionKey: manualBuilderState.targetQuestionKey,
        targetIndex: manualBuilderState.targetIndex,
        drinkCondition: manualBuilderState.drinkCondition,
        selectedComponentNames: manualBuilderState.selectedComponentNames,
      });

      setAiDraftExam(response.draftExam);
      setSelectedDraftQuestionKeys((currentKeys) => {
        const nextKeys = new Set(currentKeys);
        const updatedQuestion =
          response.draftExam.draftQuestions[manualBuilderState.targetIndex];
        const updatedQuestionKey = getDraftQuestionKey(updatedQuestion);

        if (updatedQuestionKey) {
          nextKeys.add(updatedQuestionKey);
        }

        return nextKeys;
      });
      setAiMessage('Manual question saved.');
      handleCancelManualBuilder();
    } catch (error) {
      setManualBuilderState((currentState) => ({
        ...currentState,
        status: 'error',
        message: error.message || 'Failed to save manual question.',
      }));
    }
  }

  async function handleAssignDraft() {
    if (!aiDraftExam?.draftId || aiDraftExam.approvalStatus !== 'approved') {
      setAiMessage('Approve the AI draft before assigning it.');
      return;
    }

    if (!selectedTrainee) {
      setAiMessage('Select a trainee before assigning the AI draft.');
      return;
    }

    setDraftActionState('assigning');
    setAiMessage('');

    try {
      const response = await assignAiDraft({
        draftId: aiDraftExam.draftId,
        traineeUsername: selectedTrainee.username,
        assignedByUsername: user?.username,
      });

      setAiDraftExam(response.draftExam);
      setCurrentActiveAssignment(response.assignment);
      setAiMessage(
        `${response.assignment.assignedExam.examTitle} assigned to ${response.assignment.traineeName}.`,
      );
      setDraftActionState('idle');
    } catch (error) {
      setAiMessage(error.message || 'Failed to assign AI draft.');
      setDraftActionState('idle');
    }
  }

  function handlePrintReport() {
    window.print();
  }

  async function handleResetTraineeData() {
    const targetUsername = profile.traineeUsername || selectedTrainee?.username;

    if (!targetUsername) {
      setResetMessage('Select a trainee before resetting training data.');
      return;
    }

    const confirmed = window.confirm(
      `Reset training data for ${traineeDisplayName}? This will remove submissions and reset assignments for this trainee only.`,
    );

    if (!confirmed) {
      return;
    }

    setResetState('resetting');
    setResetMessage('');

    try {
      const resetLog = await resetTraineeData({
        traineeUsername: targetUsername,
        actorUsername: user?.username,
        reason: resetReason,
      });

      setResetMessage(
        `Reset complete. Removed ${resetLog.affectedSummary.submissionsRemoved} submission(s) and reset ${resetLog.affectedSummary.assignmentsReset} assignment(s).`,
      );
      setResetReason('');
      setProfileReloadKey((currentKey) => currentKey + 1);
      setResetState('idle');
    } catch (error) {
      setResetMessage(error.message || 'Unable to reset trainee data.');
      setResetState('idle');
    }
  }

  return (
    <section className="profile-page trainee-report" aria-labelledby="profile-title">
      <header className="profile-header">
        <div>
          <p className="eyebrow">Trainee report</p>
          <h1 id="profile-title">{traineeDisplayName}</h1>
          <OwnerViewingNotice />
          <p className="profile-viewing-label">
            Viewing trainee: {traineeDisplayName}
          </p>
          {fallbackMessage ? (
            <p className="review-note">{fallbackMessage}</p>
          ) : null}
          {status === 'loading' ? <p>Loading trainee history...</p> : null}
        </div>
      </header>

      <div className="page-action-row no-print">
        <OwnerDashboardBackLink />
        {!isOwner ? (
          <button
            className="secondary-action"
            type="button"
            onClick={() => navigate('/manager')}
          >
            Back to Manager Dashboard
          </button>
        ) : null}
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate('/manager/submissions')}
        >
          Back to Submissions
        </button>
        <button
          className="secondary-action"
          type="button"
          onClick={handlePrintReport}
        >
          Print / Export PDF
        </button>
      </div>

      <section className="profile-summary" aria-label="Trainee identity">
        <div>
          <span>Name</span>
          <strong>{traineeDisplayName}</strong>
        </div>
        <div>
          <span>Username</span>
          <strong>{profile.traineeUsername || selectedTrainee?.username || 'Unknown'}</strong>
        </div>
        <div>
          <span>Email</span>
          <strong>{profile.traineeEmail || selectedTrainee?.email || 'Not available'}</strong>
        </div>
        <div>
          <span>Report Generated</span>
          <strong>{new Date().toLocaleString()}</strong>
        </div>
      </section>

      <section className="profile-section no-print" aria-labelledby="reset-title">
        <div className="profile-section-header">
          <div>
            <h2 id="reset-title">Reset Trainee Data</h2>
            <p className="review-note">
              Removes this trainee's submissions and marks assignments as reset.
            </p>
          </div>
        </div>
        <label className="reset-reason-field" htmlFor="reset-reason">
          Reason
          <textarea
            id="reset-reason"
            value={resetReason}
            onChange={(event) => setResetReason(event.target.value)}
            placeholder="Optional reason for the reset"
            rows={3}
          />
        </label>
        <button
          className="secondary-action danger-action"
          type="button"
          onClick={handleResetTraineeData}
          disabled={resetState === 'resetting'}
        >
          {resetState === 'resetting' ? 'Resetting...' : 'Reset Trainee Data'}
        </button>
        {resetMessage ? <p className="review-note">{resetMessage}</p> : null}
      </section>

      <section className="profile-section no-print" aria-labelledby="ai-draft-title">
        <div className="profile-section-header">
          <div>
            <h2 id="ai-draft-title">Next Exam Draft</h2>
            <p className="review-note">AI-generated draft for manager review</p>
          </div>
          <button
            className="primary-action"
            type="button"
            onClick={handleGenerateDraft}
            disabled={aiDraftState === 'loading' || Boolean(currentActiveAssignment)}
          >
            {aiDraftState === 'loading'
              ? 'Generating Draft...'
              : 'Generate Next Exam Draft'}
          </button>
        </div>

        {currentActiveAssignment ? (
          <p className="review-note">{ACTIVE_ASSIGNMENT_GENERATION_MESSAGE}</p>
        ) : null}
        {aiMessage ? <p className="review-note">{aiMessage}</p> : null}

        {aiDraftExam ? (
          <div className="ai-draft-panel">
            <div className="ai-draft-summary">
              <div>
                <span>Draft ID</span>
                <strong>{aiDraftExam.draftId || 'Not persisted'}</strong>
              </div>
              <div>
                <span>Exam Title</span>
                <strong>{aiDraftExam.examTitle}</strong>
              </div>
              <div>
                <span>Trainee</span>
                <strong>{aiDraftExam.traineeName}</strong>
              </div>
              <div>
                <span>Validation</span>
                <strong>
                  {aiDraftExam.validationStatus === 'validated'
                    ? 'Backend Validated'
                    : aiDraftExam.validationStatus || 'Unavailable'}
                </strong>
              </div>
              <div>
                <span>Approval</span>
                <strong>{aiDraftExam.approvalStatus || 'draft'}</strong>
              </div>
              {aiDraftExam.assignedAssignmentId ? (
                <div>
                  <span>Assignment</span>
                  <strong>{aiDraftExam.assignedAssignmentId}</strong>
                </div>
              ) : null}
            </div>

            <div className="ai-draft-actions">
              <div className="ai-regeneration-control">
                <span>
                  {selectedCurrentDraftQuestionCount} selected {'\u2192'}{' '}
                  {draftQuestionsToGenerate} will be generated
                </span>
                <button
                  className="secondary-action"
                  type="button"
                  onClick={handleRegenerateDraftQuestions}
                  disabled={
                    draftActionState !== 'idle' ||
                    aiDraftExam.approvalStatus !== 'draft' ||
                    draftQuestionsToGenerate === 0
                  }
                >
                  {draftActionState === 'regenerating'
                    ? 'Regenerating...'
                    : 'Regenerate Missing Questions'}
                </button>
              </div>

              <button
                className="primary-action"
                type="button"
                onClick={handleApproveDraft}
                disabled={
                  draftActionState !== 'idle' ||
                  aiDraftExam.validationStatus !== 'validated' ||
                  aiDraftExam.approvalStatus !== 'draft' ||
                  !allDraftQuestionsSelected
                }
              >
                {draftActionState === 'approving'
                  ? 'Approving...'
                  : 'Approve Draft'}
              </button>
              {aiDraftExam.approvalStatus === 'draft' &&
              !allDraftQuestionsSelected ? (
                <p className="review-note">
                  Select all 10 questions before approving this draft.
                </p>
              ) : null}

              <label className="assignment-select" htmlFor="ai-draft-trainee">
                Assign to trainee
                <select
                  id="ai-draft-trainee"
                  value={selectedTraineeUsername}
                  onChange={(event) =>
                    setSelectedTraineeUsername(event.target.value)
                  }
                  disabled={
                    trainees.length === 0 ||
                    aiDraftExam.approvalStatus !== 'approved'
                  }
                >
                  {trainees.map((trainee) => (
                    <option key={trainee.username} value={trainee.username}>
                      {trainee.displayName} ({trainee.username})
                    </option>
                  ))}
                </select>
              </label>

              <button
                className="primary-action"
                type="button"
                onClick={handleAssignDraft}
                disabled={
                  draftActionState !== 'idle' ||
                  !selectedTrainee ||
                  aiDraftExam.approvalStatus !== 'approved'
                }
              >
                {draftActionState === 'assigning'
                  ? 'Assigning...'
                  : 'Assign Approved Draft'}
              </button>
            </div>

            <div className="ai-target-weak-areas">
              <span>Target Weak Areas</span>
              {aiDraftExam.targetWeakAreas.length > 0 ? (
                <ul>
                  {aiDraftExam.targetWeakAreas.map((weakArea) => (
                    <li key={weakArea}>{weakArea}</li>
                  ))}
                </ul>
              ) : (
                <p>No weak areas supplied by AI.</p>
              )}
            </div>

            {aiDraftExam.planSummary ? (
              <div className="ai-plan-summary">
                <div className="ai-plan-summary-heading">
                  <span>Plan Summary</span>
                  <strong>{aiDraftExam.planSummary.examSize} questions</strong>
                </div>
                <div className="ai-plan-makeup-list">
                  {aiDraftExam.planSummary.makeup.map((item, index) => (
                    <article
                      className="ai-plan-makeup-item"
                      key={`${item.sourceType}-${item.category}-${index}`}
                    >
                      <div>
                        <strong>
                          {item.count} from {item.sourceType}
                        </strong>
                        {item.category ? <span>{item.category}</span> : null}
                      </div>
                      <p>{item.reason}</p>
                    </article>
                  ))}
                </div>
                <div className="ai-plan-distribution">
                  {aiDraftExam.planSummary.targetedWeakPatterns ? (
                    <div className="ai-plan-patterns">
                      <span>Targeted Patterns</span>
                      <p>
                        {aiDraftExam.planSummary.targetedWeakPatterns.join(
                          ' | ',
                        )}
                      </p>
                    </div>
                  ) : null}
                  {aiDraftExam.planSummary.sizeDistribution ? (
                    <div>
                      <span>Size</span>
                      <p>
                        {Object.entries(
                          aiDraftExam.planSummary.sizeDistribution,
                        )
                          .map(([size, count]) => `${size}: ${count}`)
                          .join(' | ')}
                      </p>
                    </div>
                  ) : null}
                  {aiDraftExam.planSummary.sugarDistribution ? (
                    <div>
                      <span>Sugar</span>
                      <p>
                        {Object.entries(
                          aiDraftExam.planSummary.sugarDistribution,
                        )
                          .map(([sugar, count]) => `${sugar}: ${count}`)
                          .join(' | ')}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="ai-draft-question-list">
              {aiDraftExam.draftQuestions.map((question, index) => (
                <article
                  className="ai-draft-question-item"
                  key={`${question.drinkCondition}-${index}`}
                >
                  {(() => {
                    const isManualBuilderOpenForQuestion =
                      manualBuilderState.targetIndex === index;

                    return (
                      <>
                  <div className="question-heading">
                    <label className="ai-draft-question-select">
                      <input
                        type="checkbox"
                        checked={selectedDraftQuestionKeys.has(
                          getDraftQuestionKey(question),
                        )}
                        disabled={aiDraftExam.approvalStatus !== 'draft'}
                        onChange={(event) =>
                          handleDraftQuestionSelection(
                            question,
                            event.target.checked,
                          )
                        }
                      />
                      <span>Draft Question {index + 1}</span>
                    </label>
                    <strong>{question.questionText}</strong>
                  </div>
                  <p>{question.drinkCondition}</p>
                  {aiDraftExam.approvalStatus === 'draft' &&
                  !selectedDraftQuestionKeys.has(getDraftQuestionKey(question)) ? (
                    <button
                      className="secondary-action manual-question-action"
                      type="button"
                      onClick={() => handleOpenManualBuilder(question, index)}
                    >
                      Manually Create
                    </button>
                  ) : null}

                  {isManualBuilderOpenForQuestion ? (
                    <div className="manual-question-builder">
                      <label>
                        Drink Name
                        <select
                          value={manualBuilderState.drinkName}
                          onChange={(event) =>
                            handleManualDrinkNameChange(event.target.value)
                          }
                          disabled={
                            manualBuilderState.status === 'loading' ||
                            manualBuilderState.status === 'saving'
                          }
                        >
                          <option value="">Select drink</option>
                          {manualBuilderState.status === 'loading' ? (
                            <option value="" disabled>
                              Loading drink options...
                            </option>
                          ) : null}
                          {manualBuilderState.status !== 'loading' &&
                          manualDrinkOptions.length === 0 ? (
                            <option value="" disabled>
                              No drink options available
                            </option>
                          ) : null}
                          {manualDrinkOptions.map((option) => (
                            <option
                              key={option.drinkName}
                              value={option.drinkName}
                            >
                              {option.drinkName}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        Size
                        <select
                          value={manualBuilderState.size}
                          onChange={(event) =>
                            handleManualSizeChange(event.target.value)
                          }
                          disabled={
                            !manualBuilderState.drinkName ||
                            manualBuilderState.status === 'loading' ||
                            manualBuilderState.status === 'saving'
                          }
                        >
                          <option value="">Select size</option>
                          {manualSizeOptions.map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        Sugar Level
                        <select
                          value={manualBuilderState.sugarLevel}
                          onChange={(event) =>
                            handleManualSugarLevelChange(event.target.value)
                          }
                          disabled={
                            !manualBuilderState.drinkName ||
                            !manualBuilderState.size ||
                            manualBuilderState.status === 'loading' ||
                            manualBuilderState.status === 'saving'
                          }
                        >
                          <option value="">Select sugar level</option>
                          {manualSugarOptions.map((sugarLevel) => (
                            <option key={sugarLevel} value={sugarLevel}>
                              {sugarLevel}
                            </option>
                          ))}
                        </select>
                      </label>

                      <fieldset>
                        <legend>Test areas</legend>
                        {selectedManualRecipe ? (
                          selectedManualRecipe.components.map((component) => (
                            <label
                              className="manual-component-option"
                              key={`${selectedManualRecipe.recipeId}-${component.name}`}
                            >
                              <input
                                type="checkbox"
                                checked={manualBuilderState.selectedComponentNames.includes(
                                  component.name,
                                )}
                                onChange={(event) =>
                                  handleManualComponentToggle(
                                    component.name,
                                    event.target.checked,
                                  )
                                }
                                disabled={manualBuilderState.status === 'saving'}
                              />
                              <span>
                                {component.name} ({component.category})
                              </span>
                            </label>
                          ))
                        ) : (
                          <p>Select drink, size, and sugar level to load test areas.</p>
                        )}
                      </fieldset>

                      {isManualDuplicateDrinkFamily ? (
                        <p className="review-note">
                          This drink family is already used in another question.
                        </p>
                      ) : null}

                      <div className="manual-builder-actions">
                        <button
                          className="primary-action"
                          type="button"
                          onClick={handleSaveManualQuestion}
                          disabled={
                            manualBuilderState.status === 'saving' ||
                            !selectedManualRecipe
                          }
                        >
                          {manualBuilderState.status === 'saving'
                            ? 'Saving...'
                            : 'Save Manual Question'}
                        </button>
                        <button
                          className="secondary-action"
                          type="button"
                          onClick={handleCancelManualBuilder}
                        >
                          Cancel
                        </button>
                      </div>
                      {manualBuilderState.message ? (
                        <p className="review-note">
                          {manualBuilderState.message}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {isManualBuilderOpenForQuestion ? (
                    <p className="review-note">
                      This question will be replaced by the manual question.
                    </p>
                  ) : (
                    <div className="blank-result-list">
                      {question.blanks.map((blank) => (
                        <article
                          className="blank-result"
                          key={`${question.drinkCondition}-${blank.prompt}`}
                        >
                          <div>
                            <span>{blank.prompt}</span>
                            <small>{blank.category}</small>
                          </div>
                          <dl>
                            <div>
                              <dt>Answer</dt>
                              <dd>{blank.answer}</dd>
                            </div>
                          </dl>
                        </article>
                      ))}
                    </div>
                  )}
                      </>
                    );
                  })()}
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="profile-summary" aria-label="Trainee summary">
        <div>
          <span>Training Status</span>
          <strong>{profile.trainingStatus}</strong>
        </div>
        <div>
          <span>Current Exam</span>
          <strong>Exam #{profile.currentExamNumber}</strong>
        </div>
      </section>

      <section className="profile-section" aria-labelledby="round-history-title">
        <h2 id="round-history-title">Round History</h2>
        {profile.roundHistory.length > 0 ? (
          <div className="history-list">
            {profile.roundHistory.map((round) => (
              <article
                className="history-item"
                key={round.submissionId || `${round.examNumber}-${round.date}`}
              >
                <div>
                  <strong>{round.examTitle}</strong>
                  <span>
                    {round.date
                      ? new Date(round.date).toLocaleString()
                      : 'Unknown date'}
                  </span>
                </div>
                <p>{round.resultSummary}</p>
                <div className="history-status">
                  <strong>{round.finalStatus}</strong>
                  <span>Raw state: {round.reviewStatus}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p>No trainee history yet.</p>
        )}
      </section>

      <section className="profile-section" aria-labelledby="weak-areas-title">
        <h2 id="weak-areas-title">Current Weak Areas</h2>
        {profile.currentWeakAreas.length > 0 ? (
          <ul className="profile-metric-list">
            {profile.currentWeakAreas.map((weakArea) => (
              <li key={weakArea.category}>
                <span>{weakArea.category}</span>
                <strong>{weakArea.missedCount} missed</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p>No current weak areas yet.</p>
        )}
      </section>

      <section
        className="profile-section"
        aria-labelledby="repeated-weak-areas-title"
      >
        <h2 id="repeated-weak-areas-title">Repeated Weak Areas</h2>
        {profile.repeatedWeakAreas.length > 0 ? (
          <div className="repeat-list">
            {profile.repeatedWeakAreas.map((weakArea) => (
              <article className="repeat-item" key={weakArea.category}>
                <div>
                  <strong>{weakArea.category}</strong>
                  <span>{weakArea.missedCount} misses across rounds</span>
                </div>
                <p>{weakArea.rounds.join(', ')}</p>
              </article>
            ))}
          </div>
        ) : (
          <p>No repeated weak areas yet.</p>
        )}
      </section>

      <section className="profile-section" aria-labelledby="recipe-history-title">
        <h2 id="recipe-history-title">Recipe Mistake History</h2>
        {profile.recipeMistakeHistory.length > 0 ? (
          <div className="recipe-history-list">
            {profile.recipeMistakeHistory.map((recipe) => (
              <article className="recipe-history-item" key={recipe.drinkCondition}>
                <div>
                  <strong>{recipe.drinkName}</strong>
                  <span>{recipe.drinkCondition}</span>
                </div>
                <strong>{recipe.missCount} misses</strong>
              </article>
            ))}
          </div>
        ) : (
          <p>No recipe mistakes yet.</p>
        )}
      </section>
    </section>
  );
}
