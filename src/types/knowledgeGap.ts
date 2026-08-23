import { SkillLevel } from './skills';

export interface PracticeProblem {
  id: string;
  title: string;
  problemStatement: string;
  starterCode: string;
  solutionPattern: string;
  testScript: string;
  hints: string[];
}

export interface TargetedRemediation {
  id: string;
  conceptId: string;
  conceptName: string;
  skillId: string;
  summary: string;
  coreExplanation: string;
  keyTakeaways: string[];
  commonPitfalls: string[];
  practiceProblems: PracticeProblem[];
}

export interface KnowledgeGap {
  id: string;
  skillId: string;
  skillName: string;
  conceptName: string;
  detectedAt: string;
  source: 'test_failure' | 'explanation_miss' | 'modification_failure' | 'reimplementation_failure';
  evidenceDetails: string[];
  status: 'active' | 'in_remediation' | 'resolved';
  targetRemediation: TargetedRemediation;
  resolvedAt?: string;
  reassessedLevel?: SkillLevel;
}
