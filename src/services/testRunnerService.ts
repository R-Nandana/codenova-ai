import { WorkspaceFile, TestCase } from '../types/projects';
import { TerminalOutput } from '../types/workspace';

export interface TestSuiteResult {
  totalTests: number;
  passedCount: number;
  failedCount: number;
  results: {
    name: string;
    passed: boolean;
    details: string;
  }[];
  logs: TerminalOutput[];
}

export class TestRunnerService {
  /**
   * Runs the automated test suite against the learner's workspace code.
   */
  static async runTests(
    files: Record<string, WorkspaceFile>,
    testFilePath: string = '/src/tests.js'
  ): Promise<TestSuiteResult> {
    const logs: TerminalOutput[] = [];
    const addLog = (type: 'system' | 'test-pass' | 'test-fail' | 'stderr', text: string) => {
      logs.push({
        id: 'test_log_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
        type,
        text,
        timestamp: new Date().toLocaleTimeString()
      });
    };

    addLog('system', `🧪 Running CodeNova Automated Test Suite: ${testFilePath}`);

    const mainFile = files['/src/expense_tracker.js'] || Object.values(files)[0];
    const testFile = files[testFilePath] || files['/src/tests.js'];

    if (!mainFile || !testFile) {
      addLog('stderr', 'Missing main application or test file in workspace.');
      return {
        totalTests: 0,
        passedCount: 0,
        failedCount: 0,
        results: [],
        logs
      };
    }

    try {
      // 1. Evaluate Main Class
      const mainExports: any = {};
      const mainModule = { exports: mainExports };
      const mainFn = new Function('module', 'exports', mainFile.content);
      mainFn(mainModule, mainExports);

      const ExpenseTrackerClass = mainExports.ExpenseTracker || mainModule.exports.ExpenseTracker;
      if (!ExpenseTrackerClass) {
        throw new Error('ExpenseTracker class was not exported from /src/expense_tracker.js');
      }

      // 2. Evaluate Test Runner function
      const testExports: any = {};
      const testModule = { exports: testExports };
      const testFn = new Function('module', 'exports', testFile.content);
      testFn(testModule, testExports);

      const runUnitTests = testExports.runUnitTests || testModule.exports.runUnitTests;
      if (typeof runUnitTests !== 'function') {
        throw new Error('runUnitTests function was not exported from /src/tests.js');
      }

      // 3. Execute tests
      const rawResults = runUnitTests(ExpenseTrackerClass);
      
      let passedCount = 0;
      let failedCount = 0;

      rawResults.forEach((res: any) => {
        if (res.passed) {
          passedCount++;
          addLog('test-pass', `✓ PASS: ${res.name} ${res.details ? `(${res.details})` : ''}`);
        } else {
          failedCount++;
          addLog('test-fail', `✗ FAIL: ${res.name} - ${res.details}`);
        }
      });

      addLog('system', `📊 Test Results: ${passedCount} passed, ${failedCount} failed (${rawResults.length} total)`);

      return {
        totalTests: rawResults.length,
        passedCount,
        failedCount,
        results: rawResults,
        logs
      };

    } catch (err: any) {
      addLog('stderr', `Test Suite Execution Error: ${err.message}`);
      return {
        totalTests: 0,
        passedCount: 0,
        failedCount: 1,
        results: [{ name: 'Test Suite Compilation & Setup', passed: false, details: err.message }],
        logs
      };
    }
  }
}
