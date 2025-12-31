import { Router } from 'express';
import authenticate from '../middlewares/auth';
import {
  getDashboardSummary,
  getMetricsByCategory,
  getMetricStats,
  getMetricsOverTime,
  listMetrics,
} from '../controllers/analyticsController';

const router = Router();

router.get('/dashboard', authenticate(['Admin', 'User']), getDashboardSummary);
router.get('/metrics', authenticate(['Admin', 'User']), listMetrics);
router.get('/metrics/category/:category', authenticate(['Admin', 'User']), getMetricsByCategory);
router.get('/metrics/stats/:metricName', authenticate(['Admin', 'User']), getMetricStats);
router.get('/metrics/trend', authenticate(['Admin', 'User']), getMetricsOverTime);

export default router;
