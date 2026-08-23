import {
  UnderstandingQuestion,
  ModificationChallenge,
  ReimplementationChallenge,
  UnderstandingScoreRubric,
  UnderstandingEvidenceReport
} from '../types/understanding';

export class UnderstandingEngine {
  /**
   * Generates project-specific understanding assessment questions.
   */
  static getQuestionsForMilestone(projectId: string, milestoneId: string): UnderstandingQuestion[] {
    return [
      {
        id: 'uq_1_reasoning',
        category: 'reasoning',
        prompt: 'In your ExpenseTracker, why did you choose an in-memory dictionary / object for category breakdowns rather than filtering the full array on every call?',
        conceptTarget: 'Time Complexity & Hash Maps',
        options: [
          {
            id: 'opt_a',
            text: 'An object/hash map allows single-pass O(N) grouping, whereas calling filter() for every category would result in O(K * N) quadratic time complexity.',
            isConceptuallyCorrect: true,
            explanationFeedback: 'Accurate! Single-pass accumulation in a hash map minimizes CPU cycles over large datasets.'
          },
          {
            id: 'opt_b',
            text: 'Objects take less memory than numbers in all JavaScript engines.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Incorrect. The primary benefit is algorithmic efficiency (O(N) vs O(K*N)), not object memory footprint.'
          },
          {
            id: 'opt_c',
            text: 'Because arrays cannot hold strings in JavaScript.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Incorrect. Arrays can store any data type.'
          }
        ]
      },
      {
        id: 'uq_2_failure',
        category: 'failure_handling',
        prompt: 'What happens if a user submits an expense with amount = "twenty" or amount = NaN? How does your implementation defend against it?',
        conceptTarget: 'Defensive Input Sanitization',
        options: [
          {
            id: 'opt_2a',
            text: 'It casts via Number(), checks isNaN(), and throws a descriptive Error before any array mutation occurs.',
            isConceptuallyCorrect: true,
            explanationFeedback: 'Correct! Validating at the boundary prevents NaN contamination in calculations.'
          },
          {
            id: 'opt_2b',
            text: 'It silently converts "twenty" to 0 and stores it.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Incorrect. Silently ignoring errors corrupts financial audit history.'
          },
          {
            id: 'opt_2c',
            text: 'The operating system automatically fixes string amounts.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Incorrect. Application code must explicitly validate its inputs.'
          }
        ]
      },
      {
        id: 'uq_3_architecture',
        category: 'architecture',
        prompt: 'Why is the Database/Storage adapter decoupled into a separate class (database.js) from the business logic (expense_tracker.js)?',
        conceptTarget: 'Separation of Concerns',
        options: [
          {
            id: 'opt_3a',
            text: 'Separation of Concerns: It allows swapping the persistence layer (e.g. SQLite to PostgreSQL or Cloud DB) without altering core calculation logic or tests.',
            isConceptuallyCorrect: true,
            explanationFeedback: 'Excellent architecture reasoning! Decoupling enables modularity and easier unit testing.'
          },
          {
            id: 'opt_3b',
            text: 'Because JavaScript files cannot exceed 50 lines of code.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Incorrect. File size is not a technical limit; separation is an architectural pattern.'
          },
          {
            id: 'opt_3c',
            text: 'To make the application execute twice as fast.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Modular separation improves maintainability, not raw CPU execution speed.'
          }
        ]
      },
      {
        id: 'uq_4_complexity',
        category: 'complexity',
        prompt: 'If the expense history grows to 1,000,000 records, which operation in your current class would become the primary bottleneck and how would you optimize it?',
        conceptTarget: 'Scalability & Indexing',
        options: [
          {
            id: 'opt_4a',
            text: 'getTotalExpenses() and getExpensesByCategory() perform linear O(N) array scans; indexing by category and maintaining a running total would make lookups O(1).',
            isConceptuallyCorrect: true,
            explanationFeedback: 'Spot on! Maintaining running aggregates and category indexes removes linear table scans.'
          },
          {
            id: 'opt_4b',
            text: 'The constructor() would take 10 minutes to run.',
            isConceptuallyCorrect: false,
            explanationFeedback: 'Constructor only runs once on initialization and has O(1) complexity.'
          }
        ]
      }
    ];
  }

  /**
   * Retrieves the live modification challenge for this milestone.
   */
  static getModificationChallenge(projectId: string, milestoneId: string): ModificationChallenge {
    return {
      id: 'mod_challenge_1',
      title: 'Defensive Modification: Enforce Maximum Single-Expense Limit',
      instruction: 'Update your addExpense() method to reject any single expense exceeding $50,000.00 with the error: "Exceeds single transaction limit of 50000".',
      reasoningPrompt: 'Why are business caps better handled inside the domain model rather than only on the frontend form UI?',
      targetFile: '/src/expense_tracker.js',
      initialCode: `// Add verification check: if (numAmount > 50000) throw new Error("Exceeds single transaction limit of 50000");`,
      testCases: [
        {
          id: 'mtc_1',
          description: 'Allows expenses below $50,000.00',
          testScript: `const tracker = new ExpenseTracker();\nconst exp = tracker.addExpense('Laptop', 2500, 'Utilities');\nassert(exp.amount === 2500, 'Valid expense allowed');`
        },
        {
          id: 'mtc_2',
          description: 'Rejects expenses over $50,000.00 with descriptive error',
          testScript: `const tracker = new ExpenseTracker();\ntry {\n  tracker.addExpense('Supercar', 65000, 'Transport');\n  assert(false, 'Should throw for amount > 50000');\n} catch(err) {\n  assert(err.message.includes('50000'), 'Caught expected limit error');\n}`
        }
      ]
    };
  }

