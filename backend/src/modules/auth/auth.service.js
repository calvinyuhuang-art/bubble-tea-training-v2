import database from '../../db/database.js';
import { verifyPassword } from './password.js';
import { registerUser } from '../users/user.service.js';

function mapUserRow(row) {
  if (!row) {
    return null;
  }

  return {
    username: row.username,
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    role: row.role,
  };
}

export function registerNewUser(payload) {
  return registerUser(payload);
}

export function loginUser(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      error: 'Login payload must be an object.',
      statusCode: 400,
      user: null,
    };
  }

  const username = String(payload.username || '').trim();
  const password = String(payload.password || '').trim();
  const role = String(payload.role || '').trim();

  if (!username || !password) {
    return {
      error: 'Username and password are required.',
      statusCode: 400,
      user: null,
    };
  }

  const userRow = database
    .prepare(
      `
        SELECT username, firstName, lastName, email, role, passwordHash
        FROM users
        WHERE username = ?
        LIMIT 1
      `,
    )
    .get(username);

  if (!userRow) {
    return {
      error: 'Invalid username, password, or role.',
      statusCode: 401,
      user: null,
    };
  }

  if (!verifyPassword(password, userRow.passwordHash)) {
    return {
      error: 'Invalid username, password, or role.',
      statusCode: 401,
      user: null,
    };
  }

  if (role && userRow.role !== role) {
    return {
      error: 'Invalid username, password, or role.',
      statusCode: 401,
      user: null,
    };
  }

  return {
    error: null,
    statusCode: 200,
    user: mapUserRow(userRow),
  };
}
