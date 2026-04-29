import {
  createAssignmentRecord,
  findAssignmentRecordById,
  findCurrentAssignmentRecordByTraineeName,
  listAssignmentRecords,
  supersedeActiveAssignmentRecordsForTrainee,
  updateAssignmentRecord,
} from './assignment.store.js';
import { sendExamAssignedEmail } from '../email/email.service.js';
import { listSubmissionRecords } from '../submissions/submission.store.js';
import { findUserByUsername } from '../users/user.service.js';

function createAssignmentId() {
  return `assign_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function validateAssignmentPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return 'Assignment payload must be an object.';
  }

  if (!payload.traineeUsername) {
    return 'Assignment payload must include traineeUsername.';
  }

  if (!payload.assignedExam || typeof payload.assignedExam !== 'object') {
    return 'Assignment payload must include assignedExam as an object.';
  }

  if (!payload.assignedExam.examId) {
    return 'Assigned exam must include examId.';
  }

  return null;
}

function getUserDisplayName(user, fallbackUsername) {
  if (!user) {
    return fallbackUsername;
  }

  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username;
}

function parseExamNumberFromTitle(examTitle) {
  const match = String(examTitle || '').match(/Exam\s*#\s*(\d+)/i);
  return match ? Number(match[1]) : null;
}

function getSubmissionExamNumber(submission) {
  const structuredNumber =
    Number(submission.examNumber) ||
    Number(submission.reviewedSubmission?.examNumber);

  if (Number.isFinite(structuredNumber) && structuredNumber > 0) {
    return structuredNumber;
  }

  return (
    parseExamNumberFromTitle(submission.examTitle) ||
    parseExamNumberFromTitle(submission.reviewedSubmission?.examTitle)
  );
}

export function getNextExamNumberForTrainee(traineeUsername) {
  const normalizedUsername = String(traineeUsername || '').trim();

  if (!normalizedUsername) {
    return 1;
  }

  const previousExamNumbers = listSubmissionRecords()
    .filter((submission) => submission.traineeUsername === normalizedUsername)
    .map(getSubmissionExamNumber)
    .filter((examNumber) => Number.isFinite(examNumber) && examNumber > 0);

  if (previousExamNumbers.length === 0) {
    return 1;
  }

  return Math.max(...previousExamNumbers) + 1;
}

export function createAssignment(payload) {
  const validationError = validateAssignmentPayload(payload);

  if (validationError) {
    return {
      error: validationError,
      assignment: null,
    };
  }

  const traineeUsername = String(payload.traineeUsername || '').trim();
  const trainee = findUserByUsername(traineeUsername);
  const traineeName = getUserDisplayName(trainee, traineeUsername);
  const nextExamNumber = getNextExamNumberForTrainee(traineeUsername);
  const assignedExam = {
    examId: payload.assignedExam.examId,
    examNumber: nextExamNumber,
    examTitle: `Exam #${nextExamNumber}`,
    status: payload.assignedExam.status || 'Ready',
  };

  if (Array.isArray(payload.assignedExam.questions)) {
    assignedExam.questions = payload.assignedExam.questions;
  }

  if (payload.assignedExam.source) {
    assignedExam.source = payload.assignedExam.source;
  }

  const assignment = {
    id: createAssignmentId(),
    traineeUsername,
    traineeName,
    currentExamNumber: nextExamNumber,
    assignmentStatus: 'active',
    completedAt: null,
    completedSubmissionId: null,
    assignedExam,
    createdAt: new Date().toISOString(),
  };

  supersedeActiveAssignmentRecordsForTrainee(traineeUsername);

  const savedAssignment = createAssignmentRecord(assignment);

  sendExamAssignedEmail({
    assignment: savedAssignment,
    trainee: trainee || {
      username: savedAssignment.traineeUsername,
      firstName: savedAssignment.traineeName,
      lastName: '',
      email: '',
    },
  }).catch((error) => {
    console.log(`email event=assigned recipients=0 status=failed reason=${error.message}`);
  });

  return {
    error: null,
    assignment: savedAssignment,
  };
}

export function listAssignments() {
  return listAssignmentRecords();
}

export function getCurrentAssignmentByTraineeName(traineeName) {
  return findCurrentAssignmentRecordByTraineeName(traineeName);
}

export function getAssignmentById(id) {
  return findAssignmentRecordById(id);
}

export function completeAssignment({ assignmentId, submissionId }) {
  const assignment = findAssignmentRecordById(assignmentId);

  if (!assignment) {
    return {
      error: 'Assignment not found.',
      assignment: null,
    };
  }

  if (assignment.assignmentStatus === 'completed') {
    return {
      error: null,
      assignment,
    };
  }

  return {
    error: null,
    assignment: updateAssignmentRecord(assignmentId, {
      assignmentStatus: 'completed',
      completedAt: new Date().toISOString(),
      completedSubmissionId: submissionId,
    }),
  };
}
