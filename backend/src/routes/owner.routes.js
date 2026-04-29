import { Router } from 'express';
import { getOwnerSummary } from '../modules/owner/owner-summary.service.js';
import { listResetHistoryForOwner } from '../modules/resets/trainee-reset.service.js';

const router = Router();

router.get('/summary', (request, response) => {
  response.json(getOwnerSummary());
});

router.get('/reset-history', (request, response) => {
  const { error, statusCode, resetLogs } = listResetHistoryForOwner(
    request.query.actorUsername || request.get('X-Actor-Username'),
  );

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(resetLogs);
});

export default router;
