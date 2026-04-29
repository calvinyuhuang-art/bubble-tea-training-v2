import { env } from '../../config/env.js';
import { listAssignmentRecords } from '../assignments/assignment.store.js';
import { listSubmissionRecords } from '../submissions/submission.store.js';
import { listUsers } from '../users/user.service.js';

const SAFE_DATABASE_PATH = 'backend/data/bubble-tea-training.db';

function countBy(items, getKey) {
  return items.reduce((counts, item) => {
    const key = String(getKey(item) || 'unknown').trim() || 'unknown';
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
}

export function getOwnerSummary() {
  const users = listUsers();
  const assignments = listAssignmentRecords();
  const submissions = listSubmissionRecords();
  const usersByRole = countBy(users, (user) => user.role);

  return {
    systemOverview: {
      persistenceType: 'SQLite',
      generatedAt: new Date().toISOString(),
    },
    users: {
      total: users.length,
      byRole: usersByRole,
      traineeCount: usersByRole.trainee || 0,
    },
    assignments: {
      total: assignments.length,
      byStatus: countBy(
        assignments,
        (assignment) => assignment.assignmentStatus || 'unknown',
      ),
    },
    submissions: {
      total: submissions.length,
      byReviewStatus: countBy(
        submissions,
        (submission) => submission.reviewStatus || 'pending',
      ),
    },
    ai: {
      enabled: env.aiEnabled,
      apiKeyConfigured: Boolean(env.openAiApiKey),
    },
    database: {
      persistenceType: 'SQLite',
      path: SAFE_DATABASE_PATH,
    },
  };
}
