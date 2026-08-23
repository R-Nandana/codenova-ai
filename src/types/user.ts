import { SkillLevel } from './skills';

export type CareerGoalType =
  | 'Backend Engineer'
  | 'Full-Stack Developer'
  | 'Frontend Engineer'
  | 'AI / Data Engineer'
  | 'Systems & DevOps Engineer';

export type ExperienceLevelType =
  | 'Beginner (Learning syntax & basics)'
  | 'Intermediate (Built small scripts / apps)'
  | 'Placement & Internship Ready (Preparing for interviews)';

export type PreferredLanguageType =
  | 'Python'
  | 'JavaScript / TypeScript'
  | 'Java'
  | 'C++';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  collegeName: string;
  collegeDegree: string;
  graduationYear: number;
  careerGoal: CareerGoalType;
  experienceLevel: ExperienceLevelType;
  preferredLanguage: PreferredLanguageType;
  isAuthenticated: boolean;
  onboardingCompleted: boolean;
  initialAssessmentCompleted: boolean;
  totalProjectsCompleted: number;
  verifiedConceptsCount: number;
  knowledgeGapsResolvedCount: number;
  historyCapabilityGain: {
    period: string;
    skills: Record<string, SkillLevel>;
  }[];
}
