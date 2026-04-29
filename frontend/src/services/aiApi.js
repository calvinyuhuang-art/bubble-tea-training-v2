import { API_BASE_URL } from '../config/api';

async function parseJsonResponse(response, fallbackMessage) {
  if (!response.ok) {
    let errorMessage = fallbackMessage;

    try {
      const errorBody = await response.json();
      errorMessage = errorBody.error || errorBody.message || fallbackMessage;
    } catch {
      errorMessage = fallbackMessage;
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

export async function generateNextExamDraft(payload) {
  const response = await fetch(`${API_BASE_URL}/api/ai/next-exam`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJsonResponse(response, 'Failed to generate AI exam draft.');
}

export async function approveAiDraft({ draftId, approvedByUsername }) {
  const response = await fetch(`${API_BASE_URL}/api/ai/drafts/${draftId}/approve`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ approvedByUsername }),
  });

  return parseJsonResponse(response, 'Failed to approve AI exam draft.');
}

export async function regenerateAiDraftQuestions({
  draftId,
  selectedQuestionKeys,
}) {
  const response = await fetch(`${API_BASE_URL}/api/ai/drafts/${draftId}/regenerate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ selectedQuestionKeys }),
  });

  return parseJsonResponse(response, 'Failed to regenerate AI draft questions.');
}

export async function getManualQuestionOptions() {
  const response = await fetch(`${API_BASE_URL}/api/ai/manual-question-options`);

  return parseJsonResponse(response, 'Failed to load manual question options.');
}

export async function saveManualDraftQuestion({
  draftId,
  targetQuestionKey,
  targetIndex,
  drinkCondition,
  selectedComponentNames,
}) {
  const response = await fetch(`${API_BASE_URL}/api/ai/drafts/${draftId}/manual-question`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      targetQuestionKey,
      targetIndex,
      drinkCondition,
      selectedComponentNames,
    }),
  });

  return parseJsonResponse(response, 'Failed to save manual question.');
}

export async function assignAiDraft({
  draftId,
  traineeUsername,
  assignedByUsername,
}) {
  const response = await fetch(`${API_BASE_URL}/api/ai/drafts/${draftId}/assign`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ traineeUsername, assignedByUsername }),
  });

  return parseJsonResponse(response, 'Failed to assign AI exam draft.');
}
