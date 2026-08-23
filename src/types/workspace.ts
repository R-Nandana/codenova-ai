import { WorkspaceFile } from './projects';

export interface TerminalOutput {
  id: string;
  type: 'stdout' | 'stderr' | 'system' | 'test-pass' | 'test-fail';
  text: string;
  timestamp: string;
}

export interface ExecutionResult {
  success: boolean;
  output: string;
  error?: string;
  executionTimeMs: number;
  logs: TerminalOutput[];
}

export interface WorkspaceState {
  files: Record<string, WorkspaceFile>;
  activeFilePath: string;
  openFilePaths: string[];
  isExecuting: boolean;
  isRunningTests: boolean;
  terminalLogs: TerminalOutput[];
  selectedTaskId: string | null;
}
