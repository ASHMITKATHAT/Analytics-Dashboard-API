import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import {
  getSummaryTotalsService,
  addMetricEntryService,
  deleteMetricService,
} from '../services/metricService';

export const getSummaryTotals = asyncHandler(async (req: Request, res: Response) => {
  const data = await getSummaryTotalsService();
  return ApiResponse.success(res, data, 'Summary totals retrieved');
});

export const addMetricEntry = asyncHandler(async (req: Request, res: Response) => {
  const { name, val, cat } = req.body;
  const record = await addMetricEntryService(name, val, cat);
  return ApiResponse.created(res, record, 'Metric entry created');
});

export const deleteMetric = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await deleteMetricService(id);
  if (!deleted) {
    return ApiResponse.success(res, null, 'Metric not found');
  }
  return ApiResponse.success(res, null, 'Metric deleted successfully');
});
