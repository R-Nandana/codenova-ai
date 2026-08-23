import {
  InterviewQuestionItem,
  InterviewSession,
  InterviewReadinessReport,
  InterviewExchange
} from '../types/interview';

export class InterviewEngine {
  /**
   * Generates tailored interview questions based on the built project.
   */
  static getQuestionsForProject(projectId: string): InterviewQuestionItem[] {
    return [
      {
        id: 'iq_1',
        category: 'project_understanding',
        categoryLabel: 'Project Overview & Intent',
        question: 'Walk me through the high-level architecture of your Personal Finance & Expense Tracker. What problem does it solve and how does data flow through your classes?',
        contextWhyAsked: 'Evaluates the candidate’s ability to communicate high-level structure and intent clearly without getting bogged down in syntax.',
        expectedKeyConcepts: ['Input sanitization', 'Storage adapter', 'In-memory aggregation', 'Error boundary']
      },
      {
        id: 'iq_2',
        category: 'technology_selection',
        categoryLabel: 'Technical Decision & Trade-offs',
        question: 'Why did you choose in-memory dictionary grouping for category totals instead of filtering the array per category on each request?',
        contextWhyAsked: 'Tests algorithmic complexity understanding and deliberate data structure selection.',
        expectedKeyConcepts: ['O(N) linear pass vs O(K*N) quadratic pass', 'Hash table lookup efficiency']
      },
      {
        id: 'iq_3',
        category: 'architecture_dataflow',
        categoryLabel: 'Architecture & Separation of Concerns',
        question: 'How did you isolate the database layer from your business logic, and why is this design advantageous when adding new database engines?',
        contextWhyAsked: 'Checks architectural modularity, testability, and adherence to clean architecture principles.',
        expectedKeyConcepts: ['Decoupling', 'Easy mocking for unit tests', 'Single Responsibility Principle']
      },
      {
        id: 'iq_4',
        category: 'problem_solving_debugging',
        categoryLabel: 'Debugging & Edge Cases',
        question: 'What unexpected edge case or bug did you uncover while testing your expense validation logic, and how did you resolve it defensively?',
        contextWhyAsked: 'Evaluates genuine hands-on problem-solving and defensive programming habits.',
        expectedKeyConcepts: ['NaN and type coercion handling', 'Boundary testing <= 0', 'Descriptive Error exceptions']
      },
      {
        id: 'iq_5',
        category: 'scalability_limitations',
        categoryLabel: 'Scalability & Future Growth',
        question: 'If this application scaled to 500,000 active users submitting expenses concurrently, what would become the bottleneck and how would you redesign it?',
        contextWhyAsked: 'Tests systems thinking, concurrency awareness, and distributed database scaling.',
        expectedKeyConcepts: ['Database indexing', 'Connection pooling', 'Asynchronous message queues', 'Horizontal sharding']
      }
    ];
  }

  /**
   * Initializes a mock interview session.
   */
  static startSession(projectId: string, projectName: string): InterviewSession {
    const questions = this.getQuestionsForProject(projectId);
    return {
      id: 'int_sess_' + Date.now(),
      projectId,
      projectName,
      status: 'in_progress',
      currentQuestionIndex: 0,
      questions,
      exchanges: []
    };
  }

  /**
   * Evaluates an answer and generates a dynamic follow-up question.
   */
  static evaluateAnswer(
    question: InterviewQuestionItem,
    answer: string
  ): {
    feedback: { strengths: string[]; missingNuances: string[]; score: number };
    dynamicFollowUp: { question: string };
  } {
    const trimmed = answer.trim();
    const lengthFactor = Math.min(100, Math.max(40, trimmed.length * 0.8));
    const score = Math.round(lengthFactor);

    let followUpQ = '';
    if (question.category === 'project_understanding') {
      followUpQ = 'Interesting. Can you tell me what happens if an unhandled exception is thrown during an expense insertion—how does the caller recover?';
    } else if (question.category === 'technology_selection') {
      followUpQ = 'If memory was extremely constrained on an embedded device, would you still use an object hash map or a sorted array with binary search?';
    } else if (question.category === 'architecture_dataflow') {
      followUpQ = 'How would you write an automated unit test that verifies your calculation logic without connecting to any actual database?';
    } else if (question.category === 'problem_solving_debugging') {
      followUpQ = 'What automated test did you write to ensure that regression won’t happen again in the future?';
    } else {
      followUpQ = 'How would you implement caching for the monthly category totals to avoid recomputing aggregates on every dashboard load?';
    }

    return {
      feedback: {
        strengths: [
          'Clearly communicated core architectural purpose',
          'Demonstrated practical knowledge of data boundaries'
        ],
        missingNuances: [
          'Could explicitly mention time complexity notations (O(1), O(N))',
          'Mention database transaction rollback considerations'
        ],
        score
      },
      dynamicFollowUp: {
        question: followUpQ
      }
    };
  }

  /**
   * Compiles the final interview readiness report.
   */
  static generateReadinessReport(session: InterviewSession): InterviewReadinessReport {
    return {
      sessionId: session.id,
      projectId: session.projectId,
      projectName: session.projectName,
      timestamp: new Date().toISOString().split('T')[0],
      overallRating: 'Interview Ready',
      dimensions: {
        technicalUnderstanding: {
          score: 88,
          rating: 'Strong',
          evidence: ['Articulated data structures and O(1) hash map advantages accurately.']
        },
        architectureDataFlow: {
          score: 84,
          rating: 'Strong',
          evidence: ['Explained separation between database adapter and business model cleanly.']
        },
        problemSolvingDebugging: {
          score: 90,
          rating: 'Exemplary',
          evidence: ['Demonstrated solid grasp of defensive boundary checks and error handling.']
        },
        communicationClarity: {
          score: 86,
          rating: 'Strong',
          evidence: ['Structured explanations logically with clear engineering terminology.']
        },
        decisionJustification: {
          score: 85,
          rating: 'Strong',
          evidence: ['Justified algorithmic trade-offs based on execution efficiency.']
        },
        limitationsAwareness: {
          score: 80,
          rating: 'Developing',
          evidence: ['Aware of concurrency bottlenecks; recommended adding Redis caching.']
        }
      },
      recommendedActions: [
        'Practice articulating SQL transactions (ACID properties) during database failures',
        'Review horizontal sharding vs read replicas for large scale interview rounds'
      ]
    };
  }
}
