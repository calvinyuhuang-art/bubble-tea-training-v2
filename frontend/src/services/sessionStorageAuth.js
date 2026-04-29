const SESSION_USER_KEY = 'bubbleTeaTraining.sessionUser';

export function getSessionUser() {
  const storedUser = sessionStorage.getItem(SESSION_USER_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    sessionStorage.removeItem(SESSION_USER_KEY);
    return null;
  }
}

export function storeSessionUser(user) {
  sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
  return user;
}

export function clearSessionUser() {
  sessionStorage.removeItem(SESSION_USER_KEY);
}
