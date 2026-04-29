import database from '../../db/database.js';

function mapAssignmentRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    traineeUsername: row.traineeUsername || null,
    traineeName: row.traineeName,
    currentExamNumber: row.currentExamNumber,
    assignmentStatus: row.assignmentStatus,
    completedAt: row.completedAt,
    completedSubmissionId: row.completedSubmissionId,
    assignedExam: JSON.parse(row.assignedExamJson),
    createdAt: row.createdAt,
  };
}

export function createAssignmentRecord(assignment) {
  const statement = database.prepare(`
    INSERT INTO assignments (
      id,
      traineeUsername,
      traineeName,
      currentExamNumber,
      assignmentStatus,
      completedAt,
      completedSubmissionId,
      assignedExamJson,
      createdAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  statement.run(
    assignment.id,
    assignment.traineeUsername || null,
    assignment.traineeName,
    assignment.currentExamNumber,
    assignment.assignmentStatus,
    assignment.completedAt,
    assignment.completedSubmissionId,
    JSON.stringify(assignment.assignedExam),
    assignment.createdAt,
  );

  return assignment;
}

export function supersedeActiveAssignmentRecordsForTrainee(traineeUsername) {
  const normalizedUsername = String(traineeUsername || '').trim();

  if (!normalizedUsername) {
    return 0;
  }

  const statement = database.prepare(`
    UPDATE assignments
    SET assignmentStatus = 'superseded'
    WHERE traineeUsername = ?
      AND assignmentStatus = 'active'
  `);

  const result = statement.run(normalizedUsername);
  return result.changes;
}

export function listAssignmentRecords() {
  const rows = database
    .prepare('SELECT * FROM assignments ORDER BY createdAt ASC')
    .all();

  return rows.map(mapAssignmentRow);
}

export function findCurrentAssignmentRecordByTraineeName(traineeName) {
  const row = database
    .prepare(
      `
        SELECT *
        FROM assignments
        WHERE (traineeUsername = ? OR traineeName = ?) AND assignmentStatus = 'active'
        ORDER BY createdAt DESC
        LIMIT 1
      `,
    )
    .get(traineeName, traineeName);

  return mapAssignmentRow(row);
}

export function countAssignmentRecordsForTrainee({
  traineeUsername,
  legacyTraineeName,
}) {
  const row = database
    .prepare(
      `
        SELECT COUNT(*) AS count
        FROM assignments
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

export function resetAssignmentRecordsForTrainee({
  traineeUsername,
  legacyTraineeName,
}) {
  const result = database
    .prepare(
      `
        UPDATE assignments
        SET assignmentStatus = 'reset'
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

export function findAssignmentRecordById(id) {
  const row = database
    .prepare('SELECT * FROM assignments WHERE id = ? LIMIT 1')
    .get(id);

  return mapAssignmentRow(row);
}

export function updateAssignmentRecord(id, updates) {
  const existingAssignment = findAssignmentRecordById(id);

  if (!existingAssignment) {
    return null;
  }

  const nextAssignment = {
    ...existingAssignment,
    ...updates,
  };

  const statement = database.prepare(`
    UPDATE assignments
    SET
      traineeUsername = ?,
      traineeName = ?,
      currentExamNumber = ?,
      assignmentStatus = ?,
      completedAt = ?,
      completedSubmissionId = ?,
      assignedExamJson = ?,
      createdAt = ?
    WHERE id = ?
  `);

  statement.run(
    nextAssignment.traineeUsername || null,
    nextAssignment.traineeName,
    nextAssignment.currentExamNumber,
    nextAssignment.assignmentStatus,
    nextAssignment.completedAt,
    nextAssignment.completedSubmissionId,
    JSON.stringify(nextAssignment.assignedExam),
    nextAssignment.createdAt,
    id,
  );

  return nextAssignment;
}
