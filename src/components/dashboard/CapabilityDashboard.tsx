import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  BookOpen,
  Terminal,
  Award,
  Layers,
  HelpCircle
} from 'lucide-react';
import { SkillLevel } from '../../types/skills';

export const CapabilityDashboard: React.FC = () => {
  const {
    user,
    skillProfile,
    activeProject,
    activeGaps,
    setActiveTab,
    setShowRemediationDrawer,
    setSelectedGapForRemediation,
    setShowUnderstandingModal
  } = useAppState();

  const skillEntries = Object.values(skillProfile.skills);

  const getLevelBadgeClass = (level: SkillLevel) => {
    switch (level) {
      case 'Proficient':
        return 'bg-purple-950/60 text-purple-300 border-purple-800';
      case 'Strong':
        return 'bg-emerald-950/60 text-emerald-300 border-emerald-800';
      case 'Developing':
        return 'bg-blue-950/60 text-blue-300 border-blue-800';
      case 'Beginner':
        return 'bg-amber-950/60 text-amber-300 border-amber-800';
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Capability Gain Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-950/80 via-slate-900 to-indigo-950/60 border border-brand-500/30 p-6 md:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>North-Star Metric: Demonstrated Capability Gain</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Welcome back, {user.name}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              CodeNova focuses on <strong className="text-white">what you can explain, modify, and prove</strong>, not lines of code or vanity commit streaks.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center space-x-1.5 text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span><strong className="text-white">{user.verifiedConceptsCount}</strong> Verified Concepts</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <ShieldCheck className="w-4 h-4 text-brand-400" />
                <span><strong className="text-white">100%</strong> Evidence-Backed Skills</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <Award className="w-4 h-4 text-amber-400" />
                <span><strong className="text-white">{user.knowledgeGapsResolvedCount}</strong> Knowledge Gaps Resolved</span>
              </div>
            </div>
          </div>

          {/* Action Callout */}
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl flex flex-col justify-between min-w-[280px]">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recommended Next Step</p>
              {activeGaps.length > 0 ? (
                <div className="mt-2">
                  <p className="text-sm font-bold text-amber-300">Reinforce {activeGaps[0].conceptName}</p>
                  <p className="text-xs text-slate-400 mt-1">Targeted mini-lesson & practice challenge to resolve active gap.</p>
                </div>
              ) : (
                <div className="mt-2">
                  <p className="text-sm font-bold text-emerald-300">Verify Milestone Understanding</p>
                  <p className="text-xs text-slate-400 mt-1">Take the modification and reimplementation challenge for {activeProject.title}.</p>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                if (activeGaps.length > 0) {
                  setSelectedGapForRemediation(activeGaps[0]);
                  setShowRemediationDrawer(true);
                } else {
                  setShowUnderstandingModal(true);
                }
              }}
              className="mt-4 w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-colors shadow-md shadow-brand-600/30"
            >
              <span>{activeGaps.length > 0 ? 'Start Remediation (10 min)' : 'Prove Understanding'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Current Project & Skill Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Current Active Project */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Project Card */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Current Project</span>
                  <h2 className="text-lg font-bold text-white">{activeProject.title}</h2>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                {activeProject.difficulty}
              </span>
            </div>

            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              {activeProject.tagline}
            </p>

            {/* Quality & Verification Dimensions (Section 33) */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[11px] text-slate-400 block font-medium">Functionality</span>
                <span className="text-base font-bold text-emerald-400 mt-1 block">94%</span>
                <span className="text-[10px] text-slate-500">Core logic verified</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[11px] text-slate-400 block font-medium">Automated Tests</span>
                <span className="text-base font-bold text-blue-400 mt-1 block">5 / 5 Passed</span>
                <span className="text-[10px] text-slate-500">Unit assertions</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[11px] text-slate-400 block font-medium">Understanding</span>
                <span className="text-base font-bold text-brand-400 mt-1 block">Strong</span>
                <span className="text-[10px] text-slate-500">Evidence verified</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[11px] text-slate-400 block font-medium">Documentation</span>
                <span className="text-base font-bold text-purple-400 mt-1 block">85%</span>
                <span className="text-[10px] text-slate-500">Architecture reviewed</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveTab('workspace')}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center space-x-2 transition-colors border border-slate-700"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Open Workspace</span>
                </button>
                <button
                  onClick={() => setShowUnderstandingModal(true)}
                  className="px-4 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center space-x-2 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verify Understanding</span>
                </button>
              </div>

              <button
                onClick={() => setActiveTab('catalog')}
                className="text-xs text-slate-400 hover:text-brand-400 flex items-center space-x-1 font-medium transition-colors"
              >
                <span>Browse other projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Capability Gain Comparison Timeline (Before vs Current) */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-brand-400" />
                <h3 className="text-base font-bold text-white">Demonstrated Capability Gain</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Evidence-Based Timeline</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.historyCapabilityGain.map((history, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    idx === user.historyCapabilityGain.length - 1
                      ? 'bg-brand-950/20 border-brand-500/40 shadow-inner'
                      : 'bg-slate-950/40 border-slate-800/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-200">{history.period}</span>
                    {idx === user.historyCapabilityGain.length - 1 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30 font-semibold">
                        CURRENT
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-xs">
                    {Object.entries(history.skills).map(([sKey, sLvl]) => {
                      const skillObj = skillProfile.skills[sKey];
                      return (
                        <div key={sKey} className="flex items-center justify-between">
                          <span className="text-slate-400">{skillObj?.name || sKey}</span>
                          <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${getLevelBadgeClass(sLvl)}`}>
                            {sLvl}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Evidence-Based Skill Profile & Knowledge Gaps */}
        <div className="space-y-6">
          {/* Active Knowledge Gaps */}
          {activeGaps.length > 0 && (
            <div className="bg-amber-950/30 border border-amber-800/60 rounded-xl p-5 shadow-lg">
              <div className="flex items-center space-x-2 text-amber-400 mb-3">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-sm font-bold">Active Knowledge Gap Detected</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                CodeNova detected a concept requiring reinforcement during your recent activity:
              </p>

              <div className="mt-3 bg-slate-900/80 p-3 rounded-lg border border-amber-900/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{activeGaps[0].conceptName}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Needs Practice
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  {activeGaps[0].evidenceDetails[0]}
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedGapForRemediation(activeGaps[0]);
                  setShowRemediationDrawer(true);
                }}
                className="mt-4 w-full py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Open Targeted Remediation</span>
              </button>
            </div>
          )}

          {/* Dynamic Skill Model */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Dynamic Skill Profile</h3>
              </div>
              <button
                onClick={() => setActiveTab('learn')}
                className="text-xs text-brand-400 hover:underline font-semibold"
              >
                View Evidence Log
              </button>
            </div>

            <div className="space-y-4">
              {skillEntries.map((skill) => (
                <div key={skill.id} className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/80">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-200">{skill.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getLevelBadgeClass(skill.level)}`}>
                      {skill.level} ({skill.confidence}%)
                    </span>
                  </div>

                  {/* Confidence Bar */}
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full ${
                        skill.level === 'Strong' ? 'bg-emerald-500' : skill.level === 'Developing' ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${skill.confidence}%` }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{skill.concepts.filter(c => c.status === 'Mastered' || c.status === 'Demonstrated').length} of {skill.concepts.length} concepts</span>
                    <span className="text-slate-500 text-[10px]">{skill.evidence.length} evidence records</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
