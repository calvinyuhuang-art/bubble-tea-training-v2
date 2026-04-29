import database from '../../db/database.js';
import { hashPassword, verifyPassword } from '../auth/password.js';

function mapSafeUser(row) {
  return {
    username: row.username,
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    role: row.role,
  };
}

function mapFullUser(row) {
  if (!row) {
    return null;
  }

  return {
    username: row.username,
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    role: row.role,
    createdAt: row.createdAt,
  };
}

function createUserId(username) {
  return `user_${String(username).toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now()}`;
}

function normalizeUserFields(payload) {
  return {
    username: String(payload.username || '').trim(),
    firstName: String(payload.firstName || '').trim(),
    lastName: String(payload.lastName || '').trim(),
    email: String(payload.email || '').trim(),
    password: String(payload.password || ''),
  };
}

function isValidSimpleEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function findUserRowByUsername(username) {
  return database
    .prepare(
      `
        SELECT id, username, firstName, lastName, email, role, password, passwordHash, createdAt
        FROM users
        WHERE username = ?
        LIMIT 1
      `,
    )
    .get(username);
}

function isOwner(username) {
  const user = findUserRowByUsername(String(username || '').trim());
  return user?.role === 'owner';
}

function countOwners() {
  const row = database
    .prepare("SELECT COUNT(*) AS count FROM users WHERE role = 'owner'")
    .get();

  return row.count;
}

export function listTraineeUsers() {
  const rows = database
    .prepare(
      `
        SELECT username, firstName, lastName, email, role
        FROM users
        WHERE role = 'trainee'
        ORDER BY username ASC
      `,
    )
    .all();

  return rows.map(mapSafeUser);
}

export function listUsers() {
  const rows = database
    .prepare(
      `
        SELECT username, firstName, lastName, email, role
        FROM users
        ORDER BY
          CASE role
            WHEN 'owner' THEN 1
            WHEN 'manager' THEN 2
            WHEN 'trainee' THEN 3
            ELSE 4
          END,
          username ASC
      `,
    )
    .all();

  return rows.map(mapSafeUser);
}

export function listUsersForOwner(actorUsername) {
  if (!isOwner(actorUsername)) {
    return {
      error: 'Only owners can list users.',
      statusCode: 403,
      users: [],
    };
  }

  return {
    error: null,
    statusCode: 200,
    users: listUsers(),
  };
}

export function findTraineeUserByIdentity(identity) {
  const normalizedIdentity = String(identity || '').trim();

  if (!normalizedIdentity) {
    return null;
  }

  const row = database
    .prepare(
      `
        SELECT id, username, firstName, lastName, email, role, createdAt
        FROM users
        WHERE role = 'trainee'
          AND (
            username = ?
            OR TRIM(firstName || ' ' || lastName) = ?
          )
        LIMIT 1
      `,
    )
    .get(normalizedIdentity, normalizedIdentity);

  return mapFullUser(row);
}

export function findUserByUsername(username) {
  const row = findUserRowByUsername(String(username || '').trim());
  return mapFullUser(row);
}

export function listUsersByRoles(roles) {
  const requestedRoles = (roles || [])
    .map((role) => String(role || '').trim())
    .filter(Boolean);

  if (requestedRoles.length === 0) {
    return [];
  }

  const placeholders = requestedRoles.map(() => '?').join(', ');
  const rows = database
    .prepare(
      `
        SELECT id, username, firstName, lastName, email, role, createdAt
        FROM users
        WHERE role IN (${placeholders})
        ORDER BY
          CASE role
            WHEN 'owner' THEN 1
            WHEN 'manager' THEN 2
            WHEN 'trainee' THEN 3
            ELSE 4
          END,
          username ASC
      `,
    )
    .all(...requestedRoles);

  return rows.map(mapFullUser);
}

