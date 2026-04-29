import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { examQuestions } from '../../features/exam/data/questions.js';
import { gradeExamSubmission } from '../../features/exam/utils/grading.js';
import { createSubmission } from '../../services/submissionsApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';
import { getUserDisplayName } from '../../utils/userDisplayName.js';

function formatElapsedTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function buildInitialAnswers(questions) {
  return Object.fromEntries(
    questions.map((question) => [
      question.id,
      question.blanks.map(() => ''),
    ]),
  );
}

export default function ExamPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const sessionUser = getSessionUser();
  const traineeUsername = sessionUser?.username || null;
  const traineeName = getUserDisplayName(sessionUser);
  const assignmentId = location.state?.assignmentId || null;
  const assignedExam = location.state?.assignedExam;
  const examId = assignedExam?.examId || 'exam-1';
  const examTitle = assignedExam?.examTitle || 'Exam #1';
  const activeExamQuestions =
    Array.isArray(assignedExam?.questions) && assignedExam.questions.length > 0
      ? assignedExam.questions
      : examQuestions;
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [answers, setAnswers] = useState(() =>
    buildInitialAnswers(activeExamQuestions),
  );
  const [submissionError, setSubmissionError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formattedElapsedTime = useMemo(
    () => formatElapsedTime(elapsedSeconds),
    [elapsedSeconds],
  );

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setElapsedSeconds((currentSeconds) => currentSeconds + 1);
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, []);

  function updateAnswer(questionId, blankIndex, value) {
    setAnswers((currentAnswers) => {
      const questionAnswers = currentAnswers[questionId] || [];
      const nextQuestionAnswers = [...questionAnswers];
      nextQuestionAnswers[blankIndex] = value;

      return {
        ...currentAnswers,
        [questionId]: nextQuestionAnswers,
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmissionError('');

    const result = gradeExamSubmission({
      examQuestions: activeExamQuestions,
      answers,
      elapsedSeconds,
      examId,
      examTitle,
    });

    try {
      const savedSubmission = await createSubmission({
        traineeUsername,
        traineeName,
        assignmentId,
        ...result,
      });
      navigate(`/trainee/exam/submission/${savedSubmission.id}`, {
        state: { result: savedSubmission },
      });
    } catch (error) {
      if (assignmentId) {
        setSubmissionError(
          error.message || 'Unable to submit assigned exam to backend.',
        );
        setIsSubmitting(false);
        return;
      }

      console.warn('Using local submission fallback:', error);
      navigate('/trainee/exam/submission', { state: { result } });
    }
  }

  return (
    <section className="exam-page" aria-labelledby="exam-title">
      <header className="exam-header">
        <div>
          <p className="eyebrow">Trainee exam</p>
          <h1 id="exam-title">{examTitle}</h1>
        </div>
        <div className="exam-timer" aria-label="Elapsed exam time">
          {formattedElapsedTime}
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

      {submissionError ? <p className="form-error">{submissionError}</p> : null}

      <form className="exam-form" onSubmit={handleSubmit}>
        {activeExamQuestions.map((question, questionIndex) => (
          <article className="exam-question" key={question.id}>
            <div className="question-heading">
              <span>Question {questionIndex + 1}</span>
              <strong>{question.drinkCondition}</strong>
            </div>
            <p>{question.questionText}</p>

            <div className="blank-list">
              {question.blanks.map((blank, blankIndex) => (
                <label key={`${question.id}-${blank.prompt}`}>
                  {blank.prompt}
                  <input
                    type="text"
                    value={answers[question.id]?.[blankIndex] || ''}
                    onChange={(event) =>
                      updateAnswer(question.id, blankIndex, event.target.value)
                    }
                  />
                </label>
              ))}
            </div>
          </article>
        ))}

        <button className="exam-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Submit'}
        </button>
      </form>
    </section>
  );
}
