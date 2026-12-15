import { PracticeProblem } from '../types/practice';

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  {
    id: 'prob_hashmap_freq',
    slug: 'word-frequency-counter',
    title: '1. Word Frequency Counter (Hash Map Mastery)',
    difficulty: 'Easy',
    category: 'Data Structures',
    skillId: 'python_lang',
    conceptId: 'py_ds',
    conceptName: 'Hash Maps & Dictionaries',
    acceptanceRate: 88.4,
    summary: 'Build a hash map / dictionary to count the occurrence of every word in an array of strings in O(N) time.',
    descriptionMarkdown: `Given an array of strings \`words\`, write a function \`countFrequencies(words)\` that returns an object mapping each unique word to the number of times it appears in the array.

### Requirements:
- The function should iterate through the array once in linear $O(N)$ time.
- For every word encountered, increment its count in the hash map.
- If a word hasn't been seen yet, initialize its count to 1.
- Return the final dictionary / object.`,
    examples: [
      {
        input: 'words = ["apple", "banana", "apple", "orange", "banana", "apple"]',
        output: '{"apple": 3, "banana": 2, "orange": 1}',
        explanation: '"apple" appears 3 times, "banana" appears 2 times, and "orange" appears 1 time.'
      },
      {
        input: 'words = ["food", "rent", "food", "food"]',
        output: '{"food": 3, "rent": 1}',
        explanation: 'Directly reflects how category aggregation works in financial tracker projects!'
      }
    ],
    constraints: [
      '0 <= words.length <= 10^5',
      '1 <= words[i].length <= 50',
      'All words consist of lowercase English letters'
    ],
    starterCode: {
      javascript: `/**
 * @param {string[]} words
 * @return {Record<string, number>}
 */
function countFrequencies(words) {
  // Step 1: Initialize an empty dictionary / hash map
  const counts = {};

  // Step 2: Iterate through each word and update counts
  for (const word of words) {
    // Write your logic here
    counts[word] = (counts[word] || 0) + 1;
  }

  // Step 3: Return the accumulated map
  return counts;
}`,
      python: `def count_frequencies(words: list[str]) -> dict[str, int]:
    # Step 1: Initialize empty dictionary
    counts = {}
    
    # Step 2: Iterate and count occurrences
    for word in words:
        counts[word] = counts.get(word, 0) + 1
        
    return counts`
    },
    conceptTutorial: {
      title: 'Understanding Hash Maps & Objects (From Scratch)',
      subtitle: 'Why Hash Maps are the most powerful data structure for fast lookups',
      whyThisMatters: 'Without hash maps, counting items in a list of 100,000 records takes seconds and freezes apps. With hash maps, it takes less than 5 milliseconds!',
      plainEnglishExplanation: `Imagine you are sorting books into labeled library bins. 
Instead of searching through all the shelves every time you find a book, you immediately walk up to the bin with that book's name on it.

In JavaScript and Python, an **Object / Dictionary** is a Hash Map:
- A **Key** is the word or category name (e.g. \`"apple"\` or \`"Food"\`).
- A **Value** is the count or data stored (e.g. \`3\` or \`45.50\`).
- Looking up or updating \`counts["apple"]\` takes **instant $O(1)$ constant time**!`,
      visualDiagramSnippet: `[ Array of Words ]
 ["apple", "banana", "apple"]
        ↓ (Iterate once)
{
  "apple": 2,    ← Lookups take O(1)
  "banana": 1
}`,
      stepByStepGuide: [
        {
          stepNumber: 1,
          title: 'Create an accumulator object',
          description: 'Start with an empty container `const counts = {};` before the loop begins.',
          codeExample: 'const counts = {};'
        },
        {
          stepNumber: 2,
          title: 'Check if key exists or use fallback',
          description: 'Use the fallback idiom `(counts[word] || 0) + 1`. If `counts[word]` is undefined, it defaults to 0 and adds 1.',
          codeExample: 'counts[word] = (counts[word] || 0) + 1;'
        },
        {
          stepNumber: 3,
          title: 'Return the dictionary',
          description: 'Once the loop terminates, return the populated dictionary.',
          codeExample: 'return counts;'
        }
      ],
      commonBeginnerPitfalls: [
        'Writing `counts[word]++` on an undefined key, resulting in `NaN`. Always provide a default `(counts[word] || 0)`.',
        'Nesting two loops (`for i` inside `for j`), turning a fast linear algorithm into a slow $O(N^2)$ quadratic scan.'
      ]
    },
    editorial: {
      bruteForceApproach: {
        name: 'Repeated Linear Filtering',
        description: 'For every unique word, filter the entire array to count matching occurrences.',
        timeComplexity: 'O(K * N) where K is unique words (Quadratic in worst case)',
        spaceComplexity: 'O(K)'
      },
      optimalApproach: {
        name: 'Single-Pass Hash Map Accumulation',
        description: 'Maintain running totals in a hash map as you iterate through the list exactly once.',
        timeComplexity: 'O(N) - Linear single pass over all items',
        spaceComplexity: 'O(U) - Space proportional to unique words',
        code: `function countFrequencies(words) {
  const counts = {};
  for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
  }
  return counts;
}`
      },
      keyTakeaways: [
        'Hash map keys provide instant $O(1)$ lookup and insertion.',
        'Single-pass accumulation is the foundation of data grouping, database aggregations, and frequency analysis.'
      ]
    },
    sampleTestCases: [
      {
        id: 'tc_wf_1',
        inputDisplay: 'words = ["apple", "banana", "apple", "orange", "banana", "apple"]',
        expectedOutputDisplay: '{"apple": 3, "banana": 2, "orange": 1}',
        testFunctionCode: `const res = countFrequencies(["apple", "banana", "apple", "orange", "banana", "apple"]);
assert(res["apple"] === 3 && res["banana"] === 2 && res["orange"] === 1, 'Counts match exactly');`
      },
      {
        id: 'tc_wf_2',
        inputDisplay: 'words = ["hello", "world"]',
        expectedOutputDisplay: '{"hello": 1, "world": 1}',
        testFunctionCode: `const res = countFrequencies(["hello", "world"]);
assert(res["hello"] === 1 && res["world"] === 1, 'Single occurrence words match');`
      }
    ],
    hiddenTestCases: [
      {
        id: 'tc_wf_3',
        inputDisplay: 'words = [] (Empty Array)',
        expectedOutputDisplay: '{}',
        testFunctionCode: `const res = countFrequencies([]);
assert(Object.keys(res).length === 0, 'Empty input returns empty dictionary');`
      },
      {
        id: 'tc_wf_4',
        inputDisplay: 'words = 10,000 identical items ["code", "code", ...]',
        expectedOutputDisplay: '{"code": 10000}',
        testFunctionCode: `const list = new Array(10000).fill("code");
const res = countFrequencies(list);
assert(res["code"] === 10000, 'Handled 10k items in <10ms');`
      }
    ],
    hints: [
      'Initialize an empty object {} before starting your loop.',
      'Remember that in JavaScript, accessing a non-existent property returns undefined. Use `(counts[word] || 0)` to default undefined to zero.'
    ]
  },
  {
    id: 'prob_two_sum',
    slug: 'two-sum-hash-map',
    title: '2. Two Sum — Find Target Indices',
    difficulty: 'Easy',
    category: 'Algorithms',
    skillId: 'python_lang',
    conceptId: 'py_ds',
    conceptName: 'Hash Table Lookups',
    acceptanceRate: 72.1,
    summary: 'Given an array of integers and a target sum, return indices of the two numbers that add up to target in O(N) time.',
    descriptionMarkdown: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

### Return Format:
Return an array with the two indices: \`[index1, index2]\`.`,
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 2 + 7 == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'Because nums[1] + nums[2] == 2 + 4 == 6, we return [1, 2].'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists'
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Map value -> index
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }

  return [];
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`
    },
    conceptTutorial: {
      title: 'How Hash Tables Turn O(N²) into O(N)',
      subtitle: 'Complement Lookups with Hash Maps',
      whyThisMatters: 'Two Sum is the most famous interview problem in software engineering. It tests whether you understand how storing prior values in memory eliminates slow nested loops.',
      plainEnglishExplanation: `If target is 9, and the current number is 2, what number do you need?
