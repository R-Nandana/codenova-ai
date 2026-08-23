import { SkillLevel } from './skills';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  careerGoal: 'Full-Stack Developer' | 'Backend Engineer' | 'Frontend Engineer' | 'AI / Data Engineer';
  collegeDegree: string;
  graduationYear: number;
  initialAssessmentCompleted: boolean;
  totalProjectsCompleted: number;
  verifiedConceptsCount: number;
  knowledgeGapsResolvedCount: number;
  historyCapabilityGain: {
    period: string;
    skills: Record<string, SkillLevel>;
  }[];
}
