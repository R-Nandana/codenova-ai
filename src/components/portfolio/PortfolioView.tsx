import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  Briefcase,
  ShieldCheck,
  Award,
  ExternalLink,
  FolderGit2,
  CheckCircle2,
  Sparkles,
  GitBranch,
  FileText,
  Share2
} from 'lucide-react';

export const PortfolioView: React.FC = () => {
  const { portfolio, user, setActiveTab } = useAppState();

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">PHASE 3 — PORTFOLIO ENGINE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Verified Evidence-Backed Showcases</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Proof-of-Understanding Portfolio
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Recruiters and hiring managers don't just see code—they see <strong className="text-slate-200">verified proof that you understand, tested, and can defend what you built</strong>.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigator.clipboard?.writeText(portfolio.publicUrl)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Copy Public Profile URL</span>
          </button>
        </div>
      </div>

      {/* Candidate Profile Summary Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 rounded-2xl border border-slate-800 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center space-x-5">
          <img
            src={user.avatar}
            alt={portfolio.studentName}
            className="w-20 h-20 rounded-2xl ring-4 ring-brand-500/30 object-cover"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-white">{portfolio.studentName}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-800 text-[10px] font-bold flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified Candidate</span>
              </span>
            </div>
            <p className="text-xs text-brand-400 font-medium mt-1">{portfolio.headline}</p>
            <p className="text-xs text-slate-400 mt-2 max-w-xl leading-relaxed">{portfolio.bio}</p>
          </div>
        </div>

        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-center min-w-[160px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Career Readiness</span>
          <span className="text-2xl font-black text-brand-400 mt-1 block">{portfolio.careerReadinessScore}%</span>
          <span className="text-[10px] text-emerald-400 font-medium">Top 15% Placement Ready</span>
        </div>
      </div>

      {/* Verified Project Cards */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
          Verified Project Showcases ({portfolio.verifiedProjects.length})
        </h3>

        {portfolio.verifiedProjects.map((proj) => (
          <div key={proj.id} className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 md:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-800 font-bold">
                    {proj.difficulty}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">Completed {proj.completedDate}</span>
                </div>
                <h3 className="text-xl font-bold text-white mt-2">{proj.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{proj.tagline}</p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                    title="View GitHub Repository"
                  >
                    <FolderGit2 className="w-4 h-4 text-slate-300" />
                  </a>
                )}
                <button
                  onClick={() => setActiveTab('interview')}
                  className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-sm"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Interview Readiness Report</span>
                </button>
              </div>
            </div>

            {/* Quality Dimensions (Section 33) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Functionality</span>
                <span className="text-base font-bold text-emerald-400 mt-1 block">{proj.qualityMetrics.functionality}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Automated Tests</span>
                <span className="text-base font-bold text-blue-400 mt-1 block">{proj.qualityMetrics.testing}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Code Quality</span>
                <span className="text-base font-bold text-purple-400 mt-1 block">{proj.qualityMetrics.codeQuality}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Documentation</span>
                <span className="text-base font-bold text-amber-400 mt-1 block">{proj.qualityMetrics.documentation}%</span>
              </div>
            </div>

            {/* Verified Understanding Badges (Section 40, 51) */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                Verified Understanding Badges
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {proj.verifiedBadges.map((badge) => (
                  <div key={badge.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">{badge.title}</span>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Technical Decisions & Justification (Section 40) */}
            <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider block">
                Defended Technical Decisions
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {proj.keyTechnicalDecisions.map((dec, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{dec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
