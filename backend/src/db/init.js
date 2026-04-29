import database from './database.js';
import { hashPassword } from '../modules/auth/password.js';

function ensureColumn(tableName, columnName, columnDefinition) {
  const columns = database.prepare(`PRAGMA table_info(${tableName})`).all();
  const hasColumn = columns.some((column) => column.name === columnName);

  if (!hasColumn) {
    database.exec(
      `ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${columnDefinition}`,
    );
  }
}

export function initializeDatabase() {
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL,
      password TEXT,
      passwordHash TEXT,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS assignments (
      id TEXT PRIMARY KEY,
      traineeUsername TEXT,
      traineeName TEXT NOT NULL,
      currentExamNumber INTEGER NOT NULL,
      assignmentStatus TEXT NOT NULL,
      completedAt TEXT,
      completedSubmissionId TEXT,
      assignedExamJson TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      traineeUsername TEXT,
      traineeName TEXT NOT NULL,
      assignmentId TEXT,
      examId TEXT NOT NULL,
      examTitle TEXT NOT NULL,
      elapsedSeconds INTEGER NOT NULL,
      questionsJson TEXT NOT NULL,
      weakAreasJson TEXT NOT NULL,
      reviewStatus TEXT NOT NULL,
      reviewedAt TEXT,
      reviewedSubmissionJson TEXT,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ai_drafts (
      draftId TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      generatedAt TEXT NOT NULL,
      generatedByUsername TEXT,
      traineeUsername TEXT NOT NULL,
      traineeName TEXT NOT NULL,
      questionsJson TEXT NOT NULL,
      planSummaryJson TEXT NOT NULL,
      targetWeakAreasJson TEXT NOT NULL,
      validationStatus TEXT NOT NULL,
      approvalStatus TEXT NOT NULL,
      approvedByUsername TEXT,
      approvedAt TEXT,
      assignedAssignmentId TEXT
    );

    CREATE TABLE IF NOT EXISTS reset_logs (
      resetId TEXT PRIMARY KEY,
      traineeUsername TEXT NOT NULL,
      traineeName TEXT NOT NULL,
      performedByUsername TEXT NOT NULL,
      performedByRole TEXT NOT NULL,
      reason TEXT,
      affectedSummaryJson TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );
  `);

  migrateUsersTable();
  ensureColumn('assignments', 'traineeUsername', 'TEXT');
  ensureColumn('submissions', 'traineeUsername', 'TEXT');

  const seededUsers = [
    {
      id: 'user_owner',
      username: 'owner',
      firstName: 'Mock',
      lastName: 'Owner',
      email: 'owner@example.local',
      role: 'owner',
      password: 'owner123',
      createdAt: '2026-04-24T00:00:00.000Z',
    },
  ];

  const insertUserStatement = database.prepare(`
    INSERT OR IGNORE INTO users (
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
  `);

  seededUsers.forEach((user) => {
    insertUserStatement.run(
      user.id,
      user.username,
      user.firstName,
      user.lastName,
      user.email,
      user.role,
      null,
      hashPassword(user.password),
      user.createdAt,
    );
  });

  ensureOwnerAccount();
  hashLegacyPlaintextPasswords();
}

function splitDisplayName(displayName, username) {
  const parts = String(displayName || username || '').trim().split(/\s+/);

  if (parts.length === 0 || !parts[0]) {
    return {
      firstName: String(username || 'User'),
      lastName: '',
    };
  }

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

function migrateUsersTable() {
  const columns = database.prepare('PRAGMA table_info(users)').all();
  const columnNames = columns.map((column) => column.name);

  if (columnNames.includes('displayName')) {
    database.exec(`
      ALTER TABLE users RENAME TO users_legacy;

      CREATE TABLE users (
        id TEXT PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        firstName TEXT NOT NULL,
        lastName TEXT NOT NULL,
        email TEXT NOT NULL,
        role TEXT NOT NULL,
        password TEXT,
        passwordHash TEXT,
        createdAt TEXT NOT NULL
      );
    `);

    const legacyRows = database.prepare('SELECT * FROM users_legacy').all();
    const insertStatement = database.prepare(`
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
    `);

    legacyRows.forEach((row) => {
      const name = splitDisplayName(row.displayName, row.username);
      insertStatement.run(
        row.id,
        row.username,
        row.firstName || name.firstName,
        row.lastName || name.lastName,
        row.email || `${row.username}@example.local`,
        row.role,
        row.password || null,
        row.passwordHash || null,
        row.createdAt,
      );
    });

    database.exec('DROP TABLE users_legacy');
    return;
  }

  ensureColumn('users', 'firstName', "TEXT NOT NULL DEFAULT ''");
  ensureColumn('users', 'lastName', "TEXT NOT NULL DEFAULT ''");
  ensureColumn('users', 'email', "TEXT NOT NULL DEFAULT ''");
  ensureColumn('users', 'passwordHash', 'TEXT');
}

function hashLegacyPlaintextPasswords() {
  const rows = database
    .prepare(
      `
        SELECT username, password
        FROM users
        WHERE (passwordHash IS NULL OR passwordHash = '')
          AND password IS NOT NULL
          AND password != ''
      `,
    )
    .all();

  const updateStatement = database.prepare(`
    UPDATE users
    SET passwordHash = ?, password = NULL
    WHERE username = ?
  `);

  rows.forEach((row) => {
    updateStatement.run(hashPassword(row.password), row.username);
  });
}

function ensureOwnerAccount() {
  const ownerCount = database
    .prepare("SELECT COUNT(*) AS count FROM users WHERE role = 'owner'")
    .get().count;

  if (ownerCount > 0) {
    return;
  }

  const existingOwnerUsername = database
    .prepare('SELECT username FROM users WHERE username = ? LIMIT 1')
    .get('owner');

  if (existingOwnerUsername) {
    database
      .prepare(
        `
          UPDATE users
          SET role = 'owner',
              firstName = CASE WHEN firstName = '' THEN 'Mock' ELSE firstName END,
              lastName = CASE WHEN lastName = '' THEN 'Owner' ELSE lastName END,
              email = CASE WHEN email = '' THEN 'owner@example.local' ELSE email END
          WHERE username = 'owner'
        `,
      )
      .run();
    return;
  }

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
      'user_owner',
      'owner',
      'Mock',
      'Owner',
      'owner@example.local',
      'owner',
      null,
      hashPassword('owner123'),
      new Date().toISOString(),
    );
}
