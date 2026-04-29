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

function withDisplayName(user) {
  return {
    ...user,
    displayName:
      `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
  };
}

export async function getManagerDashboard() {
  const response = await fetch(`${API_BASE_URL}/api/manager/dashboard`);
  return parseJsonResponse(response, 'Failed to load manager dashboard.');
}

export async function getTrainees() {
  const response = await fetch(`${API_BASE_URL}/api/users/trainees`);
  const trainees = await parseJsonResponse(response, 'Failed to load trainees.');
  return trainees.map(withDisplayName);
}
