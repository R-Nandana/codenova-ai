import { SkillLevel } from './skills';

export type ProblemDifficulty = 'Easy' | 'Medium' | 'Hard';

export type ProblemCategory =
  | 'Fundamentals'
  | 'Data Structures'
  | 'Algorithms'
  | 'Databases & SQL';

export interface TestCaseItem {
  id: string;
  inputDisplay: string;
  expectedOutputDisplay: string;
  testFunctionCode: string; // Runnable JavaScript validator script
}

export interface ConceptTutorial {
  title: string;
  subtitle: string;
  whyThisMatters: string;
  plainEnglishExplanation: string;
  visualDiagramSnippet?: string;
  stepByStepGuide: {
    stepNumber: number;
    title: string;
    description: string;
    codeExample?: string;
  }[];
  commonBeginnerPitfalls: string[];
}

export interface EditorialSolution {
  bruteForceApproach: {
    name: string;
    description: string;
    timeComplexity: string;
    spaceComplexity: string;
  };
  optimalApproach: {
    name: string;
    description: string;
    timeComplexity: string;
    spaceComplexity: string;
    code: string;
  };
  keyTakeaways: string[];
}

export interface PracticeProblem {
  id: string;
  slug: string;
  title: string;
  difficulty: ProblemDifficulty;
  category: ProblemCategory;
  skillId: string;
  conceptId: string;
  conceptName: string;
  acceptanceRate: number; // e.g. 84.5%
  summary: string;
  descriptionMarkdown: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  constraints: string[];
  starterCode: {
    javascript: string;
    python: string;
  };
  conceptTutorial: ConceptTutorial;
  editorial: EditorialSolution;
  sampleTestCases: TestCaseItem[];
  hiddenTestCases: TestCaseItem[];
  hints: string[];
}

export interface ProblemSubmissionResult {
  passed: boolean;
  totalTests: number;
  passedTests: number;
  runtimeMs: number;
  results: {
    testCaseId: string;
    name: string;
    passed: boolean;
    input: string;
    expected: string;
    actual?: string;
    errorMessage?: string;
  }[];
  stdoutLogs: string[];
}
