import Metric, { IMetric } from '../models/Metric';

export const getSummaryTotalsService = async (): Promise<IMetric[]> => {
  try {
    const list = await Metric.find().sort({ recordedAt: -1 }).limit(100);
    return list;
  } catch (error: any) {
    throw new Error('Failed to fetch metrics: ' + error.message);
  }
};

export const addMetricEntryService = async (name: string, val: number, cat?: string): Promise<IMetric> => {
  if (!name || val === undefined) {
    throw new Error('Missing required fields: name and value');
  }
  try {
    const record = new Metric({ metricName: name, value: val, category: cat || 'General' });
    await record.save();
    return record;
  } catch (error: any) {
    throw new Error('Failed to add metric: ' + error.message);
  }
};
