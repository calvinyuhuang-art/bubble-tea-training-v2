import {
  createSubmissionRecord,
  findSubmissionRecordById,
  listSubmissionRecords,
  updateSubmissionRecord,
} from './submission.store.js';
import {
  completeAssignment,
  getAssignmentById,
} from '../assignments/assignment.service.js';
import {
  sendExamSubmittedEmail,
  sendReviewCompletedEmail,
} from '../email/email.service.js';
import {
  findUserByUsername,
  listUsersByRoles,
} from '../users/user.service.js';

function createSubmissionId() {
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function validateSubmissionPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return 'Submission payload must be an object.';
  }

  if (!payload.examId) {
    return 'Submission payload must include examId.';
  }

  if (!payload.examTitle) {
    return 'Submission payload must include examTitle.';
  }

  if (!payload.traineeUsername) {
    return 'Submission payload must include traineeUsername.';
  }

  if (!Array.isArray(payload.questions)) {
    return 'Submission payload must include questions as an array.';
  }

  if (payload.questions.length === 0) {
    return 'Submission must include at least one question.';
  }

  for (const [index, question] of payload.questions.entries()) {
    if (!question || typeof question !== 'object' || Array.isArray(question)) {
      return `Question ${index + 1} must be an object.`;
    }

    if (!question.questionId && !question.id) {
      return `Question ${index + 1} must include id.`;
    }

    if (!question.questionText && !question.drinkCondition) {
      return `Question ${index + 1} must include questionText or drinkCondition.`;
    }

    const blankResults = question.perBlankResults || question.blanks;

    if (!Array.isArray(blankResults)) {
      return `Question ${index + 1} must include blanks or perBlankResults.`;
    }

    if (blankResults.length === 0) {
      return `Question ${index + 1} must include at least one blank/result item.`;
    }
  }

  return null;
}

function validateReviewPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return 'Review payload must be an object.';
  }

  if (
    !payload.reviewedSubmission ||
    typeof payload.reviewedSubmission !== 'object' ||
    Array.isArray(payload.reviewedSubmission)
  ) {
    return 'Review payload must include reviewedSubmission as an object.';
  }

  if (!Array.isArray(payload.reviewedSubmission.questions)) {
    return 'Reviewed submission must include questions as an array.';
  }

  if (payload.reviewedSubmission.questions.length === 0) {
    return 'Reviewed submission must include at least one question.';
  }

  return null;
}

function getUserDisplayName(user, fallbackUsername) {
  if (!user) {
    return fallbackUsername;
  }

  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username;
}

export function createSubmission(payload) {
  const validationError = validateSubmissionPayload(payload);

  if (validationError) {
    return {
      error: validationError,
      submission: null,
    };
  }

  if (payload.assignmentId) {
    const assignment = getAssignmentById(payload.assignmentId);

    if (!assignment) {
      return {
        error: 'Assignment not found.',
        submission: null,
      };
    }

    if (assignment.assignmentStatus !== 'active') {
      return {
        error: 'Assignment is not active.',
        submission: null,
      };
    }
  }

  const traineeUsername = String(payload.traineeUsername || '').trim();
  const trainee = findUserByUsername(traineeUsername);
  const submission = {
    id: createSubmissionId(),
    traineeUsername,
    traineeName: getUserDisplayName(trainee, traineeUsername),
    assignmentId: payload.assignmentId || null,
    examId: payload.examId,
    examTitle: payload.examTitle,
    elapsedSeconds: Number(payload.elapsedSeconds) || 0,
    questions: payload.questions,
    weakAreas: Array.isArray(payload.weakAreas) ? payload.weakAreas : [],
    reviewStatus: 'pending',
    createdAt: new Date().toISOString(),
  };

  const savedSubmission = createSubmissionRecord(submission);

  if (savedSubmission.assignmentId) {
    const { error } = completeAssignment({
      assignmentId: savedSubmission.assignmentId,
      submissionId: savedSubmission.id,
    });

    if (error) {
      return {
        error,
        submission: null,
      };
    }
  }

  sendExamSubmittedEmail({
    submission: savedSubmission,
    recipients: listUsersByRoles(['manager', 'owner']),
  }).catch((error) => {
    console.log(`email event=submitted recipients=0 status=failed reason=${error.message}`);
  });

  return {
    error: null,
    submission: savedSubmission,
  };
}

export function listSubmissions() {
  return listSubmissionRecords();
}

export function getSubmissionById(id) {
  return findSubmissionRecordById(id);
}

export function saveSubmissionReview(id, payload) {
  const existingSubmission = findSubmissionRecordById(id);

  if (!existingSubmission) {
    return {
      error: 'Submission not found.',
      statusCode: 404,
      submission: null,
    };
  }

  if (
    existingSubmission.reviewStatus === 'reviewed' ||
    existingSubmission.reviewedAt ||
    existingSubmission.reviewedSubmission
  ) {
    return {
      error: 'Submission has already been reviewed.',
      statusCode: 409,
      submission: existingSubmission,
    };
  }

  const validationError = validateReviewPayload(payload);

  if (validationError) {
    return {
      error: validationError,
      statusCode: 400,
      submission: null,
    };
  }

  const reviewedSubmission = {
    ...payload.reviewedSubmission,
    weakAreas: Array.isArray(payload.reviewedSubmission.weakAreas)
      ? payload.reviewedSubmission.weakAreas
      : [],
  };

  const savedReview = updateSubmissionRecord(id, {
    reviewStatus: 'reviewed',
    reviewedAt: new Date().toISOString(),
    reviewedSubmission,
  });
  const trainee = findUserByUsername(savedReview.traineeUsername);

  sendReviewCompletedEmail({
    submission: savedReview,
    trainee: trainee || {
      username: savedReview.traineeUsername,
      firstName: savedReview.traineeName,
      lastName: '',
      email: '',
    },
  }).catch((error) => {
    console.log(`email event=reviewed recipients=0 status=failed reason=${error.message}`);
  });

  return {
    error: null,
    statusCode: 200,
    submission: savedReview,
  };
}
