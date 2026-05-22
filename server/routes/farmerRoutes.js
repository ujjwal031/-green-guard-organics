import express from 'express';
import {
  getAssignedBulkOrders,
  updateAvailability,
  getAvailability,
  markPrepared,
  markLoaded,
  getAllFarmers,
  updateFarmer,
  setFarmerQuota,
  getFarmerQuotas,
} from '../controllers/farmerController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/assigned-bulk-orders', protect, authorize('farmer'), getAssignedBulkOrders);
router.get('/availability', protect, authorize('farmer'), getAvailability);
router.post('/availability', protect, authorize('farmer'), updateAvailability);
router.put('/bulk-orders/:id/prepared', protect, authorize('farmer'), markPrepared);
router.put('/bulk-orders/:id/loaded', protect, authorize('farmer'), markLoaded);

router.get('/', protect, authorize('admin'), getAllFarmers);
router.put('/:id', protect, authorize('admin'), updateFarmer);
router.post('/quota', protect, authorize('admin'), setFarmerQuota);
router.get('/quota/all', protect, authorize('admin'), getFarmerQuotas);

export default router;
