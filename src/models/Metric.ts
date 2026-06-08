import mongoose, { Schema, Document } from 'mongoose';

export interface IMetric {
  metricName: string;
  value: number;
  category: string;
  recordedAt: Date;
}

const MetricSchema = new Schema<IMetric>({
  metricName: { type: String, required: true },
  value: { type: Number, required: true },
  category: { type: String, default: 'General' },
  recordedAt: { type: Date, default: Date.now }
});

export default mongoose.model<IMetric>('Metric', MetricSchema);
