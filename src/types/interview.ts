export type InterviewCategory =
  | 'project_understanding'
  | 'technology_selection'
  | 'architecture_dataflow'
  | 'problem_solving_debugging'
  | 'scalability_limitations'
  | 'future_redesign';

export interface InterviewQuestionItem {
  id: string;
  category: InterviewCategory;
  categoryLabel: string;
  question: string;
  contextWhyAsked: string;
  expectedKeyConcepts: string[];
  followUpTriggerConcept?: string;
}

export interface InterviewExchange {
  id: string;
  question: InterviewQuestionItem;
  learnerAnswer: string;
  isEvaluating: boolean;
  evaluationFeedback?: {
    strengths: string[];
    missingNuances: string[];
    score: number; // 0 - 100
  };
  dynamicFollowUp?: {
    question: string;
    learnerResponse?: string;
    evaluation?: string;
  };
}

export interface InterviewReadinessReport {
  sessionId: string;
  projectId: string;
  projectName: string;
  timestamp: string;
  overallRating: 'Needs Practice' | 'Developing' | 'Interview Ready' | 'Exemplary';
  dimensions: {
    technicalUnderstanding: { score: number; rating: string; evidence: string[] };
    architectureDataFlow: { score: number; rating: string; evidence: string[] };
    problemSolvingDebugging: { score: number; rating: string; evidence: string[] };
    communicationClarity: { score: number; rating: string; evidence: string[] };
    decisionJustification: { score: number; rating: string; evidence: string[] };
    limitationsAwareness: { score: number; rating: string; evidence: string[] };
  };
  recommendedActions: string[];
}

export interface InterviewSession {
  id: string;
  projectId: string;
  projectName: string;
  status: 'not_started' | 'in_progress' | 'completed';
  currentQuestionIndex: number;
  questions: InterviewQuestionItem[];
  exchanges: InterviewExchange[];
  finalReport?: InterviewReadinessReport;
}
