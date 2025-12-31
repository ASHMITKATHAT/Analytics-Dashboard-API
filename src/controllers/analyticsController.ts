import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import * as analyticsService from '../services/analyticsService';
import { parsePagination, getPaginationMeta } from '../utils/pagination';
import Metric from '../models/Metric';

export const getDashboardSummary = asyncHandler(async (req: Request, res: Response) => {
  const summary = await analyticsService.getDashboardSummary();
  return ApiResponse.success(res, summary, 'Dashboard summary retrieved');
});

export const getMetricsByCategory = asyncHandler(async (req: Request, res: Response) => {
  const { category } = req.params;
  const metrics = await analyticsService.getMetricsByCategory(category);
  return ApiResponse.success(res, metrics, `Metrics for category: ${category}`);
});

export const getMetricStats = asyncHandler(async (req: Request, res: Response) => {
  const { metricName } = req.params;
  const stats = await analyticsService.getMetricStats(metricName);
  if (!stats) {
    return ApiResponse.success(res, null, `No data found for metric: ${metricName}`);
  }
  return ApiResponse.success(res, stats, `Stats for metric: ${metricName}`);
});

export const getMetricsOverTime = asyncHandler(async (req: Request, res: Response) => {
  const days = parseInt(req.query.days as string, 10) || 30;
  const timeData = await analyticsService.getMetricsOverTime(days);
  return ApiResponse.success(res, timeData, `Metrics over last ${days} days`);
});

export const listMetrics = asyncHandler(async (req: Request, res: Response) => {
  const pagination = parsePagination(req.query as any);
  const [metrics, total] = await Promise.all([
    Metric.find().sort(pagination.sort).skip(pagination.skip).limit(pagination.limit),
    Metric.countDocuments(),
  ]);
  const meta = getPaginationMeta(total, pagination.page, pagination.limit);
  return ApiResponse.paginated(res, metrics, meta, 'Metrics retrieved');
});
