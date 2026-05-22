import mongoose from 'mongoose';

let memoryServer = null;

const connectDB = async () => {
  try {
    const useLocal = process.env.USE_LOCAL_DB === 'true';

    if (useLocal) {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create();
      const uri = memoryServer.getUri();
      await mongoose.connect(uri);
      console.log('Local in-memory database ready (no MongoDB install needed)');
      return;
    }

    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is required when USE_LOCAL_DB=false (set it in Render Environment)');
    }
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database error: ${error.message}`);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  await mongoose.connection.close();
  if (memoryServer) {
    await memoryServer.stop();
  }
};

export default connectDB;
