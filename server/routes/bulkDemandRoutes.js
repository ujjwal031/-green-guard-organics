import express from 'express';
import {
  generateBulkDemands,
  getBulkDemands,
  assignFarmersToDemand,
  updateBulkDemandStatus,
} from '../controllers/bulkDemandController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/generate', protect, authorize('admin'), generateBulkDemands);
router.get('/', protect, authorize('admin', 'farmer'), getBulkDemands);
router.post('/:id/assign-farmers', protect, authorize('admin'), assignFarmersToDemand);
router.put('/:id/status', protect, authorize('admin', 'farmer'), updateBulkDemandStatus);

export default router;
