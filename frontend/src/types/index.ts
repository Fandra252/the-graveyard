export interface AIAnalysis {
  architectureImprovements?: string[];
  betterPlanning?: string[];
  technicalSolutions?: string[];
  learningRecommendations?: string[];
}

export interface ProjectCreator {
  _id: string;
  name: string;
  email?: string;
}

export interface ParentProject {
  _id: string;
  title: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  failureReason: string;
  lessonLearned: string;
  techStack: string[];
  status: 'failed' | 'pivoted' | 'revived';
  insightsCount: number;
  anonymous: boolean;
  githubUrl?: string;
  demoUrl?: string;
  aiAnalysis?: AIAnalysis;
  createdBy: ProjectCreator;
  parentProjectId?: ParentProject | string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  projectId: string;
  userId: ProjectCreator;
  content: string;
  createdAt: string;
  updatedAt: string;
}
