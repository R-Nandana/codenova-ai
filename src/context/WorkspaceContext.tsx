import React, { createContext, useContext, useState } from 'react';
import { TerminalOutput, ExecutionResult } from '../types/workspace';
import { TestSuiteResult } from '../services/testRunnerService';
import { CodeExecutionService } from '../services/codeExecutionService';
import { TestRunnerService } from '../services/testRunnerService';
import { useAppState } from './AppStateContext';

interface WorkspaceContextType {
  activeFilePath: string;
  setActiveFilePath: (path: string) => void;
  openFilePaths: string[];
  openFile: (path: string) => void;
  closeFile: (path: string) => void;
  terminalLogs: TerminalOutput[];
  clearTerminal: () => void;
  isExecuting: boolean;
  isRunningTests: boolean;
  lastExecutionResult: ExecutionResult | null;
  lastTestResult: TestSuiteResult | null;
  runActiveCode: () => Promise<void>;
  runProjectTests: () => Promise<TestSuiteResult>;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { workspaceFiles } = useAppState();
  const [activeFilePath, setActiveFilePath] = useState<string>('/src/expense_tracker.js');
  const [openFilePaths, setOpenFilePaths] = useState<string[]>([
    '/src/expense_tracker.js',
    '/src/database.js',
    '/src/tests.js'
  ]);
  const [terminalLogs, setTerminalLogs] = useState<TerminalOutput[]>([
    {
      id: 'init_log',
      type: 'system',
      text: '🚀 CodeNova Sandbox Environment Ready. Edit code, execute, or run automated test suites.',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [isRunningTests, setIsRunningTests] = useState<boolean>(false);
  const [lastExecutionResult, setLastExecutionResult] = useState<ExecutionResult | null>(null);
  const [lastTestResult, setLastTestResult] = useState<TestSuiteResult | null>(null);

  const openFile = (path: string) => {
    if (!openFilePaths.includes(path)) {
      setOpenFilePaths(prev => [...prev, path]);
    }
    setActiveFilePath(path);
  };

  const closeFile = (path: string) => {
    const updated = openFilePaths.filter(p => p !== path);
    setOpenFilePaths(updated);
    if (activeFilePath === path && updated.length > 0) {
      setActiveFilePath(updated[updated.length - 1]);
    }
  };

  const clearTerminal = () => {
    setTerminalLogs([]);
  };

  const runActiveCode = async () => {
    setIsExecuting(true);
    try {
      const result = await CodeExecutionService.runCode(workspaceFiles, activeFilePath);
      setLastExecutionResult(result);
      setTerminalLogs(prev => [...prev, ...result.logs]);
    } finally {
      setIsExecuting(false);
    }
  };

  const runProjectTests = async (): Promise<TestSuiteResult> => {
    setIsRunningTests(true);
    try {
      const result = await TestRunnerService.runTests(workspaceFiles, '/src/tests.js');
      setLastTestResult(result);
      setTerminalLogs(prev => [...prev, ...result.logs]);
      return result;
    } finally {
      setIsRunningTests(false);
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{
        activeFilePath,
        setActiveFilePath,
        openFilePaths,
        openFile,
        closeFile,
        terminalLogs,
        clearTerminal,
        isExecuting,
        isRunningTests,
        lastExecutionResult,
        lastTestResult,
        runActiveCode,
        runProjectTests
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};
