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

function actorHeaders(actorUsername) {
  return {
    'Content-Type': 'application/json',
    'X-Actor-Username': actorUsername || '',
  };
}

export async function listUsers(actorUsername) {
  const response = await fetch(`${API_BASE_URL}/api/users`, {
    headers: {
      'X-Actor-Username': actorUsername || '',
    },
  });

  return parseJsonResponse(response, 'Failed to load users.');
}

export async function updateUserRole({ actorUsername, username, role }) {
  const response = await fetch(`${API_BASE_URL}/api/users/${encodeURIComponent(username)}/role`, {
    method: 'PATCH',
    headers: actorHeaders(actorUsername),
    body: JSON.stringify({ role }),
  });

  return parseJsonResponse(response, 'Failed to update role.');
}

export async function updateUserEmail({ actorUsername, username, email }) {
  const response = await fetch(`${API_BASE_URL}/api/users/${encodeURIComponent(username)}/email`, {
    method: 'PATCH',
    headers: actorHeaders(actorUsername),
    body: JSON.stringify({ email }),
  });

  return parseJsonResponse(response, 'Failed to update email.');
}

export async function changeUserPassword({
  actorUsername,
  username,
  currentPassword,
  newPassword,
}) {
  const response = await fetch(`${API_BASE_URL}/api/users/${encodeURIComponent(username)}/password`, {
    method: 'PATCH',
    headers: actorHeaders(actorUsername),
    body: JSON.stringify({ currentPassword, newPassword }),
  });

  return parseJsonResponse(response, 'Failed to change password.');
}
