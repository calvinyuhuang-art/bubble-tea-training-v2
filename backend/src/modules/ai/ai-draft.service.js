import { createAssignment } from '../assignments/assignment.service.js';
import { findUserByUsername } from '../users/user.service.js';
import {
  findAiDraftRecordById,
  updateAiDraftRecord,
} from './ai-draft.store.js';
import {
  generateReplacementDraftQuestions,
  validateDraftQuestionsAgainstSource,
} from './next-exam.service.js';
import { loadTrainingSourceBanks, normalizeText } from './seed-loader.js';

const DRAFT_QUESTION_COUNT = 10;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function formatDraftExam(draft) {
  if (!draft) {
    return null;
  }

  return {
    draftId: draft.draftId,
    examTitle: draft.title,
    generatedAt: draft.generatedAt,
    generatedByUsername: draft.generatedByUsername,
    traineeUsername: draft.traineeUsername,
    traineeName: draft.traineeName,
    targetWeakAreas: draft.targetWeakAreas,
    planSummary: draft.planSummary,
    draftQuestions: draft.questions,
    validationStatus: draft.validationStatus,
    approvalStatus: draft.approvalStatus,
    approvedByUsername: draft.approvedByUsername,
    approvedAt: draft.approvedAt,
    assignedAssignmentId: draft.assignedAssignmentId,
  };
}

function validateStoredDraft(draft) {
  if (!draft) {
    return {
      valid: false,
      message: 'AI draft not found.',
      statusCode: 404,
    };
  }

  if (draft.validationStatus !== 'validated') {
    return {
      valid: false,
      message: 'AI draft is not validated.',
      statusCode: 400,
    };
  }

  const hasManualQuestion = draft.questions.some(
    (question) => question.source?.createdBy === 'manual',
  );
  const validationResult = validateDraftQuestionsAgainstSource({
    questions: draft.questions,
    expectedQuestionCount: draft.questions.length,
    allowDuplicateDrinkFamilies: hasManualQuestion,
  });

  if (!validationResult.valid) {
    return {
      valid: false,
      message: validationResult.message,
      statusCode: 400,
    };
  }

  return {
    valid: true,
    message: '',
    statusCode: 200,
  };
}

function normalizeQuestionForAssignment(question, index) {
  return {
    ...question,
    id: question.id || `ai-${index + 1}`,
    blanks: question.blanks.map((blank, blankIndex) => ({
      ...blank,
      blankIndex: Number(blank.blankIndex) || blankIndex + 1,
    })),
  };
}

