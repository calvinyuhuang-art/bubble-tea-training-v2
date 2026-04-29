import { Router } from 'express';
import {
  changeUserPassword,
  listTraineeUsers,
  listUsersForOwner,
  updateUserEmail,
  updateUserRole,
} from '../modules/users/user.service.js';

const router = Router();

function getActorUsername(request) {
  return String(request.get('X-Actor-Username') || '').trim();
}

router.get('/', (request, response) => {
  const { error, statusCode, users } = listUsersForOwner(getActorUsername(request));

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(users);
});

router.get('/trainees', (_request, response) => {
  response.json(listTraineeUsers());
});

router.patch('/:username/role', (request, response) => {
  const { error, statusCode, user } = updateUserRole({
    actorUsername: getActorUsername(request),
    username: request.params.username,
    role: request.body?.role,
  });

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(user);
});

router.patch('/:username/email', (request, response) => {
  const { error, statusCode, user } = updateUserEmail({
    actorUsername: getActorUsername(request),
    username: request.params.username,
    email: request.body?.email,
  });

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(user);
});

router.patch('/:username/password', (request, response) => {
  const { error, statusCode, user } = changeUserPassword({
    actorUsername: getActorUsername(request),
    username: request.params.username,
    currentPassword: request.body?.currentPassword,
    newPassword: request.body?.newPassword,
  });

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(user);
});

export default router;
