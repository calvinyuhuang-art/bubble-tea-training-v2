import database from '../../db/database.js';
import {
  countAssignmentRecordsForTrainee,
  resetAssignmentRecordsForTrainee,
} from '../assignments/assignment.store.js';
import {
  countSubmissionRecordsForTrainee,
  deleteSubmissionRecordsForTrainee,
} from '../submissions/submission.store.js';
import {
  findTraineeUserByIdentity,
  findUserByUsername,
} from '../users/user.service.js';
import {
  createResetLogRecord,
  listResetLogRecords,
} from './reset-log.store.js';

function createResetId() {
  return `reset_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function getDisplayName(user) {
  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username;
}

function normalizeString(value) {
  return String(value || '').trim();
}

function canReset(actor) {
  return actor && ['manager', 'owner'].includes(actor.role);
}

function runResetTransaction({ trainee, actor, reason }) {
  const traineeUsername = trainee.username;
  const traineeName = getDisplayName(trainee);
  const affectedBefore = {
    submissionsRemoved: countSubmissionRecordsForTrainee({
      traineeUsername,
      legacyTraineeName: traineeName,
    }),
    assignmentsReset: countAssignmentRecordsForTrainee({
      traineeUsername,
      legacyTraineeName: traineeName,
    }),
  };

  const transaction = database.transaction(() => {
    const submissionsRemoved = deleteSubmissionRecordsForTrainee({
      traineeUsername,
      legacyTraineeName: traineeName,
    });
    const assignmentsReset = resetAssignmentRecordsForTrainee({
      traineeUsername,
      legacyTraineeName: traineeName,
    });
    const resetLog = {
      resetId: createResetId(),
      traineeUsername,
      traineeName,
      performedByUsername: actor.username,
      performedByRole: actor.role,
      reason: normalizeString(reason),
      affectedSummary: {
        submissionsRemoved,
        assignmentsReset,
        countedBeforeReset: affectedBefore,
      },
      createdAt: new Date().toISOString(),
    };

    createResetLogRecord(resetLog);
    return resetLog;
  });

  return transaction();
}

export function resetTraineeData({
  traineeUsername,
  actorUsername,
  reason,
}) {
  const actor = findUserByUsername(normalizeString(actorUsername));

  if (!canReset(actor)) {
    return {
      error: 'Only managers and owners can reset trainee data.',
      statusCode: 403,
      resetLog: null,
    };
  }

  const trainee = findTraineeUserByIdentity(normalizeString(traineeUsername));

  if (!trainee) {
    return {
      error: 'Trainee not found.',
      statusCode: 404,
      resetLog: null,
    };
  }

  try {
    const resetLog = runResetTransaction({ trainee, actor, reason });

    return {
      error: null,
      statusCode: 200,
      resetLog,
    };
  } catch (error) {
    return {
      error: error.message || 'Unable to reset trainee data.',
      statusCode: 500,
      resetLog: null,
    };
  }
}

export function listResetHistoryForOwner(actorUsername) {
  const actor = findUserByUsername(normalizeString(actorUsername));

  if (actor?.role !== 'owner') {
    return {
      error: 'Only owners can view reset history.',
      statusCode: 403,
      resetLogs: [],
    };
  }

  return {
    error: null,
    statusCode: 200,
    resetLogs: listResetLogRecords(),
  };
}
