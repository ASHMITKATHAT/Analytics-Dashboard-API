import Metric, { IMetric } from '../models/Metric';

export const getSummaryTotalsService = async (): Promise<IMetric[]> => {
  const list = await Metric.find().sort({ recordedAt: -1 }).limit(100).lean();
  return list;
};

export const addMetricEntryService = async (
  name: string,
  val: number,
  cat?: string,
): Promise<IMetric> => {
  const record = await Metric.create({
    metricName: name,
    value: val,
    category: cat || 'General',
  });
  return record;
};

export const deleteMetricService = async (id: string): Promise<IMetric | null> => {
  const deleted = await Metric.findByIdAndDelete(id);
  return deleted;
};
