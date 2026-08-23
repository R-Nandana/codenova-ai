import { Project } from '../types/projects';

export const PROJECT_CATALOG: Project[] = [
  {
    id: 'proj_expense_tracker',
    title: 'Personal Finance & Expense Tracker',
    tagline: 'Build a robust data-backed expense manager with validation, categorization, calculation, and reporting.',
    description: 'A complete practical application to bridge Python data manipulation, structured database operations, error validation, and automated unit testing.',
    difficulty: 'Beginner',
    category: 'Backend & Data Application',
    estimatedDuration: '3–5 Days',
    prerequisites: [
      {
        skillId: 'python_lang',
        skillName: 'Python Fundamentals & Data Structures',
        requiredLevel: 'Strong',
        conceptName: 'Dictionaries & Functions',
        isHardRequirement: true
      },
      {
        skillId: 'sql_db',
        skillName: 'SQL & Database CRUD',
        requiredLevel: 'Beginner',
        conceptName: 'Basic CRUD',
        isHardRequirement: false
      }
    ],
    concepts: ['Dictionaries & Collections', 'Input Validation', 'Database Schema', 'Aggregation Algorithms', 'Automated Testing', 'Error Boundaries'],
    technologies: ['JavaScript / Python', 'SQLite / JSON Store', 'Automated Unit Tests', 'Terminal CLI / Web UI'],
    careerRelevance: 'Directly reinforces core data persistence, financial precision handling, defensive programming, and test-driven development expected in entry-level software engineering interviews.',
    learningObjectives: [
      'Implement defensive validation for numeric financial inputs',
      'Design clean separation between business logic, storage, and presentation',
      'Write comprehensive unit tests covering nominal paths and edge-case boundary conditions',
      'Explain algorithmic time complexity and data structure selection under interview questioning'
    ],
    skillsDeveloped: ['Python / JS OOP', 'SQL / Storage Queries', 'Unit Testing', 'Defensive Programming'],
    validationCriteria: [
      'All 8 core unit tests passing',
      'Expense amount rejects non-numeric and negative values with descriptive exceptions',
      'Category total aggregations match mathematical precision without floating point drift',
      'Understanding verification milestone passed'
    ],
    qualityMetrics: {
      functionality: 94,
      testing: 88,
      codeQuality: 90,
      documentation: 85
    },
    understandingRating: 'Developing',
    initialFiles: [
      {
        name: 'expense_tracker.js',
        path: '/src/expense_tracker.js',
        language: 'javascript',
        content: `// CodeNova Project: Personal Finance & Expense Tracker
// Layer: Business Logic & Core Manager

class ExpenseTracker {
  constructor() {
    this.expenses = [];
    this.categories = ['Food', 'Rent', 'Utilities', 'Entertainment', 'Transport', 'Healthcare'];
  }

  /**
   * Adds an expense to the tracker.
   * @param {string} description - Brief description of expense
   * @param {number} amount - Non-negative monetary amount
   * @param {string} category - Valid category from predefined list
   * @returns {Object} The added expense record
   */
  addExpense(description, amount, category) {
    if (!description || typeof description !== 'string' || description.trim().length === 0) {
      throw new Error("Invalid description: Must be a non-empty string.");
    }
    
    // Core validation: Amount must be positive number
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      throw new Error("Invalid amount: Expense amount must be a positive number greater than zero.");
    }

    const trimmedCategory = category ? category.trim() : 'Uncategorized';
    
    const expense = {
      id: 'exp_' + (this.expenses.length + 1) + '_' + Date.now().toString().slice(-4),
      description: description.trim(),
      amount: Math.round(numAmount * 100) / 100, // Two decimal precision
      category: trimmedCategory,
      createdAt: new Date().toISOString()
    };

    this.expenses.push(expense);
    return expense;
  }

  /**
   * Calculates total expenses across all records.
   * @returns {number}
   */
  getTotalExpenses() {
    return this.expenses.reduce((sum, item) => sum + item.amount, 0);
  }

  /**
   * Groups and sums expenses by category.
   * @returns {Record<string, number>}
   */
  getCategoryBreakdown() {
    const breakdown = {};
    for (const exp of this.expenses) {
      breakdown[exp.category] = (breakdown[exp.category] || 0) + exp.amount;
    }
    return breakdown;
  }

  /**
   * Retrieves expenses filtered by category.
   * @param {string} category
   * @returns {Array}
   */
  getExpensesByCategory(category) {
    if (!category) return this.expenses;
    return this.expenses.filter(exp => exp.category.toLowerCase() === category.toLowerCase());
  }

  /**
   * Clears all recorded expenses.
   */
  reset() {
    this.expenses = [];
  }
}

// Export for execution and testing
if (typeof module !== 'undefined') {
  module.exports = { ExpenseTracker };
}
`
      },
      {
        name: 'database.js',
        path: '/src/database.js',
        language: 'javascript',
        content: `// Simulated Structured SQLite / Storage Adapter

class ExpenseDatabase {
  constructor() {
    this.records = [];
  }

  insertExpense(expense) {
    this.records.push({ ...expense, syncedAt: new Date().toISOString() });
    return true;
  }

  queryAll() {
    return [...this.records];
  }

  queryJoinWithBudgets(budgets) {
    // Simulates an SQL INNER JOIN between expenses and budget limits
    return this.records.map(exp => {
      const budget = budgets.find(b => b.category.toLowerCase() === exp.category.toLowerCase());
      return {
        expenseId: exp.id,
        category: exp.category,
        amount: exp.amount,
        budgetLimit: budget ? budget.limit : null,
        isOverBudget: budget ? exp.amount > budget.limit : false
      };
    });
  }
}

if (typeof module !== 'undefined') {
  module.exports = { ExpenseDatabase };
}
`
      },
      {
        name: 'tests.js',
        path: '/src/tests.js',
        language: 'javascript',
        content: `// Automated Test Suite for ExpenseTracker

function runUnitTests(ExpenseTrackerClass) {
  const results = [];
  
  function assert(condition, testName, details = '') {
    if (condition) {
      results.push({ name: testName, passed: true, details });
    } else {
      results.push({ name: testName, passed: false, details: details || 'Assertion failed' });
    }
  }

  const tracker = new ExpenseTrackerClass();

  // Test 1: Add valid expense
  try {
    const exp = tracker.addExpense('Coffee & Breakfast', 12.50, 'Food');
    assert(exp && exp.amount === 12.50 && exp.category === 'Food', 'Test 1: Successfully adds valid expense');
  } catch (err) {
    assert(false, 'Test 1: Successfully adds valid expense', err.message);
  }

  // Test 2: Reject negative amount
  try {
    tracker.addExpense('Refund glitch', -50.00, 'Other');
    assert(false, 'Test 2: Rejects negative expense amount', 'Failed to throw error for negative value');
  } catch (err) {
    assert(true, 'Test 2: Rejects negative expense amount', 'Correctly rejected negative amount');
  }

  // Test 3: Reject empty description
  try {
    tracker.addExpense('   ', 20.00, 'Transport');
    assert(false, 'Test 3: Rejects empty description', 'Failed to throw error for whitespace string');
  } catch (err) {
    assert(true, 'Test 3: Rejects empty description', 'Correctly rejected whitespace description');
  }

  // Test 4: Category breakdown calculation
  tracker.reset();
  tracker.addExpense('Bus pass', 30.00, 'Transport');
  tracker.addExpense('Metro train', 20.00, 'Transport');
  tracker.addExpense('Dinner', 45.00, 'Food');
  
  const breakdown = tracker.getCategoryBreakdown();
  assert(breakdown['Transport'] === 50.00 && breakdown['Food'] === 45.00, 'Test 4: Accurate category aggregation');

  // Test 5: Total sum calculation
  assert(tracker.getTotalExpenses() === 95.00, 'Test 5: Total expense summation matches exactly');

  return results;
}

if (typeof module !== 'undefined') {
  module.exports = { runUnitTests };
}
`
      }
    ],
    milestones: [
      {
        id: 'ms_1',
        order: 1,
        title: 'Milestone 1: Core Expense Logic & Validation',
        description: 'Implement the ExpenseTracker class, input defensive guards, and calculation methods.',
        learningOutcome: 'Demonstrate defensive numeric validation, object lifecycle management, and collection transformations.',
        isCompleted: true,
        understandingCheckRequired: true,
        understandingCheckCompleted: false,
        tasks: [
          {
            id: 'task_1_1',
            milestoneId: 'ms_1',
            title: 'Implement addExpense with Defensive Guards',
            description: 'Ensure addExpense rejects empty descriptions, zero or negative amounts, and formats monetary values to 2 decimal places.',
            learningObjective: 'Apply robust input sanitization and throw descriptive Error exceptions for illegal arguments.',
            requiredConcepts: ['Conditionals', 'Type Coercion', 'Exceptions'],
            estimatedMinutes: 25,
            difficulty: 'Easy',
            validationCriteria: [
              'Throws descriptive error when amount <= 0',
              'Trims description string and rejects empty inputs',
              'Assigns unique identifier and timestamp'
            ],
            status: 'COMPLETED',
            hints: [
              'Use Number(amount) and check if isNaN() or amount <= 0',
              'Check description.trim().length === 0 before proceeding'
            ],
            testCases: [
              {
                id: 'tc_1',
                name: 'Valid expense addition',
                description: 'Verifies positive numbers and valid categories are stored',
                testFunction: 'assert(tracker.addExpense("Groceries", 45.50, "Food").amount === 45.50)'
              }
            ]
          },
          {
            id: 'task_1_2',
            milestoneId: 'ms_1',
            title: 'Category Breakdown & Aggregation Algorithm',
            description: 'Implement getCategoryBreakdown to produce a grouped dictionary of totals by category.',
            learningObjective: 'Iterate over collections, maintain running totals in a dictionary, and optimize lookups.',
            requiredConcepts: ['Dictionaries / Hash Maps', 'Loops', 'Aggregation'],
            estimatedMinutes: 20,
            difficulty: 'Medium',
            validationCriteria: [
              'Accumulates correct sum per category',
              'Handles new dynamically added categories gracefully'
            ],
            status: 'COMPLETED',
            hints: [
              'Initialize an empty object {} and iterate using for..of',
              'Use (acc[cat] || 0) + amount to accumulate safely'
            ],
            testCases: [
              {
                id: 'tc_2',
                name: 'Category grouping test',
                description: 'Groups multiple entries under the same category correctly',
                testFunction: 'assert(tracker.getCategoryBreakdown()["Food"] === 45.50)'
              }
            ]
          }
        ]
      },
      {
        id: 'ms_2',
        order: 2,
        title: 'Milestone 2: Database Persistence & Multi-table Queries',
        description: 'Integrate storage adapter with simulated SQL queries and budget comparison joins.',
        learningOutcome: 'Understand relational records, querying, and relational JOIN operations.',
        isCompleted: false,
        understandingCheckRequired: true,
        understandingCheckCompleted: false,
        tasks: [
          {
            id: 'task_2_1',
            milestoneId: 'ms_2',
            title: 'Implement Database Query with Budget JOIN',
            description: 'Connect ExpenseTracker records with the Budget table to flag whenever spending in a category exceeds allocated budget limits.',
            learningObjective: 'Understand relational data structures, foreign keys, and multi-collection joins.',
            requiredConcepts: ['SQL JOINs', 'Relational Schemas', 'Comparison Logic'],
            estimatedMinutes: 35,
            difficulty: 'Medium',
            validationCriteria: [
              'Maps each expense with corresponding category budget limit',
              'Flags isOverBudget = true when amount exceeds limit'
            ],
            status: 'IN_PROGRESS',
            hints: [
              'Look up matching category in budget array using Array.find() or hash map index',
              'Check amount > budget.limit and return annotated result object'
            ],
            testCases: [
              {
                id: 'tc_join_1',
                name: 'Join with budget table',
                description: 'Correctly matches category budgets and flags over-budget items',
                testFunction: 'assert(db.queryJoinWithBudgets(budgets).length > 0)'
              }
            ]
          }
        ]
      },
      {
        id: 'ms_3',
        order: 3,
        title: 'Milestone 3: Automated Testing & Edge Case Verification',
        description: 'Write comprehensive automated assertions testing boundary values and error recovery.',
        learningOutcome: 'Test-driven validation, assertions, and defensive robustness.',
        isCompleted: false,
        understandingCheckRequired: true,
        understandingCheckCompleted: false,
        tasks: [
          {
            id: 'task_3_1',
            milestoneId: 'ms_3',
            title: 'Unit Test Coverage for Financial Edge Cases',
            description: 'Write test cases testing zero dollars, extreme floating point numbers, special characters, and null categories.',
            learningObjective: 'Develop testing mindset to uncover boundary regressions before deployment.',
            requiredConcepts: ['Unit Testing', 'Boundary Testing', 'Assertions'],
            estimatedMinutes: 30,
            difficulty: 'Medium',
            validationCriteria: ['All edge-case tests written and passing'],
            status: 'NOT_STARTED',
            hints: ['Test inputs like 0.001, null, undefined, and non-numeric strings'],
            testCases: []
          }
        ]
      }
    ]
  },
  {
    id: 'proj_weather_dashboard',
    title: 'Real-time Weather & Climate Intelligence Dashboard',
    tagline: 'Connect external REST APIs, implement async caching, and build an interactive forecast analytical view.',
    description: 'Master asynchronous networking, JSON parsing, API status error boundaries, and client-side caching strategies.',
    difficulty: 'Intermediate',
    category: 'Full-Stack & APIs',
    estimatedDuration: '1–2 Weeks',
    prerequisites: [
      {
        skillId: 'python_lang',
        skillName: 'JavaScript / Python',
        requiredLevel: 'Strong',
        conceptName: 'Async / Promises',
        isHardRequirement: true
      },
      {
        skillId: 'rest_apis',
        skillName: 'REST APIs & Networking',
        requiredLevel: 'Developing',
        conceptName: 'HTTP Status Codes & JSON',
        isHardRequirement: true
      }
    ],
    concepts: ['Asynchronous Promises', 'HTTP Status Handling', 'Caching & TTL', 'Data Transformation', 'Error Recovery'],
    technologies: ['Async/Await', 'Fetch API', 'Local Storage Cache', 'Chart UI'],
    careerRelevance: 'Demonstrates handling non-deterministic network requests, dealing with rate limits, and structuring fault-tolerant frontend/backend communications.',
    learningObjectives: [
      'Implement defensive asynchronous network calls with timeout handlers',
      'Design in-memory TTL caching to minimize redundant third-party API hits',
      'Format and normalize raw nested meteorological JSON into clean domain entities'
    ],
    skillsDeveloped: ['Asynchronous Programming', 'REST API Architecture', 'State Caching', 'Defensive UI'],
    validationCriteria: [
      'Handles 404 City Not Found with user-friendly notification',
      'Caches query responses for 10 minutes without stale data bugs',
      'Unit tests for data normalization pass 100%'
    ],
    qualityMetrics: {
      functionality: 91,
      testing: 85,
      codeQuality: 88,
      documentation: 89
    },
    understandingRating: 'Developing',
    initialFiles: [
      {
        name: 'weather_service.js',
        path: '/src/weather_service.js',
        language: 'javascript',
        content: `// Weather Service with Caching and Normalized Weather DTO
class WeatherService {
  constructor(apiKey) {
    this.apiKey = apiKey || 'demo_key';
    this.cache = new Map();
    this.ttlMs = 10 * 60 * 1000; // 10 minutes
  }

  async fetchCityWeather(city) {
    if (!city || typeof city !== 'string') {
      throw new Error('City name required.');
    }
    const cleanCity = city.trim().toLowerCase();
    
    // Check cache
    if (this.cache.has(cleanCity)) {
      const cached = this.cache.get(cleanCity);
      if (Date.now() - cached.timestamp < this.ttlMs) {
        return { data: cached.data, fromCache: true };
      }
    }

    // Mock network fetch simulation
    const mockData = {
      city: city.trim(),
      tempC: 24.5,
      condition: 'Partly Cloudy',
      humidity: 62,
      windSpeedKmh: 14.2,
      timestamp: new Date().toISOString()
    };

    this.cache.set(cleanCity, { data: mockData, timestamp: Date.now() });
    return { data: mockData, fromCache: false };
  }
}

if (typeof module !== 'undefined') {
  module.exports = { WeatherService };
}
`
      }
    ],
    milestones: []
  },
  {
    id: 'proj_ai_resume_analyzer',
    title: 'AI Resume & Job Match Intelligence Engine',
    tagline: 'Build an NLP keyword extraction, scoring rubric, and candidate-job alignment analysis system.',
    description: 'Transform raw textual resumes and job descriptions into structured skill vectors, calculate semantic overlap, and generate actionable improvement reports.',
    difficulty: 'Portfolio',
    category: 'AI & Data Engineering',
    estimatedDuration: '3–4 Weeks',
    prerequisites: [
      {
        skillId: 'python_lang',
        skillName: 'Python & Data Structures',
        requiredLevel: 'Strong',
        conceptName: 'Collections & Regex',
        isHardRequirement: true
      },
      {
        skillId: 'testing_qa',
        skillName: 'Testing & Quality',
        requiredLevel: 'Developing',
        conceptName: 'Unit Testing & Assertions',
        isHardRequirement: true
      },
      {
        skillId: 'sql_db',
        skillName: 'SQL & Database Design',
        requiredLevel: 'Developing',
        conceptName: 'Schema Design & Foreign Keys',
        isHardRequirement: false
      }
    ],
    concepts: ['Text Parsing & Tokenization', 'Vector Similarity & TF-IDF', 'Scoring Rubrics', 'Relational Candidate Schema', 'Automated QA'],
    technologies: ['Python / TypeScript', 'Regex / NLP Tokenizer', 'SQLite / PostgreSQL', 'Report Generator'],
    careerRelevance: 'A standout portfolio project that solves a genuine real-world recruitment challenge, demonstrating mastery of text processing, statistical scoring, and clean modular architecture.',
    learningObjectives: [
      'Design an extensible tokenization and keyword extraction pipeline',
      'Compute normalized weighted similarity scores between resumes and job requirements',
      'Generate clear, evidence-backed feedback reports for candidates'
    ],
    skillsDeveloped: ['Text Processing & NLP Basics', 'System Architecture', 'Statistical Scoring', 'Full Portfolio Presentation'],
    validationCriteria: [
      'Extracts technical skills with 95%+ precision across standard sample resumes',
      'Computes match score within bounded 0-100 range with transparent weight distribution',
      'Generates detailed PDF/Markdown actionable breakdown'
    ],
    qualityMetrics: {
      functionality: 96,
      testing: 92,
      codeQuality: 95,
      documentation: 94
    },
    understandingRating: 'Exemplary',
    initialFiles: [],
    milestones: []
  }
];
