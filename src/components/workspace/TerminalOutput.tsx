import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Terminal, Trash2, CheckCircle2, XCircle, Play, ShieldAlert } from 'lucide-react';

export const TerminalOutput: React.FC = () => {
  const { terminalLogs, clearTerminal, isExecuting, isRunningTests } = useWorkspace();

  return (
    <div className="h-48 md:h-56 bg-slate-950 border-t border-slate-800/80 flex flex-col font-mono text-xs select-none">
      {/* Header */}
      <div className="px-3 py-1.5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-brand-400" />
          <span className="font-semibold text-[11px] text-slate-300">OUTPUT & TEST RUNNER CONSOLE</span>
          {(isExecuting || isRunningTests) && (
            <span className="inline-flex items-center space-x-1 text-[10px] text-amber-400 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Executing...</span>
            </span>
          )}
        </div>

        <button
          onClick={clearTerminal}
          className="p-1 hover:bg-slate-800 text-slate-500 hover:text-slate-300 rounded transition-colors"
          title="Clear console"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Logs View */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 select-text">
        {terminalLogs.length === 0 ? (
          <span className="text-slate-600 italic">No output. Run code or tests to view execution results.</span>
        ) : (
          terminalLogs.map((log) => {
            if (log.type === 'test-pass') {
              return (
                <div key={log.id} className="text-emerald-400 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{log.text}</span>
                </div>
              );
            }
            if (log.type === 'test-fail') {
              return (
                <div key={log.id} className="text-rose-400 flex items-center space-x-1.5">
                  <XCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{log.text}</span>
                </div>
              );
            }
            if (log.type === 'stderr') {
              return (
                <div key={log.id} className="text-rose-400">
                  {log.text}
                </div>
              );
            }
            if (log.type === 'system') {
              return (
                <div key={log.id} className="text-slate-500">
                  {log.text}
                </div>
              );
            }
            return (
              <div key={log.id} className="text-slate-200">
                {log.text}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
