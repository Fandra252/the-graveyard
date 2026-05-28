import { Request, Response } from 'express';
import Insight from '../models/Insight';
import Project from '../models/Project';

// @desc    Add insight to project
// @route   POST /api/insights/:projectId
// @access  Private
export const addInsight = async (req: any, res: Response) => {
  const { projectId } = req.params;

  const project = await Project.findById(projectId);
  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  const alreadyLearned = await Insight.findOne({
    userId: req.user._id,
    projectId,
  });

  if (alreadyLearned) {
    return res.status(400).json({ message: 'You already learned from this project' });
  }

  const insight = new Insight({
    userId: req.user._id,
    projectId,
  });

  await insight.save();

  // Increment insight count on project
  project.insightsCount += 1;
  await project.save();

  res.status(201).json({ message: 'Insight added' });
};

// @desc    Get user insights
// @route   GET /api/insights/my
// @access  Private
export const getMyInsights = async (req: any, res: Response) => {
  const insights = await Insight.find({ userId: req.user._id }).populate('projectId');
  res.json(insights);
};
