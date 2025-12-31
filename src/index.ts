import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import { connectDatabase } from './config/db';
import { errorHandler } from './middlewares/errorHandler';
import { requestLogger } from './middlewares/requestLogger';
import { generalLimiter } from './config/rateLimiter';
import { logger } from './config/logger';

import userRoutes from './routes/userRoutes';
import metricRoutes from './routes/metricRoutes';
import analyticsRoutes from './routes/analyticsRoutes';

const app = express();

app.use(helmet({ contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(requestLogger);
app.use(generalLimiter);

app.get('/api/health', (_req, res) => {
  const { isDatabaseConnected } = require('./config/db');
  const dbStatus = isDatabaseConnected() ? 'connected' : 'disconnected';
  res.json({
    success: true,
    status: 'UP',
    database: dbStatus,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.use('/api/users', userRoutes);
app.use('/api/metrics', metricRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
    });
  })
  .catch((err) => {
    logger.error('Failed to connect to database:', err);
    process.exit(1);
  });

export default app;
