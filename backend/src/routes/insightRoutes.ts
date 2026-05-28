import express from 'express';
import { addInsight, getMyInsights } from '../controllers/insightController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/:projectId', protect, addInsight);
router.get('/my', protect, getMyInsights);

export default router;
