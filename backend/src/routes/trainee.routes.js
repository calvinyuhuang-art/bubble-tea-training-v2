import { Router } from 'express';
import { resetTraineeData } from '../modules/resets/trainee-reset.service.js';
import { getTraineeHistoryByName } from '../modules/trainees/trainee-history.service.js';

const router = Router();

router.get('/:traineeName/history', (request, response) => {
  const traineeName = decodeURIComponent(request.params.traineeName);
  response.json(getTraineeHistoryByName(traineeName));
});

router.post('/:traineeUsername/reset', (request, response) => {
  const { error, statusCode, resetLog } = resetTraineeData({
    traineeUsername: decodeURIComponent(request.params.traineeUsername),
    actorUsername:
      request.body?.actorUsername || request.get('X-Actor-Username'),
    reason: request.body?.reason,
  });

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(resetLog);
});

export default router;
