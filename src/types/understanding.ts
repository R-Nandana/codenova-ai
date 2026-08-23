export type UnderstandingQuestionCategory =
  | 'explanation'
  | 'reasoning'
  | 'edge_cases'
  | 'architecture'
  | 'failure_handling'
  | 'scalability'
  | 'complexity';

export interface UnderstandingQuestion {
  id: string;
  category: UnderstandingQuestionCategory;
  prompt: string;
  codeContextSnippet?: string;
  conceptTarget: string;
  options: {
    id: string;
    text: string;
    isConceptuallyCorrect: boolean;
    explanationFeedback: string;
  }[];
  selectedOptionId?: string;
  isEvaluated?: boolean;
}

export interface ModificationChallenge {
  id: string;
  title: string;
  instruction: string;
  reasoningPrompt: string;
  targetFile: string;
  initialCode: string;
  testCases: {
    id: string;
    description: string;
    testScript: string;
    passed?: boolean;
  }[];
  isPassed?: boolean;
}

export interface ReimplementationChallenge {
  id: string;
  title: string;
  prompt: string;
  conceptTarget: string;
  starterCode: string;
  solutionHint: string;
  verificationScript: string;
  isPassed?: boolean;
}

export interface UnderstandingScoreRubric {
  conceptUnderstanding: number; // 25%
  logicAndDataFlow: number;     // 25%
  modificationAbility: number;  // 20%
  errorHandling: number;        // 10%
  testingReasoning: number;     // 10%
  architectureComplexity: number; // 10%
  overallScore: number;         // Weighted 0 - 100
  rating: 'Beginner' | 'Developing' | 'Strong' | 'Exemplary';
}

export interface UnderstandingEvidenceReport {
  id: string;
  projectId: string;
  milestoneId: string;
  timestamp: string;
  rubric: UnderstandingScoreRubric;
  verifiedEvidence: string[];
  growthAreas: string[];
  detectedKnowledgeGaps: string[];
}
