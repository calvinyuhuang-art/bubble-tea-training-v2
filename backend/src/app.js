import cors from 'cors';
import express from 'express';
import aiRoutes from './routes/ai.routes.js';
import authRoutes from './routes/auth.routes.js';
import healthRoutes from './routes/health.routes.js';
import assignmentRoutes from './routes/assignment.routes.js';
import managerRoutes from './routes/manager.routes.js';
import ownerRoutes from './routes/owner.routes.js';
import submissionRoutes from './routes/submission.routes.js';
import traineeRoutes from './routes/trainee.routes.js';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/health', healthRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/manager', managerRoutes);
app.use('/api/owner', ownerRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/trainees', traineeRoutes);
app.use('/api/users', userRoutes);

export default app;
