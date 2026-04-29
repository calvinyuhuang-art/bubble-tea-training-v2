import { API_BASE_URL } from '../config/api';

async function parseJsonResponse(response, fallbackMessage) {
  if (!response.ok) {
    let errorMessage = fallbackMessage;

    try {
      const errorBody = await response.json();
      errorMessage = errorBody.error || fallbackMessage;
    } catch {
      errorMessage = fallbackMessage;
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

export async function createSubmission(submission) {
  const response = await fetch(`${API_BASE_URL}/api/submissions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(submission),
  });

  return parseJsonResponse(response, 'Failed to save submission.');
}

export async function listSubmissions() {
  const response = await fetch(`${API_BASE_URL}/api/submissions`);
  return parseJsonResponse(response, 'Failed to load submissions.');
}

export async function getSubmissionById(id) {
  const response = await fetch(`${API_BASE_URL}/api/submissions/${id}`);
  return parseJsonResponse(response, 'Failed to load submission.');
}

export async function saveSubmissionReview(id, reviewedSubmission) {
  const response = await fetch(`${API_BASE_URL}/api/submissions/${id}/review`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ reviewedSubmission }),
  });

  return parseJsonResponse(response, 'Failed to save review.');
}

export async function getTraineeHistory(traineeUsername) {
  const encodedUsername = encodeURIComponent(traineeUsername);
  const response = await fetch(`${API_BASE_URL}/api/trainees/${encodedUsername}/history`);
  return parseJsonResponse(response, 'Failed to load trainee history.');
}

export async function resetTraineeData({ traineeUsername, actorUsername, reason }) {
  const encodedUsername = encodeURIComponent(traineeUsername);
  const response = await fetch(`${API_BASE_URL}/api/trainees/${encodedUsername}/reset`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ actorUsername, reason }),
  });

  return parseJsonResponse(response, 'Failed to reset trainee data.');
}
