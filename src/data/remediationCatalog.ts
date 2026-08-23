import { TargetedRemediation } from '../types/knowledgeGap';

export const REMEDIATION_CATALOG: Record<string, TargetedRemediation> = {
  sql_joins: {
    id: 'rem_sql_joins',
    conceptId: 'sql_joins',
    conceptName: 'SQL JOINs (INNER vs. LEFT vs. RIGHT)',
    skillId: 'sql_db',
    summary: 'Master the mechanical and conceptual differences between relational join operations.',
    coreExplanation: `When relational data is normalized across separate tables (like \`expenses\` and \`categories\` or \`budgets\`), SQL JOINs allow us to combine rows based on a shared relationship (Primary Key = Foreign Key).

1. **INNER JOIN**: Returns only rows where there is a match in BOTH tables. If an expense has a category not present in budgets, or a budget has no expenses, they are excluded.
2. **LEFT JOIN (LEFT OUTER JOIN)**: Returns ALL rows from the left table, and the matched records from the right table. If no match exists, the right side returns \`NULL\`. This is vital when showing all budget limits regardless of whether money was spent.
3. **FULL OUTER JOIN**: Returns all rows from both tables, filling with \`NULL\` where matches are missing.`,
    keyTakeaways: [
      'Use INNER JOIN when you strictly need complete matching pairs from both datasets.',
      'Use LEFT JOIN when the primary table represents the source of truth that must never lose rows (e.g. all user accounts, all budget categories).',
      'Always verify your ON clause references the indexed foreign key relationship.'
    ],
    commonPitfalls: [
      'Applying a WHERE clause on the right table of a LEFT JOIN without handling NULLs, which inadvertently converts it into an INNER JOIN.',
      'Forgetting table aliases, leading to ambiguous column name errors.'
    ],
    practiceProblems: [
      {
        id: 'prac_join_1',
        title: 'Combine Expenses with Category Names',
        problemStatement: 'Complete the query function to return an array of objects where each expense includes its matched category name using a relational lookup.',
        starterCode: `function mergeExpenseCategories(expenses, categories) {
  // Return array combining expense amount and matching category.name
  // Match on expense.categoryId === category.id
  return expenses.map(exp => {
    const cat = categories.find(c => c.id === exp.categoryId);
    return {
      id: exp.id,
      amount: exp.amount,
      categoryName: cat ? cat.name : 'Uncategorized'
    };
  });
}`,
        solutionPattern: 'categories.find',
        testScript: `const res = mergeExpenseCategories([{id: 1, amount: 20, categoryId: 101}], [{id: 101, name: 'Food'}]);
assert(res[0].categoryName === 'Food', 'Successfully merged category name');`,
        hints: ['Use the foreign key categoryId to find the corresponding category record in the categories collection.']
      },
      {
        id: 'prac_join_2',
        title: 'Detect Over-Budget Categories',
        problemStatement: 'Given budget limits and expense sums per category, return a list of categories where total spent is strictly greater than budget limit.',
        starterCode: `function findOverBudgets(budgets, categorySums) {
  // budgets: [{ category: 'Food', limit: 300 }]
  // categorySums: { 'Food': 350, 'Transport': 120 }
  const over = [];
  for (const b of budgets) {
    const spent = categorySums[b.category] || 0;
    if (spent > b.limit) {
      over.push({ category: b.category, overage: spent - b.limit });
    }
  }
  return over;
}`,
        solutionPattern: 'spent > b.limit',
        testScript: `const res = findOverBudgets([{category: 'Food', limit: 200}], { Food: 250 });
assert(res.length === 1 && res[0].overage === 50, 'Correctly detected 50 overage');`,
        hints: ['Compare categorySums[b.category] with b.limit and calculate the positive difference.']
      }
    ]
  },
  api_errors: {
    id: 'rem_api_errors',
    conceptId: 'api_errors',
    conceptName: 'HTTP Status Codes & Error Boundaries',
    skillId: 'rest_apis',
    summary: 'Distinguish between client errors, server errors, and actionable error response structures.',
    coreExplanation: `HTTP status codes provide an industry-standard contract between clients and backend servers:

- **2xx Success**: Request processed successfully (200 OK, 201 Created).
- **4xx Client Errors**: The client sent invalid data or violated business constraints (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 Unprocessable Entity).
- **5xx Server Errors**: The server encountered an unhandled exception or infrastructure outage (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable).`,
    keyTakeaways: [
      'Never send 500 when the client supplied bad arguments; validate early and return 400/422.',
      'Always provide structured error bodies with message, field name, and error code.'
    ],
    commonPitfalls: [
      'Catching exceptions and returning status 200 with { error: "failed" }, breaking standard REST clients.'
    ],
    practiceProblems: [
      {
        id: 'prac_err_1',
        title: 'Construct Standard Error Payload',
        problemStatement: 'Write a helper function to create a standardized JSON error response object.',
        starterCode: `function formatApiError(statusCode, message, invalidField = null) {
  return {
    status: statusCode,
    success: false,
    error: {
      message: message,
      field: invalidField,
      timestamp: new Date().toISOString()
    }
  };
}`,
        solutionPattern: 'status: statusCode',
        testScript: `const err = formatApiError(422, 'Amount must be positive', 'amount');
assert(err.status === 422 && err.error.field === 'amount', 'Formatted standard error payload');`,
        hints: ['Wrap error metadata inside a consistent root object with status, success, and error properties.']
      }
    ]
  }
};
