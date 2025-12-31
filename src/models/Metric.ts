import mongoose, { Schema, Document } from 'mongoose';

export interface IMetric extends Document {
  metricName: string;
  value: number;
  category: string;
  recordedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const MetricSchema = new Schema<IMetric>(
  {
    metricName: { type: String, required: true, trim: true },
    value: { type: Number, required: true, min: 0 },
    category: { type: String, default: 'General', trim: true },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

MetricSchema.index({ category: 1, recordedAt: -1 });
MetricSchema.index({ metricName: 1 });
MetricSchema.index({ recordedAt: -1 });

export default mongoose.model<IMetric>('Metric', MetricSchema);
