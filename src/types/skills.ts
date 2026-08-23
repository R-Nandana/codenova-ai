export type SkillLevel = 'Beginner' | 'Developing' | 'Strong' | 'Proficient';

export type SkillCategory = 'Languages' | 'Databases' | 'Architecture & APIs' | 'Testing & Quality' | 'Problem Solving';

export interface SkillEvidence {
  id: string;
  skillId: string;
  type: 'assessment' | 'task_test' | 'code_explanation' | 'modification_check' | 'reimplementation' | 'interview';
  summary: string;
  timestamp: string;
  projectId?: string;
  projectName?: string;
  levelDemonstrated: SkillLevel;
  confidenceScore: number; // 0 - 100
  positivePoints: string[];
  growthAreas: string[];
}

export interface ConceptItem {
  id: string;
  name: string;
  category: SkillCategory;
  description?: string;
  status: 'Unlearned' | 'In Progress' | 'Demonstrated' | 'Mastered';
  evidenceCount: number;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  confidence: number; // 0 - 100%
  lastAssessed: string;
  status: 'weakness' | 'developing' | 'strength';
  concepts: ConceptItem[];
  evidence: SkillEvidence[];
  recommendedPractice?: string;
}

export interface UserSkillProfile {
  skills: Record<string, Skill>;
  overallCapabilityLevel: string;
  lastUpdated: string;
  baselineSnapshot?: Record<string, SkillLevel>;
}
