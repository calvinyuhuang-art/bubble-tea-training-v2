import database, { databasePath } from '../src/db/database.js';
import { initializeDatabase } from '../src/db/init.js';
import { hashPassword } from '../src/modules/auth/password.js';

const EXPECTED_DB_SUFFIX = 'backend/data/bubble-tea-training.db';

function normalizePath(value) {
  return String(value || '').replaceAll('\\', '/');
}

function assertSafeDatabasePath() {
  const normalizedPath = normalizePath(databasePath);

  if (!normalizedPath.endsWith(EXPECTED_DB_SUFFIX)) {
    throw new Error(
      `Refusing QA reset. Database path must end with ${EXPECTED_DB_SUFFIX}.`,
    );
  }
}

function countRows(tableName) {
  return database.prepare(`SELECT COUNT(*) AS count FROM ${tableName}`).get().count;
}

function getCounts() {
  return {
    users: countRows('users'),
    assignments: countRows('assignments'),
    submissions: countRows('submissions'),
    ai_drafts: countRows('ai_drafts'),
    reset_logs: countRows('reset_logs'),
  };
}

function printCounts(label, counts) {
  console.log(`${label} counts:`);
  Object.entries(counts).forEach(([tableName, count]) => {
    console.log(`  ${tableName}: ${count}`);
  });
}

assertSafeDatabasePath();
initializeDatabase();

console.log('WARNING: This clears all users except owner');
console.log('This should only be run manually for clean QA');

const beforeCounts = getCounts();

const resetQaDatabase = database.transaction(() => {
  database.prepare('DELETE FROM assignments').run();
  database.prepare('DELETE FROM submissions').run();
  database.prepare('DELETE FROM ai_drafts').run();
  database.prepare('DELETE FROM reset_logs').run();
  database.prepare("DELETE FROM users WHERE username != 'owner'").run();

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
        ON CONFLICT(username) DO UPDATE SET
          id = excluded.id,
          firstName = excluded.firstName,
          lastName = excluded.lastName,
          email = excluded.email,
          role = excluded.role,
          password = excluded.password,
          passwordHash = excluded.passwordHash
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

  database.prepare("DELETE FROM users WHERE username != 'owner'").run();
});

resetQaDatabase();

const afterCounts = getCounts();
const owner = database
  .prepare("SELECT username FROM users WHERE username = 'owner' LIMIT 1")
  .get();

printCounts('Before reset', beforeCounts);
printCounts('After reset', afterCounts);
console.log(`Final owner username: ${owner?.username || 'missing'}`);
