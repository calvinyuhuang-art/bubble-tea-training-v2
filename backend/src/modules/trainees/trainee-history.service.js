import { listSubmissionRecords } from '../submissions/submission.store.js';
import { findTraineeUserByIdentity } from '../users/user.service.js';

function parseExamNumber(examTitle) {
  const match = String(examTitle || '').match(/Exam\s*#\s*(\d+)/i);
  return match ? Number(match[1]) : null;
}

function getEffectiveSubmission(submission) {
  return submission.reviewStatus === 'reviewed' && submission.reviewedSubmission
    ? submission.reviewedSubmission
    : submission;
}

function buildResultSummary(questions) {
  const scores = Array.isArray(questions)
    ? questions.map((question) => question.subScore).filter(Boolean)
    : [];

  return scores.length > 0
    ? `Final sub-scores: ${scores.join(', ')}`
    : 'No result summary available';
}

function buildRoundHistory(submissions) {
  return submissions
    .slice()
    .sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt))
    .map((submission) => {
      const effectiveSubmission = getEffectiveSubmission(submission);
      const reviewStatus = submission.reviewStatus || 'pending';

      return {
        submissionId: submission.id,
        examNumber: parseExamNumber(effectiveSubmission.examTitle),
        examTitle: effectiveSubmission.examTitle,
        date: submission.createdAt,
        resultSummary: buildResultSummary(effectiveSubmission.questions),
        finalStatus: reviewStatus === 'reviewed' ? 'Reviewed' : 'Pending review',
        reviewStatus,
      };
    });
}

function buildCurrentWeakAreas(submissions) {
  if (submissions.length === 0) {
    return [];
  }

  const latestSubmission = submissions
    .slice()
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))[0];

  return getEffectiveSubmission(latestSubmission).weakAreas || [];
}

function buildRepeatedWeakAreas(submissions) {
  const counts = new Map();

  submissions.forEach((submission) => {
    const effectiveSubmission = getEffectiveSubmission(submission);
    const roundLabel = effectiveSubmission.examTitle || submission.examTitle;

    (effectiveSubmission.weakAreas || []).forEach((weakArea) => {
      const existing = counts.get(weakArea.category) || {
        category: weakArea.category,
        missedCount: 0,
        rounds: new Set(),
      };

      existing.missedCount += Number(weakArea.missedCount) || 0;
      existing.rounds.add(roundLabel);
      counts.set(weakArea.category, existing);
    });
  });

  return Array.from(counts.values()).map((item) => ({
    category: item.category,
    missedCount: item.missedCount,
    rounds: Array.from(item.rounds),
  }));
}

function buildRecipeMistakeHistory(submissions) {
  const counts = new Map();

  submissions.forEach((submission) => {
    const effectiveSubmission = getEffectiveSubmission(submission);

    (effectiveSubmission.questions || []).forEach((question) => {
      if (question.finalCorrect === false) {
        const key = question.drinkCondition || 'Unknown drink';
        const existing = counts.get(key) || {
          drinkName: key,
          drinkCondition: key,
          missCount: 0,
        };

        existing.missCount += 1;
        counts.set(key, existing);
      }
    });
  });

  return Array.from(counts.values()).sort(
    (left, right) => right.missCount - left.missCount,
  );
}

export function getTraineeHistoryByName(traineeName) {
  const trainee = findTraineeUserByIdentity(traineeName);
  const traineeIdentity = trainee?.username || traineeName;
  const submissions = listSubmissionRecords().filter(
    (submission) => {
      if (trainee) {
        return (
          submission.traineeUsername === trainee.username ||
          (!submission.traineeUsername && submission.traineeName === traineeName)
        );
      }

      return (
        submission.traineeName === traineeName ||
        submission.traineeUsername === traineeIdentity
      );
    },
  );
  const roundHistory = buildRoundHistory(submissions);
  const highestExamNumber = roundHistory.reduce(
    (highest, round) => Math.max(highest, round.examNumber || 0),
    0,
  );

  return {
    traineeName: trainee
      ? `${trainee.firstName || ''} ${trainee.lastName || ''}`.trim() ||
        trainee.username
      : traineeName,
    traineeUsername: trainee?.username || null,
    traineeEmail: trainee?.email || '',
    trainingStatus: submissions.length > 0 ? 'In training' : 'Not started',
    currentExamNumber: submissions.length > 0 ? highestExamNumber + 1 : 1,
    roundHistory,
    currentWeakAreas: buildCurrentWeakAreas(submissions),
    repeatedWeakAreas: buildRepeatedWeakAreas(submissions),
    recipeMistakeHistory: buildRecipeMistakeHistory(submissions),
  };
}
