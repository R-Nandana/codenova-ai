import React, { useState } from 'react';
import { PRACTICE_PROBLEMS } from '../../data/practiceProblems';
import { PracticeProblem, ProblemCategory, ProblemDifficulty } from '../../types/practice';
import { ProblemSolverView } from './ProblemSolverView';
import { useAppState } from '../../context/AppStateContext';
import {
  BookOpen,
  Code2,
  Sparkles,
  CheckCircle2,
  Play,
  ArrowRight,
  Search,
  Filter,
  Layers,
  Award,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export const PracticeArenaView: React.FC = () => {
  const { user, skillProfile } = useAppState();
  const [selectedProblem, setSelectedProblem] = useState<PracticeProblem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  // Filtered list
  const filteredProblems = PRACTICE_PROBLEMS.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.conceptName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  // If a problem is selected, open the LeetCode / HackerRank solver dual-pane view
  if (selectedProblem) {
    return (
      <ProblemSolverView
        problem={selectedProblem}
        onBack={() => setSelectedProblem(null)}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-950/80 via-slate-900 to-indigo-950/60 border border-brand-500/30 p-6 md:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Free Interactive Learning & Concept Arena</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Learn Concepts from Scratch & Practice
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Don't know a concept yet? No problem. Learn with <strong className="text-white">zero-jargon visual tutorials</strong> first, then practice with interactive test cases just like LeetCode and HackerRank.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <span className="flex items-center space-x-1 text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-lg border border-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Beginner Friendly Visual Guides</span>
              </span>
              <span className="flex items-center space-x-1 text-brand-300 bg-brand-950/40 px-3 py-1 rounded-lg border border-brand-800">
                <Code2 className="w-3.5 h-3.5" />
                <span>Dual-Pane Code Runner</span>
              </span>
              <span className="flex items-center space-x-1 text-amber-300 bg-amber-950/40 px-3 py-1 rounded-lg border border-amber-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Direct Skill Profile Sync</span>
              </span>
            </div>
          </div>

          {/* Quick Stats Widget */}
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl flex flex-col justify-between min-w-[240px]">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Your Learning Progress</span>
              <div className="flex items-baseline space-x-2 mt-2">
                <span className="text-3xl font-bold text-white">4</span>
                <span className="text-xs text-slate-400">/ {PRACTICE_PROBLEMS.length} Concepts Unlocked</span>
              </div>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-3">
              <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: '65%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search concept or problem name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto select-none">
          {['All', 'Fundamentals', 'Data Structures', 'Algorithms', 'Databases & SQL'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Problems List Grid */}
      <div className="space-y-3">
        {filteredProblems.map((prob) => (
          <div
            key={prob.id}
            onClick={() => setSelectedProblem(prob)}
            className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-brand-500/50 hover:bg-slate-800/40 cursor-pointer transition-all flex flex-col md:flex-row md:items-center md:justify-between gap-4 group"
          >
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center space-x-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    prob.difficulty === 'Easy'
                      ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                      : prob.difficulty === 'Medium'
                      ? 'bg-blue-950/60 text-blue-300 border-blue-800'
                      : 'bg-purple-950/60 text-purple-300 border-purple-800'
                  }`}
                >
                  {prob.difficulty}
                </span>

                <span className="text-xs text-brand-400 font-semibold">{prob.category}</span>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-400 font-mono">Concept: {prob.conceptName}</span>
              </div>

              <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                {prob.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-1">{prob.summary}</p>
            </div>

            <div className="flex items-center space-x-4 shrink-0">
              <div className="text-right hidden sm:block">
                <span className="text-[10px] text-slate-500 block">Acceptance</span>
                <span className="text-xs font-mono font-bold text-slate-300">{prob.acceptanceRate}%</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProblem(prob);
                }}
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-md shadow-brand-600/20 transition-all group-hover:scale-105"
              >
                <span>Learn & Solve</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
