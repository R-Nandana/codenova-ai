import { WorkspaceFile } from '../types/projects';
import { TerminalOutput } from '../types/workspace';

export interface TestSuiteResult {
  totalTests: number;
  passedCount: number;
  failedCount: number;
  results: { name: string; passed: boolean; details: string }[];
  logs: TerminalOutput[];
}

/** Tests need the same isolated execution boundary as user code. */
export class TestRunnerService {
  static async runTests(
    _files: Record<string, WorkspaceFile>,
    _testFilePath = '/src/tests.js'
  ): Promise<TestSuiteResult> {
    const message = 'Test execution is unavailable. Configure an isolated code runner before running workspace tests.';
    return {
      totalTests: 0,
      passedCount: 0,
      failedCount: 0,
      results: [],
      logs: [{
        id: `tests_unavailable_${Date.now()}`,
        type: 'system',
        text: message,
        timestamp: new Date().toLocaleTimeString()
      }]
    };
  }
}
