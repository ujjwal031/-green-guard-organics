import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB, { disconnectDB } from '../config/db.js';
import { runSeedAll } from './seedAll.js';

dotenv.config();

if (!process.env.USE_LOCAL_DB) {
  process.env.USE_LOCAL_DB = 'true';
}

const run = async () => {
  await connectDB();
  await runSeedAll();
  await disconnectDB();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
