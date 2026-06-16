import { Router } from 'express';
import { getSummaryTotals, addMetricEntry } from '../controllers/metricController';
import validate from '../middlewares/validation';
import { metricSchema, metricEntrySchema } from '../validators/metricValidator';
import authenticate from '../middlewares/auth';

const router = Router();

router.get('/totals', authenticate(['Admin', 'User']), getSummaryTotals);
router.post('/record', authenticate(['Admin']), validate(metricEntrySchema), addMetricEntry);

export default router;
