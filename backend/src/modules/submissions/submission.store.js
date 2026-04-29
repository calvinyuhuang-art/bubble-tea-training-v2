import database from '../../db/database.js';

function mapSubmissionRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    traineeUsername: row.traineeUsername || null,
    traineeName: row.traineeName,
    assignmentId: row.assignmentId,
    examId: row.examId,
    examTitle: row.examTitle,
    elapsedSeconds: row.elapsedSeconds,
    questions: JSON.parse(row.questionsJson),
    weakAreas: JSON.parse(row.weakAreasJson),
    reviewStatus: row.reviewStatus,
    reviewedAt: row.reviewedAt,
    reviewedSubmission: row.reviewedSubmissionJson
      ? JSON.parse(row.reviewedSubmissionJson)
      : undefined,
    createdAt: row.createdAt,
  };
}

export function createSubmissionRecord(submission) {
  const statement = database.prepare(`
    INSERT INTO submissions (
      id,
      traineeUsername,
      traineeName,
      assignmentId,
      examId,
      examTitle,
      elapsedSeconds,
      questionsJson,
      weakAreasJson,
      reviewStatus,
      reviewedAt,
      reviewedSubmissionJson,
      createdAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  statement.run(
    submission.id,
    submission.traineeUsername || null,
    submission.traineeName,
    submission.assignmentId,
    submission.examId,
    submission.examTitle,
    submission.elapsedSeconds,
    JSON.stringify(submission.questions),
    JSON.stringify(submission.weakAreas),
    submission.reviewStatus,
    submission.reviewedAt || null,
    submission.reviewedSubmission
      ? JSON.stringify(submission.reviewedSubmission)
      : null,
    submission.createdAt,
  );

  return submission;
}

export function listSubmissionRecords() {
  const rows = database
    .prepare('SELECT * FROM submissions ORDER BY createdAt ASC')
    .all();

  return rows.map(mapSubmissionRow);
}

export function countSubmissionRecordsForTrainee({
  traineeUsername,
  legacyTraineeName,
}) {
  const row = database
    .prepare(
      `
        SELECT COUNT(*) AS count
        FROM submissions
        WHERE traineeUsername = ?
          OR (
            (traineeUsername IS NULL OR traineeUsername = '')
            AND traineeName = ?
          )
      `,
    )
    .get(traineeUsername, legacyTraineeName);

  return row.count;
}

export function deleteSubmissionRecordsForTrainee({
  traineeUsername,
  legacyTraineeName,
}) {
  const result = database
    .prepare(
      `
        DELETE FROM submissions
        WHERE traineeUsername = ?
          OR (
            (traineeUsername IS NULL OR traineeUsername = '')
            AND traineeName = ?
          )
      `,
    )
    .run(traineeUsername, legacyTraineeName);

  return result.changes;
}

export function findSubmissionRecordById(id) {
  const row = database
    .prepare('SELECT * FROM submissions WHERE id = ? LIMIT 1')
    .get(id);

  return mapSubmissionRow(row);
}

export function updateSubmissionRecord(id, updates) {
  const existingSubmission = findSubmissionRecordById(id);

  if (!existingSubmission) {
    return null;
  }

  const nextSubmission = {
    ...existingSubmission,
    ...updates,
  };

  const statement = database.prepare(`
    UPDATE submissions
    SET
      traineeUsername = ?,
      traineeName = ?,
      assignmentId = ?,
      examId = ?,
      examTitle = ?,
      elapsedSeconds = ?,
      questionsJson = ?,
      weakAreasJson = ?,
      reviewStatus = ?,
      reviewedAt = ?,
      reviewedSubmissionJson = ?,
      createdAt = ?
    WHERE id = ?
  `);

  statement.run(
    nextSubmission.traineeUsername || null,
    nextSubmission.traineeName,
    nextSubmission.assignmentId,
    nextSubmission.examId,
    nextSubmission.examTitle,
    nextSubmission.elapsedSeconds,
    JSON.stringify(nextSubmission.questions),
    JSON.stringify(nextSubmission.weakAreas),
    nextSubmission.reviewStatus,
    nextSubmission.reviewedAt || null,
    nextSubmission.reviewedSubmission
      ? JSON.stringify(nextSubmission.reviewedSubmission)
      : null,
    nextSubmission.createdAt,
    id,
  );

  return nextSubmission;
}
