import app from './app.js';
import { env } from './config/env.js';
import database, { databasePath } from './db/database.js';
import { initializeDatabase } from './db/init.js';

initializeDatabase();

const userCounts = database
  .prepare(
    `
      SELECT role, COUNT(*) AS count
      FROM users
      GROUP BY role
    `,
  )
  .all()
  .reduce(
    (counts, row) => ({
      ...counts,
      [row.role]: row.count,
      total: counts.total + row.count,
    }),
    { total: 0, owner: 0, manager: 0, trainee: 0 },
  );

console.log(`SQLite DB path: ${databasePath}`);
console.log(
  `User counts: total=${userCounts.total} owner=${userCounts.owner} manager=${userCounts.manager} trainee=${userCounts.trainee}`,
);
console.log('startup init complete (non-destructive)');

app.listen(env.port, () => {
  console.log(`Bubble Tea Training API listening on port ${env.port}`);
});
