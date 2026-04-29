import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import OwnerDashboardBackLink from '../../components/OwnerDashboardBackLink.jsx';
import OwnerViewingNotice from '../../components/OwnerViewingNotice.jsx';
import { mockSubmission } from '../../features/exam/data/mockSubmission.js';
import {
  applyManagerOverrides,
  makeOverrideKey,
} from '../../features/exam/utils/review.js';
import { ROLES } from '../../roles/roles.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';
import {
  getSubmissionById,
  saveSubmissionReview,
} from '../../services/submissionsApi.js';

function ResultLabel({ correct }) {
  return (
    <strong className={correct ? 'result-correct' : 'result-incorrect'}>
      {correct ? 'Correct' : 'Incorrect'}
    </strong>
  );
}

function formatElapsedTime(totalSeconds) {
  const safeSeconds = Math.max(Number(totalSeconds) || 0, 0);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function ReviewPage() {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const user = getSessionUser();
  const isOwner = user?.role === ROLES.owner;
  const [submission, setSubmission] = useState(mockSubmission);
  const [sourceLabel, setSourceLabel] = useState(
    'Using mock submission (backend unavailable)',
  );
  const [saveMessage, setSaveMessage] = useState('');
  const [isSavingReview, setIsSavingReview] = useState(false);
  const [reviewSaved, setReviewSaved] = useState(false);
  const [overrides, setOverrides] = useState({});

  useEffect(() => {
    let isMounted = true;

    async function loadSubmission() {
      setOverrides({});
      setSaveMessage('');
      setIsSavingReview(false);
      setReviewSaved(false);

      if (!submissionId) {
        setSubmission(mockSubmission);
        setSourceLabel('Using mock submission (backend unavailable)');
        return;
      }

      try {
        const loadedSubmission = await getSubmissionById(submissionId);

        if (isMounted) {
          setSubmission(loadedSubmission);
          setSourceLabel('Loaded from backend submission');
          setReviewSaved(loadedSubmission.reviewStatus === 'reviewed');
          setSaveMessage(
            loadedSubmission.reviewStatus === 'reviewed'
              ? 'Final review saved. Further changes are not persisted.'
              : '',
          );
        }
      } catch {
        if (isMounted) {
          setSubmission(mockSubmission);
          setSourceLabel('Using mock submission (backend unavailable)');
        }
      }
    }

    loadSubmission();

    return () => {
      isMounted = false;
    };
  }, [submissionId]);

  const reviewedSubmission = useMemo(
    () => applyManagerOverrides(submission, overrides),
    [submission, overrides],
  );

  function setBlankDecision(questionId, blankIndex, originalCorrect, decision) {
    const overrideKey = makeOverrideKey(questionId, blankIndex);

    setOverrides((currentOverrides) => {
      const nextOverrides = { ...currentOverrides };

      if (decision === originalCorrect) {
        delete nextOverrides[overrideKey];
      } else {
        nextOverrides[overrideKey] = decision;
      }

      return nextOverrides;
    });
  }

  async function handleSaveReview() {
    if (
      isSavingReview ||
      reviewSaved ||
      !submission.id ||
      sourceLabel !== 'Loaded from backend submission'
    ) {
      return;
    }

    setIsSavingReview(true);
    setSaveMessage('');

    try {
      const updatedSubmission = await saveSubmissionReview(
        submission.id,
        reviewedSubmission,
      );

      setSubmission(updatedSubmission);
      setReviewSaved(true);
      setSaveMessage('Final review saved. Further changes are not persisted.');
    } catch (error) {
      setSaveMessage(error.message || 'Unable to save review.');
    } finally {
      setIsSavingReview(false);
    }
  }

  return (
    <section className="review-page" aria-labelledby="review-title">
      <header className="review-header">
        <div>
          <p className="eyebrow">Manager review</p>
          <h1 id="review-title">{reviewedSubmission.examTitle}</h1>
          <OwnerViewingNotice />
          <p>Trainee: {reviewedSubmission.traineeName}</p>
          <p>Completion time: {formatElapsedTime(reviewedSubmission.elapsedSeconds)}</p>
          <p className="source-label">{sourceLabel}</p>
          {submission.reviewStatus ? (
            <p className="source-label">Review status: {submission.reviewStatus}</p>
          ) : null}
        </div>
      </header>

      <div className="page-action-row">
        <OwnerDashboardBackLink />
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate('/manager/submissions')}
        >
          Back to Submissions
        </button>
        {!isOwner ? (
          <button
            className="secondary-action"
            type="button"
            onClick={() => navigate('/manager')}
          >
            Back to Manager Dashboard
          </button>
        ) : null}
      </div>

      <section className="review-save-panel" aria-label="Save final review">
        <button
          className="primary-action"
          type="button"
          disabled={
            isSavingReview ||
            reviewSaved ||
            sourceLabel !== 'Loaded from backend submission'
          }
          onClick={handleSaveReview}
        >
          {isSavingReview ? 'Saving Review...' : 'Save Review'}
        </button>
        {saveMessage ? <p>{saveMessage}</p> : null}
        {sourceLabel !== 'Loaded from backend submission' ? (
          <p>Mock reviews cannot be saved.</p>
        ) : null}
      </section>

      <section className="weak-area-summary" aria-labelledby="final-weak-title">
        <h2 id="final-weak-title">Final Weak Areas (after manager review)</h2>
        {reviewedSubmission.weakAreas.length > 0 ? (
          <ul>
            {reviewedSubmission.weakAreas.map((weakArea) => (
              <li key={weakArea.category}>
                <span>{weakArea.category}</span>
                <strong>{weakArea.missedCount} missed</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p>No final weak areas from this review.</p>
        )}
      </section>

      <div className="review-list">
        {reviewedSubmission.questions.map((question, questionIndex) => (
          <article className="review-question" key={question.questionId}>
            <div className="question-heading">
              <span>Question {questionIndex + 1}</span>
              <strong>{question.drinkCondition}</strong>
            </div>
            <p>{question.questionText}</p>
            <p className="sub-score">Final sub-score: {question.subScore}</p>

            <div className="review-blank-list">
              {question.perBlankResults.map((blank) => (
                <div className="review-blank" key={blank.blankIndex}>
                  <div className="review-blank-main">
                    <span>{blank.prompt}</span>
                    <small>{blank.category}</small>
                  </div>

                  <dl className="review-answer-list">
                    <div>
                      <dt>Trainee answer</dt>
                      <dd>{blank.traineeAnswer || 'No answer'}</dd>
                    </div>
                    <div>
                      <dt>Correct answer</dt>
                      <dd>{blank.correctAnswer}</dd>
                    </div>
                  </dl>

                  <div className="review-decision-column">
                    <span>Auto Check</span>
                    <ResultLabel correct={blank.autoCorrect} />
                  </div>

                  <div className="review-decision-column">
                    <span>Final Decision</span>
                    <div className="decision-controls">
                      <button
                        className={blank.finalCorrect ? 'is-selected' : ''}
                        type="button"
                        onClick={() =>
                          setBlankDecision(
                            question.questionId,
                            blank.blankIndex,
                            blank.autoCorrect,
                            true,
                          )
                        }
                      >
                        Correct
                      </button>
                      <button
                        className={!blank.finalCorrect ? 'is-selected' : ''}
                        type="button"
                        onClick={() =>
                          setBlankDecision(
                            question.questionId,
                            blank.blankIndex,
                            blank.autoCorrect,
                            false,
                          )
                        }
                      >
                        Incorrect
                      </button>
                    </div>
                    <ResultLabel correct={blank.finalCorrect} />
                    {blank.overridden ? (
                      <small className="override-label">overridden</small>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
