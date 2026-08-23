import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { RecommendationCard } from './RecommendationCard';
import { FolderGit2, Sparkles, Filter, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ProjectDifficulty } from '../../types/projects';

export const ProjectCatalogView: React.FC = () => {
  const { projects } = useAppState();
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const filteredProjects = projects.filter(p => {
    if (selectedDifficulty === 'All') return true;
    return p.difficulty === selectedDifficulty;
  });

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">LAYER 2 — BUILD</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Explainable Project Recommendation Engine</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Structured Project Catalog
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Every project recommendation explains <strong className="text-slate-200">why it was selected</strong> based on your verified skill prerequisites and target growth gaps.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 self-start md:self-auto">
          {['All', 'Beginner', 'Intermediate', 'Portfolio'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedDifficulty(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedDifficulty === tab
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {filteredProjects.map((project, idx) => (
          <RecommendationCard
            key={project.id}
            project={project}
            isTopRecommendation={idx === 0 && selectedDifficulty === 'All'}
          />
        ))}
      </div>
    </div>
  );
};
