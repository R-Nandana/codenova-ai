import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import {
  FileCode2,
  FolderTree,
  FileJson,
  FileText,
  Plus,
  Trash2
} from 'lucide-react';

export const FileExplorer: React.FC = () => {
  const { workspaceFiles } = useAppState();
  const { activeFilePath, openFile } = useWorkspace();

  const fileList = Object.values(workspaceFiles);

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.js') || fileName.endsWith('.ts')) {
      return <FileCode2 className="w-4 h-4 text-brand-400" />;
    }
    if (fileName.endsWith('.json')) {
      return <FileJson className="w-4 h-4 text-amber-400" />;
    }
    return <FileText className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="w-60 bg-slate-950/80 border-r border-slate-800/80 flex flex-col h-full select-none">
      {/* Header */}
      <div className="p-3 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
          <FolderTree className="w-4 h-4 text-brand-400" />
          <span>PROJECT FILES</span>
        </div>
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          src/
        </div>

        {fileList.map((file) => {
          const isActive = file.path === activeFilePath;
          return (
            <div
              key={file.path}
              onClick={() => openFile(file.path)}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                isActive
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center space-x-2 truncate">
                {getFileIcon(file.name)}
                <span className="truncate">{file.name}</span>
              </div>

              {file.name === 'tests.js' && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-950/60 text-blue-300 border border-blue-800">
                  Tests
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
