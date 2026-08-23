import { UserSkillProfile } from '../types/skills';

export const INITIAL_DEFAULT_SKILLS: UserSkillProfile = {
  skills: {
    python_lang: {
      id: 'python_lang',
      name: 'Python',
      category: 'Languages',
      level: 'Strong',
      confidence: 85,
      lastAssessed: '2026-08-20',
      status: 'strength',
      concepts: [
        { id: 'py_fund', name: 'Fundamentals (Variables, Loops, Conditionals)', category: 'Languages', status: 'Mastered', evidenceCount: 6 },
        { id: 'py_func', name: 'Functions & Scope', category: 'Languages', status: 'Mastered', evidenceCount: 5 },
        { id: 'py_ds', name: 'Data Structures (Lists, Dicts, Sets, Tuples)', category: 'Languages', status: 'Mastered', evidenceCount: 4 },
        { id: 'py_oop', name: 'Object-Oriented Programming (Classes, Methods)', category: 'Languages', status: 'In Progress', evidenceCount: 2 },
      ],
      evidence: [
        {
          id: 'ev-1',
          skillId: 'python_lang',
          type: 'assessment',
          summary: 'Scored 100% on Python Data Structures & Control Flow assessment',
          timestamp: '2026-08-20',
          levelDemonstrated: 'Strong',
          confidenceScore: 90,
          positivePoints: ['Solid grasp of dictionary key operations', 'Correct use of list comprehensions'],
          growthAreas: ['Class inheritance nuances']
        }
      ]
    },
    sql_db: {
      id: 'sql_db',
      name: 'SQL & Databases',
      category: 'Databases',
      level: 'Beginner',
      confidence: 38,
      lastAssessed: '2026-08-20',
      status: 'weakness',
      concepts: [
        { id: 'sql_crud', name: 'Basic CRUD (SELECT, INSERT, UPDATE, DELETE)', category: 'Databases', status: 'In Progress', evidenceCount: 2 },
        { id: 'sql_joins', name: 'Table JOINs (INNER, LEFT, Multi-table)', category: 'Databases', status: 'Unlearned', evidenceCount: 0 },
        { id: 'sql_schema', name: 'Schema Design & Foreign Keys', category: 'Databases', status: 'Unlearned', evidenceCount: 0 },
        { id: 'sql_aggregates', name: 'Aggregations & GROUP BY', category: 'Databases', status: 'Unlearned', evidenceCount: 0 },
      ],
      evidence: [
        {
          id: 'ev-2',
          skillId: 'sql_db',
          type: 'assessment',
          summary: 'Completed basic SELECT query check. Struggles with multi-table queries.',
          timestamp: '2026-08-20',
          levelDemonstrated: 'Beginner',
          confidenceScore: 40,
          positivePoints: ['Can formulate simple WHERE filter clauses'],
          growthAreas: ['Uncertain on LEFT JOIN vs INNER JOIN semantics', 'Primary/Foreign key relationships']
        }
      ],
      recommendedPractice: 'Complete SQL JOINs practice module before multi-table projects.'
    },
    testing_qa: {
      id: 'testing_qa',
      name: 'Testing & Quality',
      category: 'Testing & Quality',
      level: 'Beginner',
      confidence: 42,
      lastAssessed: '2026-08-20',
      status: 'weakness',
      concepts: [
        { id: 'test_unit', name: 'Unit Testing & Assertions', category: 'Testing & Quality', status: 'In Progress', evidenceCount: 1 },
        { id: 'test_edge', name: 'Boundary Values & Edge Cases', category: 'Testing & Quality', status: 'Unlearned', evidenceCount: 0 },
        { id: 'test_mocks', name: 'Mocking Dependencies', category: 'Testing & Quality', status: 'Unlearned', evidenceCount: 0 },
      ],
      evidence: [
        {
          id: 'ev-3',
          skillId: 'testing_qa',
          type: 'assessment',
          summary: 'Understands basic assertEqual concepts but has not written automated suites.',
          timestamp: '2026-08-20',
          levelDemonstrated: 'Beginner',
          confidenceScore: 45,
          positivePoints: ['Knows test purpose'],
          growthAreas: ['Writing test fixtures and error testing']
        }
      ]
    },
    rest_apis: {
      id: 'rest_apis',
      name: 'REST APIs & Networking',
      category: 'Architecture & APIs',
      level: 'Developing',
      confidence: 54,
      lastAssessed: '2026-08-21',
      status: 'developing',
      concepts: [
        { id: 'api_http', name: 'HTTP Methods (GET, POST, PUT, DELETE)', category: 'Architecture & APIs', status: 'Demonstrated', evidenceCount: 3 },
        { id: 'api_errors', name: 'HTTP Status Codes & Error Handling', category: 'Architecture & APIs', status: 'In Progress', evidenceCount: 1 },
        { id: 'api_json', name: 'JSON Payloads & Serialization', category: 'Architecture & APIs', status: 'Demonstrated', evidenceCount: 2 },
      ],
      evidence: [
        {
          id: 'ev-4',
          skillId: 'rest_apis',
          type: 'task_test',
          summary: 'Built single-endpoint API mock with JSON responses.',
          timestamp: '2026-08-21',
          levelDemonstrated: 'Developing',
          confidenceScore: 60,
          positivePoints: ['Accurate status codes for 200/201'],
          growthAreas: ['Proper 400 vs 422 error differentiation']
        }
      ]
    }
  },
  overallCapabilityLevel: 'Foundational Developer (Pre-Placement)',
  lastUpdated: '2026-08-23',
  baselineSnapshot: {
    python_lang: 'Strong',
    sql_db: 'Beginner',
    testing_qa: 'Beginner',
    rest_apis: 'Developing'
  }
};
