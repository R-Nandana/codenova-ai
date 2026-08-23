import { SkillLevel } from './skills';

export type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Portfolio';

export type TaskStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'BLOCKED' | 'COMPLETED' | 'NEEDS_REVIEW';

export interface ProjectPrerequisite {
  skillId: string;
  skillName: string;
  requiredLevel: SkillLevel;
  conceptName: string;
  isHardRequirement: boolean;
}

export interface WorkspaceFile {
  name: string;
  path: string;
  language: 'javascript' | 'typescript' | 'python' | 'json' | 'sql' | 'markdown';
  content: string;
  readOnly?: boolean;
}

export interface TestCase {
  id: string;
  name: string;
  description: string;
  input?: string;
  expectedOutput?: string;
  testFunction: string; // JavaScript / Python runnable test script
  passed?: boolean;
  actualOutput?: string;
  errorMessage?: string;
}

export interface ProjectTask {
  id: string;
  milestoneId: string;
  title: string;
  description: string;
  learningObjective: string;
  requiredConcepts: string[];
  estimatedMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  validationCriteria: string[];
  status: TaskStatus;
  hints: string[];
  testCases: TestCase[];
  solutionCode?: Record<string, string>;
  filesModified?: string[];
}

export interface Milestone {
  id: string;
  order: number;
  title: string;
  description: string;
  learningOutcome: string;
  tasks: ProjectTask[];
  isCompleted: boolean;
  understandingCheckRequired: boolean;
  understandingCheckCompleted: boolean;
}

export interface RecommendationExplanation {
  overallScore: number; // 0 - 100
  prerequisiteMatchScore: number; // 30%
  skillGapRelevanceScore: number; // 25%
  careerRelevanceScore: number; // 20%
  difficultyFitScore: number; // 15%
  technologyRelevanceScore: number; // 10%
  satisfiedPrerequisites: string[];
  missingPrerequisites: string[];
  targetSkillsToDevelop: string[];
  whyRecommended: string[];
  cautionNotice?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  difficulty: ProjectDifficulty;
  category: string;
  estimatedDuration: string;
  prerequisites: ProjectPrerequisite[];
  concepts: string[];
  technologies: string[];
  careerRelevance: string;
  learningObjectives: string[];
  skillsDeveloped: string[];
  milestones: Milestone[];
  initialFiles: WorkspaceFile[];
  validationCriteria: string[];
  recommendationExplanation?: RecommendationExplanation;
  qualityMetrics?: {
    functionality: number; // 0 - 100
    testing: number; // 0 - 100
    codeQuality: number; // 0 - 100
    documentation: number; // 0 - 100
  };
  understandingRating?: 'Beginner' | 'Developing' | 'Strong' | 'Exemplary';
}
