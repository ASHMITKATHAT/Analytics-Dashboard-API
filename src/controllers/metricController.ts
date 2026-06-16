import { Request, Response } from 'express';
import { getSummaryTotalsService, addMetricEntryService } from '../services/metricService';

export const getSummaryTotals = async (req: Request, res: Response) => {
  try {
    const data = await getSummaryTotalsService();
    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const addMetricEntry = async (req: Request, res: Response) => {
  try {
    const { name, val, cat } = req.body;
    const record = await addMetricEntryService(name, val, cat);
    res.status(201).json({ success: true, data: record });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
