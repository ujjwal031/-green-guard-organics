import express from 'express';
import {
  getPickups,
  getDeliveries,
  completePickup,
  markDelivered,
  markFailedDelivery,
  getAllDrivers,
  updateDriver,
} from '../controllers/driverController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/pickups', protect, authorize('driver'), getPickups);
router.get('/deliveries', protect, authorize('driver'), getDeliveries);
router.put('/pickups/:id/complete', protect, authorize('driver'), completePickup);
router.put('/deliveries/:id/delivered', protect, authorize('driver'), markDelivered);
router.put('/deliveries/:id/failed', protect, authorize('driver'), markFailedDelivery);

router.get('/', protect, authorize('admin'), getAllDrivers);
router.put('/:id', protect, authorize('admin'), updateDriver);

export default router;
