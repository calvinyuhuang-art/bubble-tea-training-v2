import { Router } from 'express';
import {
  createSubmission,
  getSubmissionById,
  listSubmissions,
  saveSubmissionReview,
} from '../modules/submissions/submission.service.js';

const router = Router();

router.post('/', (request, response) => {
  const { error, submission } = createSubmission(request.body);

  if (error) {
    return response.status(400).json({ error });
  }

  return response.status(201).json(submission);
});

router.get('/', (_request, response) => {
  response.json(listSubmissions());
});

router.get('/:id', (request, response) => {
  const submission = getSubmissionById(request.params.id);

  if (!submission) {
    return response.status(404).json({ error: 'Submission not found.' });
  }

  return response.json(submission);
});

router.put('/:id/review', (request, response) => {
  const { error, statusCode, submission } = saveSubmissionReview(
    request.params.id,
    request.body,
  );

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(submission);
});

export default router;
