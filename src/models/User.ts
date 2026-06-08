import mongoose, { Schema, Document } from 'mongoose';

export interface IUser {
  username: string;
  email: string;
  pwd?: string;
  role: 'Admin' | 'User';
}

const UserSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  pwd: { type: String, required: true },
  role: { type: String, enum: ['Admin', 'User'], default: 'User' }
});

export default mongoose.model<IMetric>('User', UserSchema);
