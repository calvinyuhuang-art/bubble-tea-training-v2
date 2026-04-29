import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getSubmissionById } from '../../services/submissionsApi.js';

function formatElapsedTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function ExamSubmissionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { submissionId } = useParams();
  const [result, setResult] = useState(location.state?.result || null);
  const [loadStatus, setLoadStatus] = useState(
    location.state?.result ? 'loaded' : submissionId ? 'loading' : 'missing',
  );
  const [loadMessage, setLoadMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadSubmission() {
      if (result || !submissionId) {
        return;
      }

      setLoadStatus('loading');
      setLoadMessage('');

      try {
        const loadedSubmission = await getSubmissionById(submissionId);

        if (!isMounted) {
          return;
        }

        setResult(loadedSubmission);
        setLoadStatus('loaded');
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setLoadStatus('error');
        setLoadMessage(error.message || 'Unable to load submitted exam.');
      }
    }

    loadSubmission();

    return () => {
      isMounted = false;
    };
  }, [result, submissionId]);

  if (loadStatus === 'loading') {
    return (
      <section className="submission-page">
        <p className="eyebrow">Submission</p>
        <h1>Loading Submission</h1>
        <p>Loading submitted exam...</p>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="submission-page">
        <p className="eyebrow">Submission</p>
        <h1>Exam #1</h1>
        <p>
          {loadStatus === 'error'
            ? loadMessage
            : 'No submitted exam data is available for this page.'}
        </p>
        <button
          className="primary-action"
          type="button"
          onClick={() => navigate('/trainee/exam')}
        >
          Return to Exam
        </button>
      </section>
    );
  }

  return (
    <section className="submission-page" aria-labelledby="submission-title">
      <header className="submission-header">
        <div>
          <p className="eyebrow">Submission</p>
          <h1 id="submission-title">{result.examTitle}</h1>
          <p className="review-note">
            This is a preliminary auto-check. Final scoring comes after manager
            review.
          </p>
        </div>
        <div className="exam-timer" aria-label="Submitted exam time">
          {formatElapsedTime(result.elapsedSeconds)}
        </div>
      </header>

      <div className="page-action-row">
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate('/trainee')}
        >
          Back to Trainee Home
        </button>
      </div>

      <section className="weak-area-summary" aria-labelledby="weak-area-title">
        <h2 id="weak-area-title">Weak Area Summary</h2>
        {result.weakAreas.length > 0 ? (
          <ul>
            {result.weakAreas.map((weakArea) => (
              <li key={weakArea.category}>
                <span>{weakArea.category}</span>
                <strong>{weakArea.missedCount} missed</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p>No weak areas from this submission.</p>
        )}
      </section>

      <div className="submission-list">
        {result.questions.map((question, questionIndex) => (
          <article className="submission-question" key={question.questionId}>
            <div className="question-heading">
              <span>Question {questionIndex + 1}</span>
              <strong>{question.drinkCondition}</strong>
            </div>
            <p>{question.questionText}</p>
            <p className="sub-score">Sub-score: {question.subScore}</p>

            <div className="blank-result-list">
              {question.perBlankResults.map((blank) => (
                <div className="blank-result" key={blank.blankIndex}>
                  <div>
                    <span>{blank.prompt}</span>
                    <small>{blank.category}</small>
                  </div>
                  <dl>
                    <div>
                      <dt>Trainee answer</dt>
                      <dd>{blank.traineeAnswer || 'No answer'}</dd>
                    </div>
                    <div>
                      <dt>Correct answer</dt>
                      <dd>{blank.correctAnswer}</dd>
                    </div>
                  </dl>
                  <strong
                    className={
                      blank.correct ? 'result-correct' : 'result-incorrect'
                    }
                  >
                    {blank.correct ? 'Correct' : 'Incorrect'}
                  </strong>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
