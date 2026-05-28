import { Request, Response } from 'express';
import Comment from '../models/Comment';

// @desc    Add comment to project
// @route   POST /api/comments/:projectId
// @access  Private
export const addComment = async (req: any, res: Response) => {
  const { content } = req.body;
  const { projectId } = req.params;

  const comment = new Comment({
    userId: req.user._id,
    projectId,
    content,
  });

  const createdComment = await comment.save();
  res.status(201).json(createdComment);
};

// @desc    Get all comments for a project
// @route   GET /api/comments/:projectId
// @access  Public
export const getCommentsByProject = async (req: Request, res: Response) => {
  const comments = await Comment.find({ projectId: req.params.projectId })
    .populate('userId', 'name avatar')
    .sort({ createdAt: -1 });

  res.json(comments);
};