export function registerUser(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      error: 'Registration payload must be an object.',
      statusCode: 400,
      user: null,
    };
  }

  const fields = normalizeUserFields(payload);

  if (!fields.username) {
    return { error: 'Username is required.', statusCode: 400, user: null };
  }

  if (!fields.firstName) {
    return { error: 'First name is required.', statusCode: 400, user: null };
  }

  if (!fields.lastName) {
    return { error: 'Last name is required.', statusCode: 400, user: null };
  }

  if (!fields.email) {
    return { error: 'Email is required.', statusCode: 400, user: null };
  }

  if (!fields.password) {
    return { error: 'Password is required.', statusCode: 400, user: null };
  }

  if (findUserRowByUsername(fields.username)) {
    return { error: 'Username is already registered.', statusCode: 409, user: null };
  }

  const user = {
    id: createUserId(fields.username),
    username: fields.username,
    firstName: fields.firstName,
    lastName: fields.lastName,
    email: fields.email,
    role: 'trainee',
    passwordHash: hashPassword(fields.password),
    createdAt: new Date().toISOString(),
  };

  database
    .prepare(
      `
        INSERT INTO users (
          id,
          username,
          firstName,
          lastName,
          email,
          role,
          password,
          passwordHash,
          createdAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
    )
    .run(
      user.id,
      user.username,
      user.firstName,
      user.lastName,
      user.email,
      user.role,
      null,
      user.passwordHash,
      user.createdAt,
    );

  return {
    error: null,
    statusCode: 201,
    user: mapSafeUser(user),
  };
}

export function updateUserRole({ actorUsername, username, role }) {
  if (!isOwner(actorUsername)) {
    return {
      error: 'Only owners can update user roles.',
      statusCode: 403,
      user: null,
    };
  }

  const normalizedUsername = String(username || '').trim();
  const nextRole = String(role || '').trim();
  const user = findUserRowByUsername(normalizedUsername);

  if (!user) {
    return { error: 'User not found.', statusCode: 404, user: null };
  }

  if (!['trainee', 'manager'].includes(nextRole)) {
    return {
      error: 'Role can only be updated to trainee or manager.',
      statusCode: 400,
      user: null,
    };
  }

  if (user.role === 'owner') {
    return {
      error: 'Owner role cannot be changed from this screen.',
      statusCode: 400,
      user: null,
    };
  }

  database
    .prepare('UPDATE users SET role = ? WHERE username = ?')
    .run(nextRole, normalizedUsername);

  return {
    error: null,
    statusCode: 200,
    user: mapSafeUser(findUserRowByUsername(normalizedUsername)),
  };
}

export function updateUserEmail({ actorUsername, username, email }) {
  const normalizedActor = String(actorUsername || '').trim();
  const normalizedUsername = String(username || '').trim();
  const nextEmail = String(email || '').trim();

  if (normalizedActor !== normalizedUsername && !isOwner(normalizedActor)) {
    return {
      error: 'You can only update your own account.',
      statusCode: 403,
      user: null,
    };
  }

  if (!nextEmail) {
    return { error: 'Email is required.', statusCode: 400, user: null };
  }

  if (!isValidSimpleEmail(nextEmail)) {
    return { error: 'Enter a valid email address.', statusCode: 400, user: null };
  }

  if (!findUserRowByUsername(normalizedUsername)) {
    return { error: 'User not found.', statusCode: 404, user: null };
  }

  database
    .prepare('UPDATE users SET email = ? WHERE username = ?')
    .run(nextEmail, normalizedUsername);

  return {
    error: null,
    statusCode: 200,
    user: mapSafeUser(findUserRowByUsername(normalizedUsername)),
  };
}

export function changeUserPassword({
  actorUsername,
  username,
  currentPassword,
  newPassword,
}) {
  const normalizedActor = String(actorUsername || '').trim();
  const normalizedUsername = String(username || '').trim();

  if (normalizedActor !== normalizedUsername) {
    return {
      error: 'You can only change your own password.',
      statusCode: 403,
      user: null,
    };
  }

  const user = findUserRowByUsername(normalizedUsername);

  if (!user) {
    return { error: 'User not found.', statusCode: 404, user: null };
  }

  if (!String(currentPassword || '')) {
    return { error: 'Current password is required.', statusCode: 400, user: null };
  }

  if (!String(newPassword || '')) {
    return { error: 'New password is required.', statusCode: 400, user: null };
  }

  if (!verifyPassword(currentPassword, user.passwordHash)) {
    return { error: 'Current password is incorrect.', statusCode: 401, user: null };
  }

  database
    .prepare('UPDATE users SET passwordHash = ?, password = NULL WHERE username = ?')
    .run(hashPassword(newPassword), normalizedUsername);

  return {
    error: null,
    statusCode: 200,
    user: mapSafeUser(findUserRowByUsername(normalizedUsername)),
  };
}

export function canDemoteOwner(username) {
  const user = findUserRowByUsername(username);
  return user?.role !== 'owner' || countOwners() > 1;
}
