import { Request, Response } from 'express';
import Project from '../models/Project';
import { GoogleGenAI } from '@google/genai';

// @desc    Create a new project log
// @route   POST /api/projects
// @access  Private
export const createProject = async (req: any, res: Response) => {
  const {
    title,
    description,
    techStack,
    githubUrl,
    demoUrl,
    images,
    failureReason,
    lessonLearned,
    status,
    anonymous,
    parentProjectId,
    tags,
  } = req.body;

  const project = new Project({
    title,
    description,
    techStack,
    githubUrl,
    demoUrl,
    images,
    failureReason,
    lessonLearned,
    status,
    anonymous,
    parentProjectId,
    createdBy: req.user._id,
    tags,
  });

  const createdProject = await project.save();
  res.status(201).json(createdProject);
};

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
export const getProjects = async (req: Request, res: Response) => {
  const { techStack, failureReason, status, anonymous, search } = req.query;
  const query: any = {};

  if (techStack) query.techStack = { $in: (techStack as string).split(',') };
  if (failureReason) query.failureReason = failureReason;
  if (status) query.status = status;
  if (anonymous === 'false') query.anonymous = false;
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const projects = await Project.find(query)
    .populate('createdBy', 'name avatar')
    .sort({ createdAt: -1 });

  res.json(projects);
};

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Public
export const getProjectById = async (req: Request, res: Response) => {
  const project = await Project.findById(req.params.id)
    .populate('createdBy', 'name avatar bio socialLinks')
    .populate('parentProjectId', 'title status');

  if (project) {
    res.json(project);
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
};

// @desc    Update project
// @route   PATCH /api/projects/:id
// @access  Private
export const updateProject = async (req: any, res: Response) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    if (project.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this project' });
    }

    project.title = req.body.title || project.title;
    project.description = req.body.description || project.description;
    project.techStack = req.body.techStack || project.techStack;
    project.githubUrl = req.body.githubUrl || project.githubUrl;
    project.demoUrl = req.body.demoUrl || project.demoUrl;
    project.images = req.body.images || project.images;
    project.failureReason = req.body.failureReason || project.failureReason;
    project.lessonLearned = req.body.lessonLearned || project.lessonLearned;
    project.status = req.body.status || project.status;
    project.anonymous = req.body.anonymous ?? project.anonymous;
    project.parentProjectId = req.body.parentProjectId || project.parentProjectId;
    project.tags = req.body.tags || project.tags;

    const updatedProject = await project.save();
    res.json(updatedProject);
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
export const deleteProject = async (req: any, res: Response) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    if (project.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this project' });
    }

    await Project.deleteOne({ _id: project._id });
    res.json({ message: 'Project removed' });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
};

// @desc    Analyze a failed project
// @route   POST /api/projects/:id/analyze
// @access  Public
export const analyzeProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404).json({ message: 'Project not found' });
      return;
    }

    if (project.aiAnalysis && project.aiAnalysis.architectureImprovements && project.aiAnalysis.architectureImprovements.length > 0) {
      res.json(project.aiAnalysis);
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ message: 'Gemini API key not configured' });
      return;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `Analyze this failed project and provide actionable suggestions in the following categories: architecture improvements, better planning, technical solutions, and learning recommendations.
    
    Project Title: ${project.title}
    Description: ${project.description}
    Tech Stack: ${project.techStack.join(', ')}
    Failure Reason: ${project.failureReason}
    Lessons Learned: ${project.lessonLearned}
    
    Return the response as a JSON object with this exact structure:
    {
      "architectureImprovements": ["string array"],
      "betterPlanning": ["string array"],
      "technicalSolutions": ["string array"],
      "learningRecommendations": ["string array"]
    }`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) {
      res.status(500).json({ message: 'No content returned from AI' });
      return;
    }

    const analysis = JSON.parse(text);

    project.aiAnalysis = analysis;
    await project.save();

    res.json(analysis);
  } catch (error: any) {
    console.error('Error generating AI analysis:', error);
    res.status(500).json({ message: 'Failed to generate AI analysis' });
  }
};
