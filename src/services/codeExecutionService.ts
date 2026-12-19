import { ExecutionResult } from '../types/workspace';
import { WorkspaceFile } from '../types/projects';

/**
 * Code execution is intentionally unavailable until an isolated runner is configured.
 * Browser-side evaluation is not a security boundary, so learner code must never be
 * passed to eval, Function, or the application server.
 */
export class CodeExecutionService {
  static async runCode(
    _files: Record<string, WorkspaceFile>,
    _entryFilePath: string
  ): Promise<ExecutionResult> {
    const message = 'Code execution is unavailable. Configure an isolated code runner before running learner code.';
    const timestamp = new Date().toLocaleTimeString();

    return {
      success: false,
      output: message,
      error: 'ISOLATED_RUNNER_NOT_CONFIGURED',
      executionTimeMs: 0,
      logs: [{
        id: `runner_unavailable_${Date.now()}`,
        type: 'system',
        text: message,
        timestamp
      }]
    };
  }
}
