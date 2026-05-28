import express from 'express';
import { addComment, getCommentsByProject } from '../controllers/commentController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/:projectId').get(getCommentsByProject).post(protect, addComment);

export default router;
