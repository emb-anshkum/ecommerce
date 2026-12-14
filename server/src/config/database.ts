import mongoose from 'mongoose';

export const connectDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    console.log('✓ MongoDB connected successfully');
  } catch (error: any) {
    console.warn(`⚠ MongoDB not reachable at ${process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce'}`);
    console.warn('⚠ Running with in-memory mock products. Set MONGODB_URI in server/.env to use a database.');
  }
};