  /**
   * Retrieves the independent reimplementation challenge.
   */
  static getReimplementationChallenge(projectId: string, milestoneId: string): ReimplementationChallenge {
    return {
      id: 'reimp_challenge_1',
      title: 'Independent Reimplementation: Category Aggregator',
      prompt: 'Without referencing your existing code files, write a standalone function `aggregateCategories(expenseList)` that takes an array of `{ category: string, amount: number }` objects and returns a grouped object mapping each category to its total sum.',
      conceptTarget: 'Hash Map Aggregation & Independence',
      starterCode: `function aggregateCategories(expenseList) {
  // Build a dictionary mapping category -> sum
  const result = {};
  
  for (const item of expenseList) {
    if (item && item.category && typeof item.amount === 'number') {
      result[item.category] = (result[item.category] || 0) + item.amount;
    }
  }
  
  return result;
}`,
      solutionHint: 'Iterate through the array and use (result[item.category] || 0) + item.amount to accumulate.',
      verificationScript: `const list = [
  { category: 'Food', amount: 15 },
  { category: 'Food', amount: 25 },
  { category: 'Transport', amount: 30 }
];
const res = aggregateCategories(list);
assert(res['Food'] === 40 && res['Transport'] === 30, 'Reimplementation calculated exact category sums');`
    };
  }

  /**
   * Computes the transparent multi-dimensional understanding rubric score.
   */
  static computeRubric(
    questionAnswers: { isCorrect: boolean; category: string }[],
    modificationPassed: boolean,
    reimplementationPassed: boolean,
    testPassedRatio: number // 0 to 1
  ): UnderstandingScoreRubric {
    // 1. Concept Understanding (25%)
    const conceptQuestions = questionAnswers.filter(q => q.category === 'reasoning' || q.category === 'explanation');
    const conceptScore = conceptQuestions.length > 0
      ? (conceptQuestions.filter(q => q.isCorrect).length / conceptQuestions.length) * 100
      : 80;

    // 2. Logic / Data Flow (25%)
    const logicScore = reimplementationPassed ? 95 : 60;

    // 3. Modification Ability (20%)
    const modificationScore = modificationPassed ? 100 : 40;

    // 4. Error Handling (10%)
    const errorQuestions = questionAnswers.filter(q => q.category === 'failure_handling' || q.category === 'edge_cases');
    const errorScore = errorQuestions.length > 0
      ? (errorQuestions.filter(q => q.isCorrect).length / errorQuestions.length) * 100
      : 85;

    // 5. Testing Reasoning (10%)
    const testingScore = Math.round(testPassedRatio * 100);

    // 6. Architecture & Complexity (10%)
    const archQuestions = questionAnswers.filter(q => q.category === 'architecture' || q.category === 'complexity' || q.category === 'scalability');
    const archScore = archQuestions.length > 0
      ? (archQuestions.filter(q => q.isCorrect).length / archQuestions.length) * 100
      : 85;

    // Weighted Overall
    const overallScore = Math.round(
      conceptScore * 0.25 +
      logicScore * 0.25 +
      modificationScore * 0.20 +
      errorScore * 0.10 +
      testingScore * 0.10 +
      archScore * 0.10
    );

    let rating: 'Beginner' | 'Developing' | 'Strong' | 'Exemplary' = 'Developing';
    if (overallScore >= 90) rating = 'Exemplary';
    else if (overallScore >= 78) rating = 'Strong';
    else if (overallScore >= 60) rating = 'Developing';
    else rating = 'Beginner';

    return {
      conceptUnderstanding: Math.round(conceptScore),
      logicAndDataFlow: Math.round(logicScore),
      modificationAbility: Math.round(modificationScore),
      errorHandling: Math.round(errorScore),
      testingReasoning: Math.round(testingScore),
      architectureComplexity: Math.round(archScore),
      overallScore,
      rating
    };
  }

  /**
   * Generates a transparent evidence report with verified strengths and detected gaps.
   */
  static generateEvidenceReport(
    projectId: string,
    milestoneId: string,
    rubric: UnderstandingScoreRubric,
    hasSqlGap: boolean = false
  ): UnderstandingEvidenceReport {
    const verifiedEvidence: string[] = [];
    const growthAreas: string[] = [];
    const detectedKnowledgeGaps: string[] = [];

    if (rubric.conceptUnderstanding >= 80) {
      verifiedEvidence.push('Correctly articulated time-complexity benefits of hash-map lookups (O(1) vs O(K*N)).');
    }
    if (rubric.logicAndDataFlow >= 80) {
      verifiedEvidence.push('Successfully reimplemented core category aggregator independently without reference code.');
    }
    if (rubric.modificationAbility >= 80) {
      verifiedEvidence.push('Live modification passed: seamlessly introduced single-transaction budget limit enforcement.');
    }
    if (rubric.architectureComplexity >= 80) {
      verifiedEvidence.push('Demonstrated clear architectural grasp of Separation of Concerns between storage and business layers.');
    }

    if (rubric.errorHandling < 80) {
      growthAreas.push('Defensive sanitization on non-string inputs needs reinforcement.');
    }
    if (hasSqlGap || rubric.architectureComplexity < 80) {
      growthAreas.push('Relational JOIN mechanics require targeted reinforcement before multi-table integration.');
      detectedKnowledgeGaps.push('sql_joins');
    }

    return {
      id: 'rep_' + Date.now(),
      projectId,
      milestoneId,
      timestamp: new Date().toISOString().split('T')[0],
      rubric,
      verifiedEvidence,
      growthAreas,
      detectedKnowledgeGaps
    };
  }
}
