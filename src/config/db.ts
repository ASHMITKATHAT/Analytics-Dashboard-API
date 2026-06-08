import mongoose from 'mongoose';

export const connectDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/fa33_db';
  await mongoose.connect(uri);
};

export default connectDatabase;