function parseExamNumber(title) {
  const match = String(title || '').match(/exam\s*#?\s*(\d+)/i);
  return match ? Number(match[1]) : 0;
}

function buildAssignedExamFromDraft(draft) {
  const examNumber = parseExamNumber(draft.title);
  const examTitle = draft.title.replace(/\s+Draft$/i, '').trim() || draft.title;

  return {
    examId: `ai-${draft.draftId}`,
    examNumber,
    examTitle,
    status: 'Ready',
    questions: draft.questions.map(normalizeQuestionForAssignment),
    source: {
      type: 'aiDraft',
      draftId: draft.draftId,
    },
  };
}

function getTraineeDisplayName(user, fallbackName) {
  if (!user) {
    return fallbackName;
  }

  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username;
}

function normalizeQuestionKey(value) {
  return String(value || '').trim().toLowerCase();
}

function getQuestionSelectionKey(question) {
  return normalizeQuestionKey(question?.drinkCondition || question?.questionText);
}

function buildManualQuestion(recipe, selectedComponentNames) {
  const selectedNameKeys = new Set(
    selectedComponentNames.map(normalizeText).filter(Boolean),
  );
  const selectedComponents = recipe.components.filter((component) =>
    selectedNameKeys.has(component.normalizedName),
  );

  return {
    questionText: `Fill in the missing recipe details for ${recipe.drinkCondition}.`,
    drinkCondition: recipe.drinkCondition,
    blanks: selectedComponents.map((component, index) => ({
      blankIndex: index + 1,
      prompt:
        component.category === 'Tea Base'
          ? 'What tea base'
          : `How much ${component.name}`,
      answer: component.amount,
      category: component.category,
    })),
    source: {
      type: 'recipeBank',
      recipeId: recipe.recipeId,
      createdBy: 'manual',
    },
  };
}

function resolveManualQuestionTarget({ draft, targetQuestionKey, targetIndex }) {
  const normalizedTargetKey = normalizeQuestionKey(targetQuestionKey);

  if (normalizedTargetKey) {
    const matchingIndexes = draft.questions
      .map((question, index) =>
        getQuestionSelectionKey(question) === normalizedTargetKey ? index : -1,
      )
      .filter((index) => index >= 0);

    if (matchingIndexes.length === 1) {
      return {
        error: null,
        index: matchingIndexes[0],
      };
    }

    if (matchingIndexes.length > 1) {
      return {
        error: 'Manual replacement target is ambiguous.',
        index: -1,
      };
    }
  }

  const numericTargetIndex = Number(targetIndex);

  if (
    Number.isInteger(numericTargetIndex) &&
    numericTargetIndex >= 0 &&
    numericTargetIndex < draft.questions.length
  ) {
    const currentQuestion = draft.questions[numericTargetIndex];

    if (
      !normalizedTargetKey ||
      getQuestionSelectionKey(currentQuestion) === normalizedTargetKey
    ) {
      return {
        error: null,
        index: numericTargetIndex,
      };
    }
  }

  return {
    error: 'Manual replacement target could not be resolved.',
    index: -1,
  };
}

export function getManualQuestionOptions() {
  const banks = loadTrainingSourceBanks();

  if (!banks.available) {
    return {
      error: banks.message,
      statusCode: 400,
      options: [],
    };
  }

  const drinkMap = new Map();
  const recipes = banks.recipeRecords.map((recipe) => {
    if (!drinkMap.has(recipe.drinkName)) {
      drinkMap.set(recipe.drinkName, {
        drinkName: recipe.drinkName,
        sizes: new Set(),
        sugarLevelsBySize: new Map(),
      });
    }

    const drinkOption = drinkMap.get(recipe.drinkName);
    drinkOption.sizes.add(recipe.size);

    if (!drinkOption.sugarLevelsBySize.has(recipe.size)) {
      drinkOption.sugarLevelsBySize.set(recipe.size, new Set());
    }

    drinkOption.sugarLevelsBySize.get(recipe.size).add(recipe.sugarLevel);

    return {
      recipeId: recipe.recipeId,
      drinkName: recipe.drinkName,
      size: recipe.size,
      sugarLevel: recipe.sugarLevel,
      drinkCondition: recipe.drinkCondition,
      components: recipe.components.map((component) => ({
        name: component.name,
        category: component.category,
      })),
    };
  });
  const drinks = Array.from(drinkMap.values())
    .map((drinkOption) => ({
      drinkName: drinkOption.drinkName,
      sizes: Array.from(drinkOption.sizes).sort((left, right) =>
        left.localeCompare(right),
      ),
      sugarLevelsBySize: Object.fromEntries(
        Array.from(drinkOption.sugarLevelsBySize.entries()).map(
          ([size, sugarLevels]) => [
            size,
            Array.from(sugarLevels).sort((left, right) => {
              const numericDelta = Number(left) - Number(right);
              return Number.isFinite(numericDelta) && numericDelta !== 0
                ? numericDelta
                : left.localeCompare(right);
            }),
          ],
        ),
      ),
    }))
    .sort((left, right) => left.drinkName.localeCompare(right.drinkName));

  return {
    error: null,
    statusCode: 200,
    options: {
      drinks,
      recipes,
    },
  };
}

export function getAiDraftById(draftId) {
  const draft = findAiDraftRecordById(String(draftId || '').trim());

  if (!draft) {
    return {
      error: 'AI draft not found.',
      statusCode: 404,
      draftExam: null,
    };
  }

  return {
    error: null,
    statusCode: 200,
    draftExam: formatDraftExam(draft),
  };
}

export function approveAiDraft({ draftId, approvedByUsername }) {
  const draft = findAiDraftRecordById(String(draftId || '').trim());
  const validation = validateStoredDraft(draft);

  if (!validation.valid) {
    return {
      error: validation.message,
      statusCode: validation.statusCode,
      draftExam: draft ? formatDraftExam(draft) : null,
    };
  }

  if (draft.approvalStatus !== 'draft') {
    return {
      error:
        draft.approvalStatus === 'assigned'
          ? 'Assigned AI drafts cannot be approved again.'
          : 'Only draft AI exams can be approved.',
      statusCode: 409,
      draftExam: formatDraftExam(draft),
    };
  }

  const approvedDraft = updateAiDraftRecord(draft.draftId, {
    approvalStatus: 'approved',
    approvedByUsername:
      String(approvedByUsername || '').trim() || draft.generatedByUsername,
    approvedAt: new Date().toISOString(),
  });

  return {
    error: null,
    statusCode: 200,
    draftExam: formatDraftExam(approvedDraft),
  };
}

export async function regenerateAiDraftQuestions({
  draftId,
  selectedQuestionKeys,
}) {
  const draft = findAiDraftRecordById(String(draftId || '').trim());
  const validation = validateStoredDraft(draft);

  if (!validation.valid) {
    return {
      error: validation.message,
      statusCode: validation.statusCode,
      draftExam: draft ? formatDraftExam(draft) : null,
    };
  }

  if (draft.approvalStatus !== 'draft') {
    return {
      error:
        draft.approvalStatus === 'assigned'
          ? 'Assigned AI drafts cannot be regenerated.'
          : 'Only draft AI exams can be regenerated.',
      statusCode: 409,
      draftExam: formatDraftExam(draft),
    };
  }

  if (!Array.isArray(selectedQuestionKeys)) {
    return {
      error: 'Selected question keys must be an array.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const selectedKeys = new Set(
    selectedQuestionKeys.map(normalizeQuestionKey).filter(Boolean),
  );
  const keptQuestions = draft.questions.filter((question) =>
    selectedKeys.has(getQuestionSelectionKey(question)),
  );
  const replacedQuestions = draft.questions.filter(
    (question) => !selectedKeys.has(getQuestionSelectionKey(question)),
  );
  const missingCount = DRAFT_QUESTION_COUNT - keptQuestions.length;

  if (missingCount <= 0) {
    return {
      error: 'No missing questions to regenerate.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const replacementResult = await generateReplacementDraftQuestions({
    traineeUsername: draft.traineeUsername,
    questionCount: missingCount,
    keptQuestions,
    replacedQuestions,
    existingPlanSummary: draft.planSummary,
  });

  if (replacementResult.error) {
    return {
      error: replacementResult.error,
      statusCode: replacementResult.statusCode,
      draftExam: formatDraftExam(draft),
    };
  }

  if (replacementResult.questions.length !== replacedQuestions.length) {
    return {
      error: 'AI draft regeneration did not return the required replacement count.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const replacementQueue = [...replacementResult.questions];
  const mergedQuestions = draft.questions.map((question) => {
    if (selectedKeys.has(getQuestionSelectionKey(question))) {
      return question;
    }

    return replacementQueue.shift();
  });

  if (replacementQueue.length !== 0 || mergedQuestions.some((question) => !question)) {
    return {
      error: 'AI draft regeneration could not safely replace selected slots.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  if (mergedQuestions.length !== DRAFT_QUESTION_COUNT) {
    return {
      error: 'AI draft regeneration did not return the required question count.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const finalValidation = validateDraftQuestionsAgainstSource({
    questions: mergedQuestions,
    expectedQuestionCount: DRAFT_QUESTION_COUNT,
  });

  if (!finalValidation.valid) {
    return {
      error: finalValidation.message,
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const regeneratedDraft = updateAiDraftRecord(draft.draftId, {
    questions: mergedQuestions,
    planSummary: replacementResult.planSummary || draft.planSummary,
    validationStatus: 'validated',
  });

  return {
    error: null,
    statusCode: 200,
    draftExam: formatDraftExam(regeneratedDraft),
  };
}

export function replaceAiDraftQuestionManually({
  draftId,
  targetQuestionKey,
  targetIndex,
  drinkCondition,
  selectedComponentNames,
}) {
  const draft = findAiDraftRecordById(String(draftId || '').trim());
  const validation = validateStoredDraft(draft);

  if (!validation.valid) {
    return {
      error: validation.message,
      statusCode: validation.statusCode,
      draftExam: draft ? formatDraftExam(draft) : null,
    };
  }

  if (draft.approvalStatus !== 'draft') {
    return {
      error:
        draft.approvalStatus === 'assigned'
          ? 'Assigned AI drafts cannot be manually edited.'
          : 'Only draft AI exams can be manually edited.',
      statusCode: 409,
      draftExam: formatDraftExam(draft),
    };
  }

  const target = resolveManualQuestionTarget({
    draft,
    targetQuestionKey,
    targetIndex,
  });

  if (target.error) {
    return {
      error: target.error,
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const componentNames = Array.isArray(selectedComponentNames)
    ? selectedComponentNames.map((name) => String(name || '').trim()).filter(Boolean)
    : [];

  if (componentNames.length === 0) {
    return {
      error: 'Select at least one test area.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const banks = loadTrainingSourceBanks();

  if (!banks.available) {
    return {
      error: banks.message,
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const recipe = banks.indexes.recipesByDrinkCondition.get(
    normalizeText(drinkCondition),
  );

  if (!recipe) {
    return {
      error: 'Selected drink condition was not found in the recipe bank.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const recipeComponentKeys = new Set(
    recipe.components.map((component) => component.normalizedName),
  );
  const invalidComponentNames = componentNames.filter(
    (name) => !recipeComponentKeys.has(normalizeText(name)),
  );

  if (invalidComponentNames.length > 0) {
    return {
      error: 'Selected test area was not found for that drink.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const duplicateIndex = draft.questions.findIndex(
    (question, index) =>
      index !== target.index &&
      normalizeText(question.drinkCondition) === recipe.normalizedDrinkCondition,
  );

  if (duplicateIndex >= 0) {
    return {
      error: 'Manual question would duplicate another draft drink condition.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const manualQuestion = buildManualQuestion(recipe, componentNames);
  const nextQuestions = draft.questions.map((question, index) =>
    index === target.index ? manualQuestion : question,
  );
  const finalValidation = validateDraftQuestionsAgainstSource({
    questions: nextQuestions,
    expectedQuestionCount: DRAFT_QUESTION_COUNT,
    allowDuplicateDrinkFamilies: true,
  });

  if (!finalValidation.valid) {
    return {
      error: finalValidation.message,
      statusCode: 400,
      draftExam: formatDraftExam(draft),
    };
  }

  const updatedDraft = updateAiDraftRecord(draft.draftId, {
    questions: nextQuestions,
    validationStatus: 'validated',
  });

  return {
    error: null,
    statusCode: 200,
    draftExam: formatDraftExam(updatedDraft),
  };
}

export function assignApprovedAiDraft({
  draftId,
  traineeUsername,
  assignedByUsername,
}) {
  const draft = findAiDraftRecordById(String(draftId || '').trim());
  const validation = validateStoredDraft(draft);

  if (!validation.valid) {
    return {
      error: validation.message,
      statusCode: validation.statusCode,
      draftExam: draft ? formatDraftExam(draft) : null,
      assignment: null,
    };
  }

  if (draft.approvalStatus !== 'approved') {
    return {
      error:
        draft.approvalStatus === 'assigned'
          ? 'AI draft has already been assigned.'
          : 'AI draft must be approved before assignment.',
      statusCode: 409,
      draftExam: formatDraftExam(draft),
      assignment: null,
    };
  }

  const normalizedTraineeUsername = String(
    traineeUsername || draft.traineeUsername || '',
  ).trim();

  if (!isNonEmptyString(normalizedTraineeUsername)) {
    return {
      error: 'Trainee username is required to assign an AI draft.',
      statusCode: 400,
      draftExam: formatDraftExam(draft),
      assignment: null,
    };
  }

  const trainee = findUserByUsername(normalizedTraineeUsername);

  if (!trainee || trainee.role !== 'trainee') {
    return {
      error: 'Selected trainee was not found.',
      statusCode: 404,
      draftExam: formatDraftExam(draft),
      assignment: null,
    };
  }

  const assignedExam = buildAssignedExamFromDraft(draft);
  const { error, assignment } = createAssignment({
    traineeUsername: trainee.username,
    traineeName: getTraineeDisplayName(trainee, draft.traineeName),
    currentExamNumber: assignedExam.examNumber,
    assignedExam,
    assignedByUsername,
  });

  if (error) {
    return {
      error,
      statusCode: 400,
      draftExam: formatDraftExam(draft),
      assignment: null,
    };
  }

  const assignedDraft = updateAiDraftRecord(draft.draftId, {
    approvalStatus: 'assigned',
    assignedAssignmentId: assignment.id,
  });

  return {
    error: null,
    statusCode: 201,
    draftExam: formatDraftExam(assignedDraft),
    assignment,
  };
}
