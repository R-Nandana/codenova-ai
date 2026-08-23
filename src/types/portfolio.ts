import { ProjectDifficulty } from './projects';
import { UnderstandingScoreRubric } from './understanding';

export interface VerifiedBadge {
  id: string;
  title: string;
  description: string;
  category: 'understanding' | 'reimplementation' | 'modification' | 'testing';
  verifiedAt: string;
  iconName: string;
}

export interface PortfolioProjectCard {
  id: string;
  projectId: string;
  title: string;
  tagline: string;
  difficulty: ProjectDifficulty;
  completedDate: string;
  technologies: string[];
  skillsDemonstrated: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  isPublic: boolean;
  qualityMetrics: {
    functionality: number;
    testing: number;
    codeQuality: number;
    documentation: number;
  };
  understandingRating: 'Developing' | 'Strong' | 'Exemplary';
  understandingRubric: UnderstandingScoreRubric;
  verifiedBadges: VerifiedBadge[];
  keyTechnicalDecisions: string[];
  readmeMarkdown: string;
}

export interface PortfolioProfile {
  studentName: string;
  headline: string;
  bio: string;
  verifiedProjects: PortfolioProjectCard[];
  publicUrl: string;
  careerReadinessScore: number;
}
