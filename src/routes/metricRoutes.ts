import { Router } from 'express';
import { getSummaryTotals, addMetricEntry, deleteMetric } from '../controllers/metricController';
import validate from '../middlewares/validation';
import { metricEntrySchema } from '../validators/metricValidator';
import authenticate from '../middlewares/auth';

const router = Router();

router.get('/totals', authenticate(['Admin', 'User']), getSummaryTotals);
router.post('/record', authenticate(['Admin']), validate(metricEntrySchema), addMetricEntry);
router.delete('/:id', authenticate(['Admin']), deleteMetric);

export default router;
