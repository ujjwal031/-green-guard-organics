import express from 'express';
import {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaint,
} from '../controllers/complaintController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('customer'), createComplaint);
router.get('/my', protect, authorize('customer'), getMyComplaints);
router.get('/', protect, authorize('admin'), getAllComplaints);
router.put('/:id', protect, authorize('admin'), updateComplaint);

export default router;
