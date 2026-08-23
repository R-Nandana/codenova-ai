import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { FileCode2, X, Play, ShieldCheck, CheckCircle2, RotateCcw } from 'lucide-react';

export const CodeEditor: React.FC = () => {
  const { workspaceFiles, updateFileContent } = useAppState();
  const { activeFilePath, setActiveFilePath, openFilePaths, closeFile } = useWorkspace();

  const currentFile = workspaceFiles[activeFilePath];

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateFileContent(activeFilePath, e.target.value);
  };

  const lineCount = currentFile ? currentFile.content.split('\n').length : 1;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 15) }, (_, i) => i + 1);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0E131F] overflow-hidden">
      {/* Editor Tab Bar */}
      <div className="flex items-center justify-between bg-slate-950/90 border-b border-slate-800/80 px-2 overflow-x-auto">
        <div className="flex items-center space-x-1">
          {openFilePaths.map((path) => {
            const file = workspaceFiles[path];
            if (!file) return null;
            const isActive = path === activeFilePath;

            return (
              <div
                key={path}
                onClick={() => setActiveFilePath(path)}
                className={`flex items-center space-x-2 px-3 py-2 text-xs font-mono cursor-pointer border-t-2 transition-colors ${
                  isActive
                    ? 'bg-[#0E131F] text-slate-200 border-brand-500 font-semibold'
                    : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:bg-slate-900/40'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-brand-400" />
                <span>{file.name}</span>
                {openFilePaths.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      closeFile(path);
                    }}
                    className="p-0.5 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center space-x-2 py-1.5 pr-2">
          <span className="text-[11px] font-mono text-slate-500">
            {currentFile?.language?.toUpperCase()} • UTF-8
          </span>
        </div>
      </div>

      {/* Code Text Area with Line Numbers */}
      <div className="flex-1 relative flex overflow-hidden font-mono text-xs">
        {/* Line Numbers Gutter */}
        <div className="w-12 bg-slate-950/40 border-r border-slate-800/60 text-slate-600 text-right pr-3 pt-3 select-none leading-relaxed">
          {lineNumbers.map((n) => (
            <div key={n} className="h-5">
              {n}
            </div>
          ))}
        </div>

        {/* Editor Area */}
        <div className="flex-1 relative h-full">
          <textarea
            value={currentFile?.content || ''}
            onChange={handleTextChange}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className="w-full h-full p-3 bg-transparent text-slate-100 font-mono text-xs leading-relaxed outline-none resize-none focus:ring-0 whitespace-pre overflow-auto"
            style={{
              tabSize: 2,
              lineHeight: '1.25rem'
            }}
          />
        </div>
      </div>
    </div>
  );
};