You need \`9 - 2 = 7\`.

Instead of running a second loop searching through the whole list to see if 7 exists, you can store numbers you have already seen in a Hash Map.
As you iterate through the list:
1. Calculate the complement: \`target - currentNumber\`.
2. Check if the complement is in your Hash Map.
3. If yes, you found the pair! Return both indices.
4. If no, save the current number and its index in the Hash Map and continue.`,
      visualDiagramSnippet: `Current: nums[1] = 7, target = 9
Need: 9 - 7 = 2
Map has { 2: index 0 } → FOUND! Return [0, 1]`,
      stepByStepGuide: [
        {
          stepNumber: 1,
          title: 'Initialize Map',
          description: 'Create a `seen` map storing `number -> index`.',
          codeExample: 'const seen = new Map();'
        },
        {
          stepNumber: 2,
          title: 'Calculate needed complement',
          description: 'In each iteration, calculate `const complement = target - nums[i]`.',
          codeExample: 'const complement = target - nums[i];'
        },
        {
          stepNumber: 3,
          title: 'Check and return pair',
          description: 'If complement is in map, return `[seen.get(complement), i]`. Otherwise store current number.',
          codeExample: 'if (seen.has(complement)) return [seen.get(complement), i];\nseen.set(nums[i], i);'
        }
      ],
      commonBeginnerPitfalls: [
        'Using the same element twice (e.g. if target is 6 and nums[0]=3, matching nums[0] with itself).',
        'Forgetting that Hash Map lookups require checking before saving current number into map.'
      ]
    },
    editorial: {
      bruteForceApproach: {
        name: 'Nested Loops (Brute Force)',
        description: 'Check every possible pair (i, j) in the array with two nested loops.',
        timeComplexity: 'O(N^2) - Very slow for large datasets',
        spaceComplexity: 'O(1)'
      },
      optimalApproach: {
        name: 'One-Pass Hash Map',
        description: 'Single scan using Hash Map for O(1) complement lookups.',
        timeComplexity: 'O(N) - Linear time complexity',
        spaceComplexity: 'O(N) - Stores up to N elements in map',
        code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) {
      return [seen.get(comp), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`
      },
      keyTakeaways: [
        'Trading memory space for time efficiency (Space-Time Tradeoff) is a fundamental engineering concept.'
      ]
    },
    sampleTestCases: [
      {
        id: 'tc_ts_1',
        inputDisplay: 'nums = [2, 7, 11, 15], target = 9',
        expectedOutputDisplay: '[0, 1]',
        testFunctionCode: `const res = twoSum([2, 7, 11, 15], 9);
assert(res[0] === 0 && res[1] === 1, 'Returned correct indices [0, 1]');`
      },
      {
        id: 'tc_ts_2',
        inputDisplay: 'nums = [3, 2, 4], target = 6',
        expectedOutputDisplay: '[1, 2]',
        testFunctionCode: `const res = twoSum([3, 2, 4], 6);
assert(res[0] === 1 && res[1] === 2, 'Returned correct indices [1, 2]');`
      }
    ],
    hiddenTestCases: [
      {
        id: 'tc_ts_3',
        inputDisplay: 'nums = [3, 3], target = 6',
        expectedOutputDisplay: '[0, 1]',
        testFunctionCode: `const res = twoSum([3, 3], 6);
assert(res[0] === 0 && res[1] === 1, 'Correctly handles duplicate values');`
      }
    ],
    hints: [
      'Think about what value you need to reach the target: `complement = target - currentNumber`.',
      'Can you look up if you have seen the complement before using a Map or Object?'
    ]
  },
  {
    id: 'prob_valid_palindrome',
    slug: 'valid-palindrome',
    title: '3. Valid Palindrome (Two-Pointer Technique)',
    difficulty: 'Easy',
    category: 'Fundamentals',
    skillId: 'python_lang',
    conceptId: 'py_fund',
    conceptName: 'String & Array Traversal',
    acceptanceRate: 81.3,
    summary: 'Determine if a given string reads the same forwards and backwards after converting all uppercase letters to lowercase and removing non-alphanumeric characters.',
    descriptionMarkdown: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.

Write a function \`isPalindrome(s)\` that returns \`true\` if \`s\` is a palindrome, or \`false\` otherwise.`,
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: 'true',
        explanation: '"amanaplanacanalpanama" is a palindrome.'
      },
      {
        input: 's = "race a car"',
        output: 'false',
        explanation: '"raceacar" is not a palindrome.'
      }
    ],
    constraints: [
      '1 <= s.length <= 2 * 10^5',
      's consists only of printable ASCII characters'
    ],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s) {
  // Step 1: Clean string by keeping alphanumeric characters only in lowercase
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');

  // Step 2: Use Two Pointers (left and right) to compare characters
  let left = 0;
  let right = clean.length - 1;

  while (left < right) {
    if (clean[left] !== clean[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}`,
      python: `def is_palindrome(s: str) -> bool:
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]`
    },
    conceptTutorial: {
      title: 'The Two-Pointer Technique Explained',
      subtitle: 'Compare from outside in without extra memory',
      whyThisMatters: 'Two-pointer traversal is the core pattern for searching sorted arrays, reversing collections, and sliding window algorithms.',
      plainEnglishExplanation: `A word like "racecar" or "madam" is symmetric around its center.

To test if a word is symmetric:
- Put one pointer at the **start** (\`left = 0\`).
- Put another pointer at the **end** (\`right = length - 1\`).
- Compare \`clean[left]\` with \`clean[right]\`.
- If they match, move \`left\` forward and \`right\` backward.
- If at any point they don't match, it's not a palindrome!`,
      visualDiagramSnippet: ` r a c e c a r
 ↑           ↑   (left === right? 'r' === 'r' → Yes!)
   ↑       ↑     (left === right? 'a' === 'a' → Yes!)
     ↑   ↑       (left === right? 'c' === 'c' → Yes!)
       ↑         (Pointers meet in center → True)`,
      stepByStepGuide: [
        {
          stepNumber: 1,
          title: 'Sanitize Input',
          description: 'Remove spaces, commas, and punctuation using `.replace(/[^a-z0-9]/g, "")` and convert to lowercase.',
          codeExample: 'const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");'
        },
        {
          stepNumber: 2,
          title: 'Initialize Left and Right Pointers',
          description: 'Set `left = 0` and `right = clean.length - 1`.',
          codeExample: 'let left = 0, right = clean.length - 1;'
        },
        {
          stepNumber: 3,
          title: 'Walk inward until pointers cross',
          description: 'Compare characters and return false immediately on any mismatch.',
          codeExample: 'while (left < right) {\n  if (clean[left] !== clean[right]) return false;\n  left++; right--;\n}'
        }
      ],
      commonBeginnerPitfalls: [
        'Forgetting to sanitize special characters (spaces, colons, punctuation) before comparing.',
        'Off-by-one errors with `right = clean.length` instead of `clean.length - 1`.'
      ]
    },
    editorial: {
      bruteForceApproach: {
        name: 'String Reversal Comparison',
        description: 'Sanitize string, reverse it into a new string, and check equality.',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N) - Allocates new reversed string'
      },
      optimalApproach: {
        name: 'In-Place Two Pointers',
        description: 'Scan from both ends inward, terminating early upon first mismatch.',
        timeComplexity: 'O(N) - Inspects at most N/2 pairs',
        spaceComplexity: 'O(1) auxiliary space',
        code: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0, right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++; right--;
  }
  return true;
}`
      },
      keyTakeaways: [
        'Two pointers converging inward is optimal for palindrome and symmetric data validation.'
      ]
    },
    sampleTestCases: [
      {
        id: 'tc_vp_1',
        inputDisplay: 's = "A man, a plan, a canal: Panama"',
        expectedOutputDisplay: 'true',
        testFunctionCode: `const res = isPalindrome("A man, a plan, a canal: Panama");
assert(res === true, 'Recognized sanitized palindrome');`
      },
      {
        id: 'tc_vp_2',
        inputDisplay: 's = "race a car"',
        expectedOutputDisplay: 'false',
        testFunctionCode: `const res = isPalindrome("race a car");
assert(res === false, 'Correctly identified non-palindrome');`
      }
    ],
    hiddenTestCases: [
      {
        id: 'tc_vp_3',
        inputDisplay: 's = " "',
        expectedOutputDisplay: 'true',
        testFunctionCode: `const res = isPalindrome(" ");
assert(res === true, 'Empty / whitespace string is a valid palindrome');`
      }
    ],
    hints: [
      'First sanitize the string by removing non-alphanumeric characters with regex.',
      'Use two pointers starting at both ends to compare characters.'
    ]
  },
  {
    id: 'prob_sql_joins_challenge',
    slug: 'sql-inner-join-budgets',
    title: '4. Relational SQL Join & Budget Comparator',
    difficulty: 'Medium',
    category: 'Databases & SQL',
    skillId: 'sql_db',
    conceptId: 'sql_joins',
    conceptName: 'SQL Table JOINs',
    acceptanceRate: 68.2,
    summary: 'Write a relational JOIN function combining expense records with category budget limits to identify over-budget spending.',
    descriptionMarkdown: `You have two relational datasets:
1. \`expenses\`: An array of expense records \`[{ id, categoryId, amount }]\`.
2. \`budgets\`: An array of category limits \`[{ categoryId, categoryName, budgetLimit }]\`.

Write a function \`joinExpensesWithBudgets(expenses, budgets)\` that performs a relational **INNER JOIN** on \`categoryId\` and returns an array of objects with:
- \`expenseId\`
- \`categoryName\`
- \`amount\`
- \`budgetLimit\`
- \`isOverBudget\` (boolean: \`true\` if \`amount > budgetLimit\`, else \`false\`).

If an expense has no matching category in budgets, it should be excluded (INNER JOIN behavior).`,
    examples: [
      {
        input: 'expenses = [{id: 1, categoryId: 10, amount: 250}], budgets = [{categoryId: 10, categoryName: "Food", budgetLimit: 200}]',
        output: '[{expenseId: 1, categoryName: "Food", amount: 250, budgetLimit: 200, isOverBudget: true}]',
        explanation: 'Matched categoryId 10, amount 250 > 200 so isOverBudget is true.'
      }
    ],
    constraints: [
      '0 <= expenses.length <= 1000',
      '0 <= budgets.length <= 100'
    ],
    starterCode: {
      javascript: `/**
 * @param {Array<{id: number, categoryId: number, amount: number}>} expenses
 * @param {Array<{categoryId: number, categoryName: string, budgetLimit: number}>} budgets
 * @return {Array<Object>}
 */
function joinExpensesWithBudgets(expenses, budgets) {
  // Step 1: Index budgets by categoryId for fast O(1) relational lookups
  const budgetMap = new Map();
  for (const b of budgets) {
    budgetMap.set(b.categoryId, b);
  }

  // Step 2: Join expenses with matching budgets
  const results = [];
  for (const exp of expenses) {
    if (budgetMap.has(exp.categoryId)) {
      const b = budgetMap.get(exp.categoryId);
      results.push({
        expenseId: exp.id,
        categoryName: b.categoryName,
        amount: exp.amount,
        budgetLimit: b.budgetLimit,
        isOverBudget: exp.amount > b.budgetLimit
      });
    }
  }

  return results;
}`,
      python: `def join_expenses_with_budgets(expenses: list[dict], budgets: list[dict]) -> list[dict]:
    budget_map = {b['categoryId']: b for b in budgets}
    results = []
    for exp in expenses:
        if exp['categoryId'] in budget_map:
            b = budget_map[exp['categoryId']]
            results.append({
                'expenseId': exp['id'],
                'categoryName': b['categoryName'],
                'amount': exp['amount'],
                'budgetLimit': b['budgetLimit'],
                'isOverBudget': exp['amount'] > b['budgetLimit']
            })
    return results`
    },
    conceptTutorial: {
      title: 'Relational Database JOINs Demystified',
      subtitle: 'Primary Keys, Foreign Keys, and Table Combinations',
      whyThisMatters: 'Relational databases power almost every backend in the world. Understanding foreign key relationships and JOIN mechanics is essential for backend engineering.',
      plainEnglishExplanation: `In a database, we don't store everything in one messy table.
- Table 1 (**Expenses**) stores transactions: \`{ id: 1, categoryId: 10, amount: 25 }\`.
- Table 2 (**Budgets**) stores category rules: \`{ categoryId: 10, name: "Food", limit: 200 }\`.

The **Foreign Key** is \`categoryId\`. It tells us which budget belongs to which expense.
An **INNER JOIN** connects rows where \`expenses.categoryId === budgets.categoryId\`.`,
      visualDiagramSnippet: `[Expenses Table]       [Budgets Table]
| id | categoryId |   | categoryId | categoryName |
| 1  | 10         | ⟷ | 10         | Food         |
        ↓ Combined Result Row
{ expenseId: 1, categoryName: "Food", amount: ..., isOverBudget: ... }`,
      stepByStepGuide: [
        {
          stepNumber: 1,
          title: 'Index the right table (Hash Join)',
          description: 'Build a Map of `categoryId -> budget` for instant lookup.',
          codeExample: 'const budgetMap = new Map();\nfor (const b of budgets) budgetMap.set(b.categoryId, b);'
        },
        {
          stepNumber: 2,
          title: 'Iterate over left table',
          description: 'For each expense, check if matching category exists in Map.',
          codeExample: 'if (budgetMap.has(exp.categoryId)) { ... }'
        },
        {
          stepNumber: 3,
          title: 'Assemble joined object',
          description: 'Combine attributes and evaluate `isOverBudget = amount > budgetLimit`.',
          codeExample: 'results.push({ expenseId: exp.id, categoryName: b.categoryName, isOverBudget: exp.amount > b.budgetLimit });'
        }
      ],
      commonBeginnerPitfalls: [
        'Including expenses whose categoryId does not exist in budgets (that would be a LEFT JOIN with NULLs, not an INNER JOIN).',
        'Comparing string IDs with number IDs without converting types.'
      ]
    },
    editorial: {
      bruteForceApproach: {
        name: 'Nested Loop Join (O(N * M))',
        description: 'For every expense, scan the entire budgets array with array.find().',
        timeComplexity: 'O(E * B) where E is expenses count and B is budgets count',
        spaceComplexity: 'O(1)'
      },
      optimalApproach: {
        name: 'Hash Join Algorithm (O(E + B))',
        description: 'Index budgets into a Hash Map in O(B), then join in a single pass of O(E).',
        timeComplexity: 'O(E + B) - Linear in total records',
        spaceComplexity: 'O(B) - Hash table index for budgets',
        code: `function joinExpensesWithBudgets(expenses, budgets) {
  const map = new Map(budgets.map(b => [b.categoryId, b]));
  return expenses
    .filter(e => map.has(e.categoryId))
    .map(e => {
      const b = map.get(e.categoryId);
      return {
        expenseId: e.id,
        categoryName: b.categoryName,
        amount: e.amount,
        budgetLimit: b.budgetLimit,
        isOverBudget: e.amount > b.budgetLimit
      };
    });
}`
      },
      keyTakeaways: [
        'Modern database engines (PostgreSQL, SQLite) use Hash Joins under the hood for fast relational queries.'
      ]
    },
    sampleTestCases: [
      {
        id: 'tc_sj_1',
        inputDisplay: 'expenses = [{id: 1, categoryId: 10, amount: 250}], budgets = [{categoryId: 10, categoryName: "Food", budgetLimit: 200}]',
        expectedOutputDisplay: '[{expenseId: 1, categoryName: "Food", amount: 250, budgetLimit: 200, isOverBudget: true}]',
        testFunctionCode: `const res = joinExpensesWithBudgets([{id: 1, categoryId: 10, amount: 250}], [{categoryId: 10, categoryName: "Food", budgetLimit: 200}]);
assert(res.length === 1 && res[0].isOverBudget === true && res[0].categoryName === "Food", 'Successfully joined and flagged over-budget');`
      }
    ],
    hiddenTestCases: [
      {
        id: 'tc_sj_2',
        inputDisplay: 'Unmatched expense category (categoryId = 999 not in budgets)',
        expectedOutputDisplay: '[]',
        testFunctionCode: `const res = joinExpensesWithBudgets([{id: 2, categoryId: 999, amount: 50}], [{categoryId: 10, categoryName: "Food", budgetLimit: 200}]);
assert(res.length === 0, 'Correctly excluded unmatched record (INNER JOIN)');`
      }
    ],
    hints: [
      'Index your `budgets` array into a Map with `b.categoryId` as the key.',
      'Only add records to your output if `budgetMap.has(exp.categoryId)`.'
    ]
  }
];
