import express from 'express';
import {
  createPickupTrip,
  getPickupTrips,
  updatePickupTrip,
  startPickupTrip,
} from '../controllers/pickupController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('admin'), createPickupTrip);
router.get('/', protect, authorize('admin'), getPickupTrips);
router.put('/:id', protect, authorize('admin'), updatePickupTrip);
router.put('/:id/start', protect, authorize('admin', 'driver'), startPickupTrip);

export default router;
