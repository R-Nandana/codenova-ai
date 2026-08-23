import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { FileExplorer } from './FileExplorer';
import { CodeEditor } from './CodeEditor';
import { TerminalOutput } from './TerminalOutput';
import { AIMentorPanel } from './AIMentorPanel';
import {
  Play,
  FlaskConical,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  GitCommit
} from 'lucide-react';

export const CodeWorkspace: React.FC = () => {
  const {
    activeProject,
    activeMilestoneId,
    activeTaskId,
    updateTaskStatus,
    setShowUnderstandingModal,
    setActiveTab
  } = useAppState();

  const { runActiveCode, runProjectTests, isExecuting, isRunningTests, activeFilePath } = useWorkspace();

  const currentMilestone = activeProject.milestones.find(m => m.id === activeMilestoneId) || activeProject.milestones[0];
  const currentTask = currentMilestone?.tasks.find(t => t.id === activeTaskId) || currentMilestone?.tasks[0];

  const handleTestAndValidate = async () => {
    const testResult = await runProjectTests();
    if (testResult.failedCount === 0 && testResult.passedCount > 0 && currentTask) {
      updateTaskStatus(currentTask.id, 'COMPLETED');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-950 overflow-hidden">
      {/* Top Workspace Action & Task Context Bar */}
      <div className="h-14 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between shrink-0">
        {/* Left: Milestone & Task Context */}
        <div className="flex items-center space-x-3 truncate">
          <span className="text-xs font-bold text-brand-400 font-mono uppercase truncate hidden sm:inline">
            {activeProject.title}
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center space-x-1.5 text-xs text-slate-300 truncate">
            <span className="font-semibold text-white truncate">{currentMilestone?.title}</span>
            {currentTask && (
              <span className="text-slate-400 truncate hidden md:inline">
                → {currentTask.title}
              </span>
            )}
          </div>
        </div>

        {/* Right: Actions (Run, Test, Prove Understanding) */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={runActiveCode}
            disabled={isExecuting}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors disabled:opacity-50"
            title="Execute current open file"
          >
            <Play className="w-3.5 h-3.5 text-emerald-400" />
            <span>Run File</span>
          </button>

          <button
            onClick={handleTestAndValidate}
            disabled={isRunningTests}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-sm disabled:opacity-50"
            title="Run automated test suite"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Run Tests</span>
          </button>

          <button
            onClick={() => setShowUnderstandingModal(true)}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-md shadow-emerald-600/20"
            title="Launch Understanding Verification Engine"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Prove Understanding</span>
          </button>
        </div>
      </div>

      {/* Main Workspace 3-Column Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* 1. File Explorer */}
        <FileExplorer />

        {/* 2. Center: Editor + Terminal Split */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <CodeEditor />
          <TerminalOutput />
        </div>

        {/* 3. Right: 6-Tier AI Mentor Panel */}
        <AIMentorPanel />
      </div>
    </div>
  );
};
