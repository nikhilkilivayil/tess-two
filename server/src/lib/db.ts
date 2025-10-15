import mongoose from 'mongoose';

let memoryMode = false;

export function isMemoryMode() {
  return memoryMode;
}

export async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI || '';

  if (!mongoUri) {
    console.warn('MONGODB_URI not set. Starting in memory mode (no persistence).');
    memoryMode = true;
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Failed to connect to MongoDB. Falling back to memory mode.', err);
    memoryMode = true;
  }
}
