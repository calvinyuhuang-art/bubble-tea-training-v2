import database from '../../db/database.js';

function parseJsonField(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function mapDraftRow(row) {
  if (!row) {
    return null;
  }

  return {
    draftId: row.draftId,
    title: row.title,
    generatedAt: row.generatedAt,
    generatedByUsername: row.generatedByUsername || null,
    traineeUsername: row.traineeUsername,
    traineeName: row.traineeName,
    questions: parseJsonField(row.questionsJson, []),
    planSummary: parseJsonField(row.planSummaryJson, null),
    targetWeakAreas: parseJsonField(row.targetWeakAreasJson, []),
    validationStatus: row.validationStatus,
    approvalStatus: row.approvalStatus,
    approvedByUsername: row.approvedByUsername || null,
    approvedAt: row.approvedAt || null,
    assignedAssignmentId: row.assignedAssignmentId || null,
  };
}

export function createAiDraftRecord(draft) {
  database
    .prepare(
      `
        INSERT INTO ai_drafts (
          draftId,
          title,
          generatedAt,
          generatedByUsername,
          traineeUsername,
          traineeName,
          questionsJson,
          planSummaryJson,
          targetWeakAreasJson,
          validationStatus,
          approvalStatus,
          approvedByUsername,
          approvedAt,
          assignedAssignmentId
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
    )
    .run(
      draft.draftId,
      draft.title,
      draft.generatedAt,
      draft.generatedByUsername || null,
      draft.traineeUsername,
      draft.traineeName,
      JSON.stringify(draft.questions),
      JSON.stringify(draft.planSummary || null),
      JSON.stringify(draft.targetWeakAreas || []),
      draft.validationStatus,
      draft.approvalStatus,
      draft.approvedByUsername || null,
      draft.approvedAt || null,
      draft.assignedAssignmentId || null,
    );

  return draft;
}

export function findAiDraftRecordById(draftId) {
  const row = database
    .prepare('SELECT * FROM ai_drafts WHERE draftId = ? LIMIT 1')
    .get(draftId);

  return mapDraftRow(row);
}

export function updateAiDraftRecord(draftId, updates) {
  const existingDraft = findAiDraftRecordById(draftId);

  if (!existingDraft) {
    return null;
  }

  const nextDraft = {
    ...existingDraft,
    ...updates,
  };

  database
    .prepare(
      `
        UPDATE ai_drafts
        SET
          title = ?,
          generatedAt = ?,
          generatedByUsername = ?,
          traineeUsername = ?,
          traineeName = ?,
          questionsJson = ?,
          planSummaryJson = ?,
          targetWeakAreasJson = ?,
          validationStatus = ?,
          approvalStatus = ?,
          approvedByUsername = ?,
          approvedAt = ?,
          assignedAssignmentId = ?
        WHERE draftId = ?
      `,
    )
    .run(
      nextDraft.title,
      nextDraft.generatedAt,
      nextDraft.generatedByUsername || null,
      nextDraft.traineeUsername,
      nextDraft.traineeName,
      JSON.stringify(nextDraft.questions),
      JSON.stringify(nextDraft.planSummary || null),
      JSON.stringify(nextDraft.targetWeakAreas || []),
      nextDraft.validationStatus,
      nextDraft.approvalStatus,
      nextDraft.approvedByUsername || null,
      nextDraft.approvedAt || null,
      nextDraft.assignedAssignmentId || null,
      draftId,
    );

  return nextDraft;
}
