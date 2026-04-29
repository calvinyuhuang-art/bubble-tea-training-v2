import { Router } from 'express';

const router = Router();

router.get('/', (_request, response) => {
  response.json({
    status: 'ok',
    service: 'bubble-tea-training-v2-api',
  });
});

export default router;
