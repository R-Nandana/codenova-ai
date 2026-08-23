export interface AssessmentQuestion {
  id: string;
  skillId: string;
  skillName: string;
  category: string;
  question: string;
  codeSnippet?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
    indicatedLevel: 'Beginner' | 'Developing' | 'Strong';
  }[];
}

export const INITIAL_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q_py_1',
    skillId: 'python_lang',
    skillName: 'Python',
    category: 'Languages',
    question: 'What is the output and time complexity of accessing a value by key in a standard Python dictionary / JavaScript object?',
    codeSnippet: `const expenses = { food: 45.0, rent: 1200.0, transport: 30.0 };\nconsole.log(expenses["food"]);`,
    options: [
      {
        id: 'opt_1',
        text: 'Output: 45.0 with average time complexity O(1) due to hash table indexing.',
        isCorrect: true,
        explanation: 'Correct! Hash table key lookups operate in O(1) average time complexity.',
        indicatedLevel: 'Strong'
      },
      {
        id: 'opt_2',
        text: 'Output: 45.0 with linear time complexity O(n) because it iterates through all keys.',
        isCorrect: false,
        explanation: 'Linear scanning occurs in arrays or linked lists, not hash maps.',
        indicatedLevel: 'Developing'
      },
      {
        id: 'opt_3',
        text: 'Output: undefined because string keys require numerical indexes.',
        isCorrect: false,
        explanation: 'Dictionaries and objects natively map string keys to values.',
        indicatedLevel: 'Beginner'
      }
    ]
  },
  {
    id: 'q_sql_1',
    skillId: 'sql_db',
    skillName: 'SQL & Databases',
    category: 'Databases',
    question: 'Suppose you have an "expenses" table and a "budgets" table. You want to retrieve ALL categories from "budgets", even if there are no expenses recorded for that category yet. Which JOIN should you use?',
    codeSnippet: `SELECT b.category_name, SUM(e.amount) \nFROM budgets b \n??? expenses e ON b.category_id = e.category_id \nGROUP BY b.category_name;`,
    options: [
      {
        id: 'opt_sql_1',
        text: 'LEFT JOIN budgets to expenses so all left table (budgets) rows are preserved with NULL for unmatched expenses.',
        isCorrect: true,
        explanation: 'Spot on! A LEFT OUTER JOIN ensures all rows from the primary table (budgets) remain in the result set.',
        indicatedLevel: 'Strong'
      },
      {
        id: 'opt_sql_2',
        text: 'INNER JOIN, because it combines rows from both tables.',
        isCorrect: false,
        explanation: 'INNER JOIN drops rows that have no matching records in the right table (unspent budgets would vanish).',
        indicatedLevel: 'Developing'
      },
      {
        id: 'opt_sql_3',
        text: 'CROSS JOIN without an ON condition.',
        isCorrect: false,
        explanation: 'CROSS JOIN produces a Cartesian product (every row combined with every other row), which is incorrect.',
        indicatedLevel: 'Beginner'
      }
    ]
  },
  {
    id: 'q_test_1',
    skillId: 'testing_qa',
    skillName: 'Testing & Quality',
    category: 'Testing & Quality',
    question: 'Why is testing boundary conditions (e.g., amount = 0, amount = -0.01, null, MAX_INT) essential in financial calculation functions?',
    options: [
      {
        id: 'opt_test_1',
        text: 'Off-by-one errors and unchecked edge values are the most common source of calculation bugs and security vulnerabilities.',
        isCorrect: true,
        explanation: 'Boundary value analysis ensures robust defense against silent data corruption or invalid state transitions.',
        indicatedLevel: 'Strong'
      },
      {
        id: 'opt_test_2',
        text: 'Because automated test runners fail unless every single integer is explicitly tested.',
        isCorrect: false,
        explanation: 'Testing suites test representative equivalence partitions and boundary points, not every integer.',
        indicatedLevel: 'Beginner'
      },
      {
        id: 'opt_test_3',
        text: 'Testing boundary values is only necessary when building hardware drivers.',
        isCorrect: false,
        explanation: 'Boundary testing is crucial in all software, especially financial logic and APIs.',
        indicatedLevel: 'Beginner'
      }
    ]
  },
  {
    id: 'q_api_1',
    skillId: 'rest_apis',
    skillName: 'REST APIs & Networking',
    category: 'Architecture & APIs',
    question: 'A client submits an expense with a negative amount (-50.00). What is the semantically correct HTTP response status code to return?',
    options: [
      {
        id: 'opt_api_1',
        text: '400 Bad Request or 422 Unprocessable Entity with a descriptive validation error payload.',
        isCorrect: true,
        explanation: '4xx client errors signal that the request payload violates semantic business rules or schema constraints.',
        indicatedLevel: 'Strong'
      },
      {
        id: 'opt_api_2',
        text: '500 Internal Server Error so the server crashes safely.',
        isCorrect: false,
        explanation: '500 is reserved for unexpected server-side failures, never for expected client input validation.',
        indicatedLevel: 'Beginner'
      },
      {
        id: 'opt_api_3',
        text: '200 OK with null values.',
        isCorrect: false,
        explanation: 'Returning 200 OK for invalid inputs masks errors from clients and breaks REST semantics.',
        indicatedLevel: 'Developing'
      }
    ]
  }
];
