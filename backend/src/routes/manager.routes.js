import { Router } from 'express';
import { getManagerDashboardSummary } from '../modules/manager/manager-dashboard.service.js';

const router = Router();

router.get('/dashboard', (_request, response) => {
  response.json(getManagerDashboardSummary());
});

export default router;
