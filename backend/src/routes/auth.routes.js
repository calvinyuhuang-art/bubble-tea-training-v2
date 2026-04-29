import { Router } from 'express';
import { loginUser, registerNewUser } from '../modules/auth/auth.service.js';

const router = Router();

router.post('/login', (request, response) => {
  const { error, statusCode, user } = loginUser(request.body);

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.json(user);
});

router.post('/register', (request, response) => {
  const { error, statusCode, user } = registerNewUser(request.body);

  if (error) {
    return response.status(statusCode).json({ error });
  }

  return response.status(statusCode).json(user);
});

export default router;
