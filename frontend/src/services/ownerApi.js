import { API_BASE_URL } from '../config/api';

async function parseJsonResponse(response, fallbackMessage) {
  if (!response.ok) {
    let errorMessage = fallbackMessage;

    try {
      const errorBody = await response.json();
      errorMessage = errorBody.error || errorBody.message || fallbackMessage;
    } catch {
      errorMessage = fallbackMessage;
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

export async function getOwnerSummary() {
  const response = await fetch(`${API_BASE_URL}/api/owner/summary`);
  return parseJsonResponse(response, 'Failed to load owner summary.');
}

export async function getOwnerResetHistory(actorUsername) {
  const encodedActor = encodeURIComponent(actorUsername || '');
  const response = await fetch(
    `${API_BASE_URL}/api/owner/reset-history?actorUsername=${encodedActor}`,
  );

  return parseJsonResponse(response, 'Failed to load reset history.');
}
