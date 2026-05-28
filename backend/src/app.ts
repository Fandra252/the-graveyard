import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes';
import projectRoutes from './routes/projectRoutes';
import insightRoutes from './routes/insightRoutes';
import commentRoutes from './routes/commentRoutes';

dotenv.config();

const app: Application = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/insights', insightRoutes);
app.use('/api/comments', commentRoutes);

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Welcome to The Failure Log API' });
});

// Error handling middleware (to be implemented)
// app.use(notFound);
// app.use(errorHandler);

export default app;
