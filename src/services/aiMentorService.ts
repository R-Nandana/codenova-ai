import { AssistanceLevel, MentorMessage, ASSISTANCE_TIERS } from '../types/mentor';
import { ProjectTask } from '../types/projects';

export class AIMentorService {
  /**
   * Generates hierarchical, pedagogical assistance responses based on selected level and task context.
   */
  static generateResponse(
    task: ProjectTask,
    level: AssistanceLevel,
    userQuery: string,
    currentCode: string
  ): MentorMessage {
    const tier = ASSISTANCE_TIERS[level];
    let responseText = '';
    let codeSnippet: string | undefined = undefined;
    let conceptReferences: string[] = task.requiredConcepts || [];
    let followUpPrompt: string | undefined = undefined;

    switch (level) {
      case 1: // Hint
        responseText = `💡 **Hint for "${task.title}"**:\n\nThink about what conditions make input invalid. Before mutating your collection, what boundary checks should happen at the very top of your function? Check for empty strings, null values, and numbers ≤ 0.`;
        followUpPrompt = 'What validation conditions have you written in your method so far?';
        break;

      case 2: // Concept Explanation
        responseText = `📚 **Concept: Defensive Programming & Exceptions**\n\nDefensive programming is the practice of validating all external inputs immediately at the boundary of a component. In JavaScript/Python, throwing a descriptive \`Error\` prevents the system from entering an inconsistent corrupted state (e.g. negative balances or NaN arithmetic).`;
        conceptReferences = ['Exceptions', 'Type Coercion', 'Boundary Guards'];
        followUpPrompt = 'How does throwing an error differ from silently returning null in a financial tracker?';
        break;

      case 3: // Approach
        responseText = `🗺️ **Algorithmic Approach**:\n\n1. Receive \`description\`, \`amount\`, and \`category\`.\n2. Sanitize \`description\` using \`.trim()\`. If empty, throw an Error.\n3. Cast \`amount\` with \`Number(amount)\`. Check \`isNaN()\` and whether \`amount <= 0\`.\n4. Create a standardized expense object with unique \`id\` and ISO timestamp.\n5. Append to \`this.expenses\` array and return the created record.`;
        followUpPrompt = 'Which step in this sequence feels most tricky to implement?';
        break;

      case 4: // Pseudocode
        responseText = `📝 **Structured Pseudocode**:\n\n\`\`\`text\nFUNCTION addExpense(description, amount, category):\n  IF description is empty OR not a string THEN:\n     THROW Error("Description must be non-empty")\n  END IF\n\n  numericAmount = CONVERT_TO_NUMBER(amount)\n  IF numericAmount IS NOT A NUMBER OR numericAmount <= 0 THEN:\n     THROW Error("Amount must be positive number")\n  END IF\n\n  expenseRecord = CREATE_OBJECT(id, description, amount, category, timestamp)\n  APPEND expenseRecord TO this.expenses\n  RETURN expenseRecord\nEND FUNCTION\n\`\`\``;
        followUpPrompt = 'Can you translate this logic into your `expense_tracker.js` file?';
        break;

      case 5: // Implementation Guidance
        responseText = `🛠️ **Implementation Guidance**:\n\nIn JavaScript, write:\n- \`typeof description !== 'string' || description.trim().length === 0\`\n- \`const num = Number(amount);\nif (isNaN(num) || num <= 0) throw new Error("Invalid amount");\`\n- Format to 2 decimal places using \`Math.round(num * 100) / 100\` before storing.`;
        followUpPrompt = 'Try running the automated test suite after inserting these guards.';
        break;

      case 6: // Detailed Example / Concrete Help
        responseText = `🔍 **Dissection & Concrete Example**:\n\nHere is how the defensive validation block is structured:\n\n\`\`\`javascript\nif (!description || typeof description !== 'string' || description.trim().length === 0) {\n  throw new Error("Invalid description: Must be a non-empty string.");\n}\n\nconst numAmount = Number(amount);\nif (isNaN(numAmount) || numAmount <= 0) {\n  throw new Error("Invalid amount: Expense amount must be a positive number greater than zero.");\n}\n\`\`\`\n\n⚠️ **Understanding Verification**: Notice how \`Number(amount)\` handles numeric string inputs like \`"15.50"\` safely, while \`isNaN()\` catches non-convertible text.`;
        codeSnippet = `if (isNaN(Number(amount)) || Number(amount) <= 0) {\n  throw new Error("Invalid amount");\n}`;
        followUpPrompt = 'Can you explain why we check `isNaN` in addition to checking `amount <= 0`?';
        break;
    }

    return {
      id: 'mentor_' + Date.now(),
      sender: 'mentor',
      text: responseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      assistanceLevel: level,
      codeSnippet,
      conceptReferences,
      followUpPrompt,
      isSocraticQuestion: true
    };
  }
}
