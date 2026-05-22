import express from 'express';
import {
  getDashboardStats,
  getDemandReport,
  getFarmerSupplyReport,
  getDeliveryPerformance,
  getAreaWiseOrders,
  getComplaintSummary,
} from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/dashboard', protect, authorize('admin'), getDashboardStats);
router.get('/demand', protect, authorize('admin'), getDemandReport);
router.get('/farmer-supply', protect, authorize('admin'), getFarmerSupplyReport);
router.get('/delivery-performance', protect, authorize('admin'), getDeliveryPerformance);
router.get('/area-orders', protect, authorize('admin'), getAreaWiseOrders);
router.get('/complaints', protect, authorize('admin'), getComplaintSummary);

export default router;
