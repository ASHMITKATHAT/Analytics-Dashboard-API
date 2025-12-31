import Metric from '../models/Metric';

export interface DashboardSummary {
  totalMetrics: number;
  categoryBreakdown: { _id: string; count: number; avgValue: number }[];
  recentTrend: { _id: string; avgValue: number; count: number }[];
  overallAvg: number;
  maxValue: number;
  minValue: number;
}

export const getDashboardSummary = async (): Promise<DashboardSummary> => {
  const totalMetrics = await Metric.countDocuments();

  const categoryBreakdown = await Metric.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        avgValue: { $avg: '$value' },
      },
    },
    { $sort: { count: -1 } },
  ]);

  const recentTrend = await Metric.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$recordedAt' } },
        avgValue: { $avg: '$value' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: -1 } },
    { $limit: 30 },
  ]);

  const stats = await Metric.aggregate([
    {
      $group: {
        _id: null,
        overallAvg: { $avg: '$value' },
        maxValue: { $max: '$value' },
        minValue: { $min: '$value' },
      },
    },
  ]);

  const defaults = { overallAvg: 0, maxValue: 0, minValue: 0 };

  return {
    totalMetrics,
    categoryBreakdown,
    recentTrend,
    ...(stats.length > 0 ? stats[0] : defaults),
  };
};

export const getMetricsByCategory = async (category: string) => {
  return Metric.find({ category })
    .sort({ recordedAt: -1 })
    .limit(50);
};

export const getMetricStats = async (metricName: string) => {
  const stats = await Metric.aggregate([
    { $match: { metricName } },
    {
      $group: {
        _id: '$metricName',
        count: { $sum: 1 },
        avg: { $avg: '$value' },
        max: { $max: '$value' },
        min: { $min: '$value' },
        sum: { $sum: '$value' },
      },
    },
  ]);

  return stats.length > 0 ? stats[0] : null;
};

export const getMetricsOverTime = async (days: number) => {
  const since = new Date();
  since.setDate(since.getDate() - days);

  return Metric.aggregate([
    { $match: { recordedAt: { $gte: since } } },
    {
      $group: {
        _id: {
          date: { $dateToString: { format: '%Y-%m-%d', date: '$recordedAt' } },
          category: '$category',
        },
        avgValue: { $avg: '$value' },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.date': 1 } },
  ]);
};
