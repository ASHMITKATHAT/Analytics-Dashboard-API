import metricroutesRouter from './routes/metricRoutes';
import userroutesRouter from './routes/userRoutes';

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { connectDatabase } from './config/db';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

connectDatabase().catch(err => console.error(err));

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'UP' });
});

app.use('/api/metricroutes', metricroutesRouter);
app.use('/api/userroutes', userroutesRouter);


export default app;
