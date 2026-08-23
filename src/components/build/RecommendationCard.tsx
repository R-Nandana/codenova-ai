import React from 'react';
import { Project } from '../../types/projects';
import { useAppState } from '../../context/AppStateContext';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Code,
  ArrowRight,
  ShieldAlert,
  Layers,
  ChevronRight
} from 'lucide-react';

interface Props {
  project: Project;
  isTopRecommendation?: boolean;
}

export const RecommendationCard: React.FC<Props> = ({ project, isTopRecommendation }) => {
  const { selectProject } = useAppState();
  const expl = project.recommendationExplanation;

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'Beginner':
        return 'bg-emerald-950/60 text-emerald-300 border-emerald-800';
      case 'Intermediate':
        return 'bg-blue-950/60 text-blue-300 border-blue-800';
      case 'Portfolio':
        return 'bg-purple-950/60 text-purple-300 border-purple-800';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div
      className={`rounded-2xl border transition-all overflow-hidden flex flex-col justify-between ${
        isTopRecommendation
          ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950/30 border-brand-500/50 shadow-xl shadow-brand-500/10 ring-1 ring-brand-500/30'
          : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 shadow-md'
      }`}
    >
      <div className="p-6 space-y-4">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getDifficultyBadge(project.difficulty)}`}>
              {project.difficulty}
            </span>
            <span className="text-xs text-slate-400 font-medium">{project.category}</span>
          </div>

          {isTopRecommendation && (
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/40 text-[10px] font-bold">
              <Sparkles className="w-3 h-3" />
              <span>Top Recommendation ({expl?.overallScore}% Fit)</span>
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight leading-snug">{project.title}</h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">{project.tagline}</p>
        </div>

        {/* Prerequisites & Warnings (Section 12 Hard Prerequisite Rule) */}
        {expl?.cautionNotice ? (
          <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-800/60 text-amber-300 space-y-1.5">
            <div className="flex items-center space-x-1.5 text-xs font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Hard Prerequisite Notice</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">{expl.cautionNotice}</p>
          </div>
        ) : null}

        {/* Transparent 'Why Recommended?' Section (Section 13) */}
        {expl && (
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <span>Why Recommended?</span>
              <span className="text-brand-400 font-mono">{expl.overallScore}% Fit Score</span>
            </div>

            <div className="space-y-1 text-xs text-slate-300">
              {expl.whyRecommended.slice(0, 3).map((item, idx) => (
                <p key={idx} className="leading-snug">
                  {item}
                </p>
              ))}
            </div>

            {/* Configurable Multi-Criteria Weight Breakdown */}
            <div className="pt-2 border-t border-slate-800 grid grid-cols-3 gap-1 text-[10px] text-slate-400 text-center">
              <div>
                <span className="block text-slate-500">Prereq (30%)</span>
                <span className="font-bold text-slate-300">{expl.prerequisiteMatchScore}%</span>
              </div>
              <div>
                <span className="block text-slate-500">Growth Gap (25%)</span>
                <span className="font-bold text-slate-300">{expl.skillGapRelevanceScore}%</span>
              </div>
              <div>
                <span className="block text-slate-500">Career (20%)</span>
                <span className="font-bold text-slate-300">{expl.careerRelevanceScore}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-[10px] text-slate-300">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Action */}
      <div className="p-4 bg-slate-950/40 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-xs text-slate-400">
          <Clock className="w-3.5 h-3.5" />
          <span>{project.estimatedDuration}</span>
        </div>

        <button
          onClick={() => selectProject(project.id)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
            isTopRecommendation
              ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-600/30'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
          }`}
        >
          <span>Select & Open Workspace</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
