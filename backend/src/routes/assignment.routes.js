import { Router } from 'express';
import {
  createAssignment,
  getCurrentAssignmentByTraineeName,
  listAssignments,
} from '../modules/assignments/assignment.service.js';

const router = Router();

router.post('/', (request, response) => {
  const { error, assignment } = createAssignment(request.body);

  if (error) {
    return response.status(400).json({ error });
  }

  return response.status(201).json(assignment);
});

router.get('/', (_request, response) => {
  response.json(listAssignments());
});

router.get('/:traineeName/current', (request, response) => {
  const assignment = getCurrentAssignmentByTraineeName(request.params.traineeName);

  if (!assignment) {
    return response.status(404).json({ error: 'Assignment not found.' });
  }

  return response.json(assignment);
});

export default router;
