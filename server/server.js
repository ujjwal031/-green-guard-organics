import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import { runSeedAll } from './seed/seedAll.js';
import { ensureSeedUsers } from './seed/ensureUsers.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import bulkDemandRoutes from './routes/bulkDemandRoutes.js';
import farmerRoutes from './routes/farmerRoutes.js';
import driverRoutes from './routes/driverRoutes.js';
import pickupRoutes from './routes/pickupRoutes.js';
import deliveryRoutes from './routes/deliveryRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

dotenv.config();

const startServer = async () => {
  await connectDB();

  if (process.env.AUTO_SEED !== 'false') {
    await runSeedAll();
    await ensureSeedUsers();
  }

  const app = express();

  const allowedOrigins = [
    process.env.CLIENT_URL,
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
  ].filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
          return callback(null, true);
        }
        if (/^https:\/\/.*\.onrender\.com$/.test(origin)) {
          return callback(null, true);
        }
        callback(null, true);
      },
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({
      message: 'Green Cart Organics API',
      mode: process.env.USE_LOCAL_DB === 'true' ? 'local-memory' : 'mongodb',
    });
  });

  app.get('/api/health', (req, res) => {
    res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/bulk-demands', bulkDemandRoutes);
  app.use('/api/farmer', farmerRoutes);
  app.use('/api/driver', driverRoutes);
  app.use('/api/pickups', pickupRoutes);
  app.use('/api/deliveries', deliveryRoutes);
  app.use('/api/complaints', complaintRoutes);
  app.use('/api/reports', reportRoutes);

  app.use(notFound);
  app.use(errorHandler);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    if (process.env.USE_LOCAL_DB === 'true') {
      console.log('Using local JSON seed + in-memory database');
    }
  });
};

startServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
