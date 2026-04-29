import { listAssignmentRecords } from '../assignments/assignment.store.js';
import { listSubmissionRecords } from '../submissions/submission.store.js';
import { listTraineeUsers } from '../users/user.service.js';

const MAX_RECENT_SUBMISSIONS = 5;

function buildAssignmentStatusSummary(assignments) {
  return assignments.reduce(
    (summary, assignment) => {
      if (assignment.assignmentStatus === 'completed') {
        summary.completed += 1;
      } else {
        summary.active += 1;
      }

      return summary;
    },
    { active: 0, completed: 0 },
  );
}

function buildRecentSubmissions(submissions) {
  return submissions
    .slice()
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, MAX_RECENT_SUBMISSIONS)
    .map((submission) => ({
      id: submission.id,
      traineeUsername: submission.traineeUsername || null,
      traineeName: submission.traineeName,
      examTitle: submission.examTitle,
      reviewStatus: submission.reviewStatus || 'pending',
      createdAt: submission.createdAt,
      assignmentId: submission.assignmentId || null,
    }));
}

export function getManagerDashboardSummary() {
  const trainees = listTraineeUsers();
  const assignments = listAssignmentRecords();
  const submissions = listSubmissionRecords();

  return {
    traineeCount: trainees.length,
    activeAssignmentCount: assignments.filter(
      (assignment) => assignment.assignmentStatus === 'active',
    ).length,
    assignmentStatusSummary: buildAssignmentStatusSummary(assignments),
    pendingReviewCount: submissions.filter(
      (submission) => submission.reviewStatus !== 'reviewed',
    ).length,
    reviewedCount: submissions.filter(
      (submission) => submission.reviewStatus === 'reviewed',
    ).length,
    recentSubmissions: buildRecentSubmissions(submissions),
    currentTrainingStatus:
      trainees.length > 0
        ? `${trainees.length} trainee${trainees.length === 1 ? '' : 's'} configured`
        : 'No trainees configured',
  };
}
