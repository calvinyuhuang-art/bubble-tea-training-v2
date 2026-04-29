import { Router } from 'express';
import {
  approveAiDraft,
  assignApprovedAiDraft,
  getAiDraftById,
  getManualQuestionOptions,
  regenerateAiDraftQuestions,
  replaceAiDraftQuestionManually,
} from '../modules/ai/ai-draft.service.js';
import { generateNextExamDraft } from '../modules/ai/next-exam.service.js';

const router = Router();

router.post('/next-exam', async (request, response) => {
  const result = await generateNextExamDraft(request.body);

  if (result.statusCode) {
    return response
      .status(result.statusCode)
      .json({ aiEnabled: result.aiEnabled, message: result.message });
  }

  return response.json(result);
});

router.get('/drafts/:draftId', (request, response) => {
  const { error, statusCode, draftExam } = getAiDraftById(request.params.draftId);

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json({ draftExam });
});

router.get('/manual-question-options', (_request, response) => {
  const { error, statusCode, options } = getManualQuestionOptions();

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json({ options });
});

router.post('/drafts/:draftId/approve', (request, response) => {
  const { error, statusCode, draftExam } = approveAiDraft({
    draftId: request.params.draftId,
    approvedByUsername: request.body?.approvedByUsername,
  });

  if (error) {
    return response.status(statusCode).json({ error, draftExam });
  }

  return response.json({ draftExam });
});

router.post('/drafts/:draftId/manual-question', (request, response) => {
  const { error, statusCode, draftExam } = replaceAiDraftQuestionManually({
    draftId: request.params.draftId,
    targetQuestionKey: request.body?.targetQuestionKey,
    targetIndex: request.body?.targetIndex,
    drinkCondition: request.body?.drinkCondition,
    selectedComponentNames: request.body?.selectedComponentNames,
  });

  if (error) {
    return response.status(statusCode).json({ error, draftExam });
  }

  return response.json({ draftExam });
});

router.post('/drafts/:draftId/regenerate', async (request, response) => {
  const { error, statusCode, draftExam } = await regenerateAiDraftQuestions({
    draftId: request.params.draftId,
    selectedQuestionKeys: request.body?.selectedQuestionKeys,
  });

  if (error) {
    return response.status(statusCode).json({ error, draftExam });
  }

  return response.json({ draftExam });
});

router.post('/drafts/:draftId/assign', (request, response) => {
  const { error, statusCode, draftExam, assignment } = assignApprovedAiDraft({
    draftId: request.params.draftId,
    traineeUsername: request.body?.traineeUsername,
    assignedByUsername: request.body?.assignedByUsername,
  });

  if (error) {
    return response.status(statusCode).json({ error, draftExam });
  }

  return response.status(statusCode).json({ draftExam, assignment });
});

export default router;
