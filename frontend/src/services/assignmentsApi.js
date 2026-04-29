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

export async function createAssignment(assignment) {
  const response = await fetch(`${API_BASE_URL}/api/assignments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(assignment),
  });

  return parseJsonResponse(response, 'Failed to save assignment.');
}

export async function listAssignments() {
  const response = await fetch(`${API_BASE_URL}/api/assignments`);
  return parseJsonResponse(response, 'Failed to load assignments.');
}

export async function getCurrentAssignment(traineeUsername) {
  const encodedUsername = encodeURIComponent(traineeUsername);
  const response = await fetch(`${API_BASE_URL}/api/assignments/${encodedUsername}/current`);
  return parseJsonResponse(response, 'Failed to load current assignment.');
}
