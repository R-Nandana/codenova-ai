import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  Layers,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Calendar,
  AlertCircle,
  HelpCircle,
  Sparkles,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';
import { Skill, SkillLevel } from '../../types/skills';

export const SkillProfileView: React.FC = () => {
  const { skillProfile, setShowInitialAssessment, setSelectedGapForRemediation, setShowRemediationDrawer, activeGaps } = useAppState();
  const [selectedSkillId, setSelectedSkillId] = useState<string>('python_lang');

  const skills = Object.values(skillProfile.skills);
  const currentSkill = skillProfile.skills[selectedSkillId] || skills[0];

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
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">LAYER 1 — LEARN</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Score Transparency & Evidence Model</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Evidence-Based Dynamic Skill Profile
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Every skill rating in CodeNova is derived from accumulated test runs, explanation answers, and modification challenges—never arbitrary assumptions.
          </p>
        </div>

        <button
          onClick={() => setShowInitialAssessment(true)}
          className="self-start md:self-auto px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>Retake Diagnostic Assessment</span>
        </button>
      </div>

      {/* Main Content: Skill Selector Grid & Selected Skill Evidence Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Skill List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Tracked Skills</h2>
          {skills.map((skill) => {
            const isSelected = skill.id === selectedSkillId;
            return (
              <div
                key={skill.id}
                onClick={() => setSelectedSkillId(skill.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-slate-800/90 border-brand-500/50 shadow-md shadow-brand-500/10'
                    : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{skill.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getLevelBadgeClass(skill.level)}`}>
                    {skill.level}
                  </span>
                </div>

                <div className="mt-2 text-xs text-slate-400">
                  <span>Category: {skill.category}</span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{skill.concepts.filter(c => c.status === 'Mastered' || c.status === 'Demonstrated').length}/{skill.concepts.length} Concepts</span>
                  <span>{skill.evidence.length} Evidence Records</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Col: Deep Dive into Selected Skill (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Skill Overview Card */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-800">
              <div>
                <span className="text-xs font-semibold text-brand-400">{currentSkill.category}</span>
                <h3 className="text-xl font-bold text-white mt-0.5">{currentSkill.name}</h3>
                <p className="text-xs text-slate-400 mt-1">Last verified on {currentSkill.lastAssessed}</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Demonstrated Level</span>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-md text-xs font-bold border ${getLevelBadgeClass(currentSkill.level)}`}>
                    {currentSkill.level} ({currentSkill.confidence}% Confidence)
                  </span>
                </div>
              </div>
            </div>

            {/* Concepts Breakdown */}
            <div className="mt-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Concept Mastery & Evidence Points</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentSkill.concepts.map((concept) => (
                  <div key={concept.id} className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-start justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">{concept.name}</span>
                      <span className="text-[10px] text-slate-500 mt-1 block">{concept.evidenceCount} verified activity points</span>
                    </div>

                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        concept.status === 'Mastered'
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                          : concept.status === 'Demonstrated'
                          ? 'bg-blue-950/60 text-blue-300 border border-blue-800'
                          : concept.status === 'In Progress'
                          ? 'bg-amber-950/60 text-amber-300 border border-amber-800'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {concept.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action for Weakness */}
            {currentSkill.recommendedPractice && (
              <div className="mt-6 p-4 rounded-lg bg-amber-950/20 border border-amber-800/40 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-amber-300">Recommended Practice</p>
                    <p className="text-xs text-slate-300 mt-0.5">{currentSkill.recommendedPractice}</p>
                  </div>
                </div>

                {activeGaps.find(g => g.skillId === currentSkill.id) && (
                  <button
                    onClick={() => {
                      const gap = activeGaps.find(g => g.skillId === currentSkill.id);
                      if (gap) {
                        setSelectedGapForRemediation(gap);
                        setShowRemediationDrawer(true);
                      }
                    }}
                    className="px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors shrink-0 ml-3"
                  >
                    Open Remediation
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Traceable Evidence Log (Section 50) */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6 shadow-md">
            <div className="flex items-center space-x-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Traceable Evidence Log</h3>
            </div>
            <p className="text-xs text-slate-400 mb-5">
              Below is the verified audit trail of learning actions, tests passed, and understanding checks supporting your <strong className="text-white">{currentSkill.name}</strong> rating.
            </p>

            <div className="space-y-4">
              {currentSkill.evidence.map((ev) => (
                <div key={ev.id} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileCheck2 className="w-4 h-4 text-brand-400" />
                      <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                        {ev.type.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 text-[11px] text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ev.timestamp}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 font-medium leading-relaxed">
                    {ev.summary}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 text-xs">
                    {ev.positivePoints.map((pt, i) => (
                      <div key={i} className="flex items-center space-x-1 text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                    {ev.growthAreas.map((ga, i) => (
                      <div key={i} className="flex items-center space-x-1 text-amber-400">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{ga}</span>
                      </div>
                    ))}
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
