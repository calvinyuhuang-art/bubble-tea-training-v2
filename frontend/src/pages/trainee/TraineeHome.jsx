import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentAssignment } from '../../services/assignmentsApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';
import { getTraineeHistory } from '../../services/submissionsApi.js';
import { getUserDisplayName } from '../../utils/userDisplayName.js';

function getLatestRound(roundHistory = []) {
  return roundHistory
    .slice()
    .sort((left, right) => new Date(right.date || 0) - new Date(left.date || 0))[0];
}

function getTopItems(items = [], limit = 3) {
  return items
    .slice()
    .sort(
      (left, right) =>
        (Number(right.missedCount) || Number(right.missCount) || 0) -
        (Number(left.missedCount) || Number(left.missCount) || 0),
    )
    .slice(0, limit);
}

function buildFocusSuggestions(profile) {
  const practiceDrinks = getTopItems(profile?.recipeMistakeHistory, 3).map(
    (recipe) => recipe.drinkName || recipe.drinkCondition,
  );
  const categories = [
    ...getTopItems(profile?.currentWeakAreas, 3).map((weakArea) => weakArea.category),
    ...getTopItems(profile?.repeatedWeakAreas, 2).map((weakArea) => weakArea.category),
  ];
  const uniqueCategories = Array.from(new Set(categories.filter(Boolean))).slice(0, 4);

  return {
    practiceDrinks,
    categories: uniqueCategories,
  };
}

export default function TraineeHome() {
  const navigate = useNavigate();
  const sessionUser = getSessionUser();
  const traineeUsername = sessionUser?.username || '';
  const traineeName = getUserDisplayName(sessionUser);
  const [assignment, setAssignment] = useState(null);
  const [assignmentSource, setAssignmentSource] = useState('loading');
  const [profile, setProfile] = useState(null);
  const [profileStatus, setProfileStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    async function loadAssignment() {
      try {
        const currentAssignment = await getCurrentAssignment(traineeUsername);

        if (!isMounted) {
          return;
        }

        setAssignment(currentAssignment);
        setAssignmentSource('backend');
      } catch {
        if (!isMounted) {
          return;
        }

        setAssignment(null);
        setAssignmentSource('unavailable');
      }
    }

    loadAssignment();

    return () => {
      isMounted = false;
    };
  }, [traineeUsername]);

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      if (!traineeUsername) {
        setProfileStatus('unavailable');
        return;
      }

      try {
        const loadedProfile = await getTraineeHistory(traineeUsername);

        if (!isMounted) {
          return;
        }

        setProfile(loadedProfile);
        setProfileStatus('loaded');
      } catch {
        if (!isMounted) {
          return;
        }

        setProfile(null);
        setProfileStatus('unavailable');
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [traineeUsername]);

  const latestRound = getLatestRound(profile?.roundHistory);
  const topWeakAreas = getTopItems(profile?.currentWeakAreas, 5);
  const repeatedWeakAreas = getTopItems(profile?.repeatedWeakAreas, 3);
  const focusSuggestions = buildFocusSuggestions(profile);
  const hasHistory = Boolean(profile?.roundHistory?.length);
  const hasPendingReview =
    latestRound?.reviewStatus === 'pending' ||
    latestRound?.finalStatus === 'Pending review';

  return (
    <section className="placeholder-page trainee-home-page">
      <p className="eyebrow">Trainee</p>
      <h1>{traineeName ? `${traineeName} Home` : 'Trainee Home'}</h1>

      <section className="trainee-summary-stack" aria-label="Progress summary">
        <article className="trainee-summary-panel">
          <div className="trainee-summary-heading">
            <span>Current Status</span>
            {profileStatus === 'loading' ? <small>Loading progress...</small> : null}
            {profileStatus === 'unavailable' ? (
              <small>Progress summary unavailable</small>
            ) : null}
          </div>

          {profileStatus === 'loaded' && hasHistory ? (
            <>
              <p>
                <strong>{latestRound.examTitle}</strong>
              </p>
              <p>{latestRound.resultSummary || latestRound.finalStatus}</p>
              {hasPendingReview ? (
                <p className="assignment-source-label assignment-source-warning">
                  Pending manager review
                </p>
              ) : (
                <p className="assignment-source-label">Latest exam reviewed</p>
              )}
            </>
          ) : null}

          {profileStatus === 'loaded' && !hasHistory ? (
            <p>No training data yet. Start your first exam when one is assigned.</p>
          ) : null}
        </article>

        <article className="trainee-summary-panel">
          <div className="trainee-summary-heading">
            <span>Weak Areas</span>
            <small>Top areas to watch</small>
          </div>

          {topWeakAreas.length > 0 ? (
            <ul className="trainee-summary-list">
              {topWeakAreas.map((weakArea) => (
                <li key={weakArea.category}>
                  <span>{weakArea.category}</span>
                  <strong>{weakArea.missedCount} missed</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p>No major weak areas right now.</p>
          )}

          {repeatedWeakAreas.length > 0 ? (
            <div className="trainee-repeat-summary">
              <span>Repeated weak areas</span>
              <p>{repeatedWeakAreas.map((weakArea) => weakArea.category).join(', ')}</p>
            </div>
          ) : null}
        </article>

        <article className="trainee-summary-panel">
          <div className="trainee-summary-heading">
            <span>What To Focus On</span>
            <small>Based on your reviewed history</small>
          </div>

          {focusSuggestions.practiceDrinks.length > 0 ? (
            <p>Practice drinks: {focusSuggestions.practiceDrinks.join(', ')}</p>
          ) : (
            <p>Practice drinks: complete your next assigned exam.</p>
          )}

          {focusSuggestions.categories.length > 0 ? (
            <p>Review mistakes in: {focusSuggestions.categories.join(', ')}</p>
          ) : (
            <p>Review mistakes in: no specific category yet.</p>
          )}
        </article>
      </section>

      <section className="assigned-exam-panel" aria-label="Assigned exam">
        {assignmentSource === 'backend' ? (
          <p className="assignment-source-label">Loaded from assignment service</p>
        ) : null}
        {assignmentSource === 'unavailable' ? (
          <p className="assignment-source-label assignment-source-warning">
            Assignment service unavailable
          </p>
        ) : null}
        {assignment ? (
          <>
            <p>
              <span>Assigned Exam:</span> {assignment.assignedExam.examTitle}
            </p>
            <p>
              <span>Assignment ID:</span> {assignment.id}
            </p>
            <p>
              <span>Status:</span> {assignment.assignedExam.status}
            </p>
            <p>
              <span>Assignment State:</span> {assignment.assignmentStatus}
            </p>
          </>
        ) : (
          <p>No assigned exam yet.</p>
        )}
      </section>

      <button
        className="primary-action"
        type="button"
        onClick={() =>
          navigate('/trainee/exam', {
            state: {
              assignmentId: assignment?.id || null,
              assignedExam: assignment?.assignedExam || null,
            },
          })
        }
        disabled={!assignment}
      >
        Start Exam
      </button>
    </section>
  );
}
