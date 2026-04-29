import database from '../../db/database.js';

function mapResetLogRow(row) {
  if (!row) {
    return null;
  }

  return {
    resetId: row.resetId,
    traineeUsername: row.traineeUsername,
    traineeName: row.traineeName,
    performedByUsername: row.performedByUsername,
    performedByRole: row.performedByRole,
    reason: row.reason || '',
    affectedSummary: JSON.parse(row.affectedSummaryJson),
    createdAt: row.createdAt,
  };
}

export function createResetLogRecord(resetLog) {
  database
    .prepare(
      `
        INSERT INTO reset_logs (
          resetId,
          traineeUsername,
          traineeName,
          performedByUsername,
          performedByRole,
          reason,
          affectedSummaryJson,
          createdAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
    )
    .run(
      resetLog.resetId,
      resetLog.traineeUsername,
      resetLog.traineeName,
      resetLog.performedByUsername,
      resetLog.performedByRole,
      resetLog.reason || null,
      JSON.stringify(resetLog.affectedSummary),
      resetLog.createdAt,
    );

  return resetLog;
}

export function listResetLogRecords() {
  const rows = database
    .prepare('SELECT * FROM reset_logs ORDER BY createdAt DESC')
    .all();

  return rows.map(mapResetLogRow);
}
