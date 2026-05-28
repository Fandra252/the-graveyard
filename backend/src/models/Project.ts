import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  images: string[];
  failureReason: string;
  lessonLearned: string;
  status: 'failed' | 'pivoted' | 'revived' | 'archived';
  anonymous: boolean;
  parentProjectId?: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  insightsCount: number;
  tags: string[];
  createdAt: Date;
  aiAnalysis?: {
    architectureImprovements: string[];
    betterPlanning: string[];
    technicalSolutions: string[];
    learningRecommendations: string[];
  };
}

const ProjectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    techStack: { type: [String], default: [] },
    githubUrl: { type: String, default: '' },
    demoUrl: { type: String, default: '' },
    images: { type: [String], default: [] },
    failureReason: {
      type: String,
      required: true,
      enum: [
        'Messy codebase',
        'Burnout',
        'Scope too large',
        'Bad architecture',
        'No users',
        'Poor planning',
        'Technical limitations',
        'Team issues',
        'Time management',
        'Lost interest',
        'Other',
      ],
    },
    lessonLearned: { type: String, required: true },
    status: {
      type: String,
      enum: ['failed', 'pivoted', 'revived', 'archived'],
      default: 'failed',
    },
    anonymous: { type: Boolean, default: false },
    parentProjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    insightsCount: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    aiAnalysis: {
      architectureImprovements: [String],
      betterPlanning: [String],
      technicalSolutions: [String],
      learningRecommendations: [String],
    },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', ProjectSchema);
