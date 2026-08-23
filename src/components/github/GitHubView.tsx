import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  FolderGit2,
  GitBranch,
  GitCommit,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  FileCode2,
  Lock,
  Plus,
  Edit3,
  Trash2
} from 'lucide-react';

export const GitHubView: React.FC = () => {
  const { githubState, pushGitHubMilestone, activeProject } = useAppState();
  const [commitMsg, setCommitMsg] = useState<string>(githubState.suggestedCommitMessage);
  const [isPushing, setIsPushing] = useState<boolean>(false);
  const [justPushed, setJustPushed] = useState<boolean>(false);

  const handleApproveAndPush = () => {
    setIsPushing(true);
    setTimeout(() => {
      pushGitHubMilestone(commitMsg);
      setIsPushing(false);
      setJustPushed(true);
      setTimeout(() => setJustPushed(false), 4000);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">PHASE 2 — GITHUB INTEGRATION</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Safe, Learner-Approved Publishing</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            GitHub Milestone Review & Publish
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            CodeNova never silently pushes code or generates artificial commits. You review every change and approve semantic milestone commits.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-slate-300 font-mono">@{githubState.username}</span>
        </div>
      </div>

      {/* Permissions Transparency Alert (Section 35) */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
          <Lock className="w-4 h-4 text-brand-400" />
          <span>OAuth Permission & Security Guarantee</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <span className="font-semibold text-emerald-400 block">✓ What CodeNova Can Access:</span>
            {githubState.permissionsExplanation.canAccess.map((item, idx) => (
              <p key={idx} className="text-slate-400 flex items-start space-x-1.5">
                <span className="text-emerald-500">•</span>
                <span>{item}</span>
              </p>
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="font-semibold text-rose-400 block">✗ What CodeNova NEVER Touches:</span>
            {githubState.permissionsExplanation.cannotAccess.map((item, idx) => (
              <p key={idx} className="text-slate-400 flex items-start space-x-1.5">
                <span className="text-rose-500">•</span>
                <span>{item}</span>
              </p>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-800/80">
          {githubState.permissionsExplanation.howToRevoke}
        </p>
      </div>

      {/* Main Review Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Pending Change Review (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <FileCode2 className="w-4 h-4 text-brand-400" />
                <span>Pending Milestone File Changes ({githubState.pendingDiffs.length})</span>
              </h2>
              <span className="text-xs text-emerald-400 font-mono">5 / 5 Tests Passing</span>
            </div>

            {githubState.pendingDiffs.length === 0 ? (
              <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-slate-800/80">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <p className="text-sm font-bold text-white">All Milestone Changes Published</p>
                <p className="text-xs text-slate-400 mt-1">Repository branch "{githubState.currentBranch}" is completely up to date.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {githubState.pendingDiffs.map((diff, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-200">{diff.filePath}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                        diff.status === 'added' ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800' : 'bg-blue-950/60 text-blue-300 border border-blue-800'
                      }`}>
                        {diff.status.toUpperCase()} (+{diff.additions}, -{diff.deletions})
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{diff.diffSummary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Semantic Commit Suggester & Approval (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <GitCommit className="w-4 h-4 text-brand-400" />
              <span>Semantic Commit Approval</span>
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Commit Message Draft</label>
              <textarea
                value={commitMsg}
                onChange={(e) => setCommitMsg(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 outline-none focus:border-brand-500"
              />
              <span className="text-[10px] text-slate-500">Encourages meaningful conventional commit messages representing real milestones.</span>
            </div>

            {justPushed && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800 text-emerald-300 text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Successfully pushed commit to GitHub with verified test suite badge!</span>
              </div>
            )}

            <button
              onClick={handleApproveAndPush}
              disabled={isPushing || githubState.pendingDiffs.length === 0}
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-brand-600/20 transition-all"
            >
              <GitBranch className="w-4 h-4" />
              <span>{isPushing ? 'Pushing Commit...' : 'Approve & Push to GitHub'}</span>
            </button>
          </div>

          {/* Commit History */}
          <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Milestone Commit History</h3>
            <div className="space-y-2">
              {githubState.commitHistory.map((cm) => (
                <div key={cm.id} className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-brand-400">{cm.sha}</span>
                    <span className="text-[10px] text-slate-500">{cm.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300">{cm.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
