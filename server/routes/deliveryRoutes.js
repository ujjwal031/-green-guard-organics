import express from 'express';
import {
  splitForDelivery,
  createDeliveryTrip,
  getDeliveryTrips,
  startDeliveryTrip,
  getDistributionQueue,
} from '../controllers/deliveryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/distribution', protect, authorize('admin'), getDistributionQueue);
router.post('/split', protect, authorize('admin'), splitForDelivery);
router.post('/', protect, authorize('admin'), createDeliveryTrip);
router.get('/', protect, authorize('admin'), getDeliveryTrips);
router.put('/:id/start', protect, authorize('admin', 'driver'), startDeliveryTrip);

export default router;
