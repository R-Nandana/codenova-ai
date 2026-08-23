import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  GitBranch,
  Sparkles,
  Award,
  ArrowRight,
  FileCode2,
  RotateCcw
} from 'lucide-react';

export const ProveView: React.FC = () => {
  const { activeProject, setShowUnderstandingModal, skillProfile, user, setActiveTab } = useAppState();

  const currentMilestone = activeProject.milestones[0];

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">LAYER 3 — PROVE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Understanding Verification Hub</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Prove What You Built
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            CodeNova verifies genuine comprehension through <strong className="text-slate-200">Architectural Explanation</strong>, <strong className="text-slate-200">Live Code Modification</strong>, and <strong className="text-slate-200">Independent Reimplementation</strong>.
          </p>
        </div>

        <button
          onClick={() => setShowUnderstandingModal(true)}
          className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-emerald-600/20 transition-all"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Launch Verification Engine</span>
        </button>
      </div>

      {/* 3-Pillar Verification Workflow Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-xs">
            1
          </div>
          <h3 className="text-sm font-bold text-white">Code Explanation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Answer questions on data structures, error handling, time complexity, and architectural modularity.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-xs">
            2
          </div>
          <h3 className="text-sm font-bold text-white">Live Modification</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Implement live business constraints in your code and prove defensive test regression safety.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400 font-bold text-xs">
            3
          </div>
          <h3 className="text-sm font-bold text-white">Independent Reimplementation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Reproduce simplified core algorithms in a scratchpad without referencing earlier files.
          </p>
        </div>
      </div>

      {/* Project Status Card */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Active Target Project</span>
            <h2 className="text-xl font-bold text-white mt-1">{activeProject.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{currentMilestone?.title}</p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="px-3 py-1.5 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-800 text-xs font-bold flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Understanding: Strong</span>
            </span>
          </div>
        </div>

        {/* Verification Audit Breakdown */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Demonstrated Verification Evidence
          </h3>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300 space-y-0.5">
                <span className="font-bold text-white block">Hash Map O(1) Data Aggregation Reasoning</span>
                <p className="text-slate-400">Articulated why dictionary key accumulation scales in O(N) linear time compared to repeated filtering.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300 space-y-0.5">
                <span className="font-bold text-white block">Single Transaction Budget Limit Modification</span>
                <p className="text-slate-400">Successfully added defensive 50,000 threshold and verified automated assertions.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300 space-y-0.5">
                <span className="font-bold text-white block">Independent Category Aggregator Reimplementation</span>
                <p className="text-slate-400">Passed isolated scratchpad test verifying retention of collection transformations.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Next Step Action */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('workspace')}
            className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            ← Return to Code Workspace
          </button>

          <button
            onClick={() => setActiveTab('interview')}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors"
          >
            <span>Proceed to Project Mock Interview</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
