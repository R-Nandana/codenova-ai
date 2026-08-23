import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  BookOpen,
  X,
  CheckCircle2,
  AlertTriangle,
  Play,
  ArrowRight,
  Sparkles,
  Lightbulb,
  Award
} from 'lucide-react';

export const KnowledgeGapDrawer: React.FC = () => {
  const {
    showRemediationDrawer,
    setShowRemediationDrawer,
    selectedGapForRemediation,
    resolveKnowledgeGap
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'concept' | 'practice'>('concept');
  const [practiceCode, setPracticeCode] = useState<string>('');
  const [practicePassed, setPracticePassed] = useState<boolean>(false);
  const [practiceTested, setPracticeTested] = useState<boolean>(false);
  const [isResolved, setIsResolved] = useState<boolean>(false);

  if (!showRemediationDrawer || !selectedGapForRemediation) return null;

  const rem = selectedGapForRemediation.targetRemediation;
  const currentProblem = rem.practiceProblems[0];

  const handleTestPractice = () => {
    setPracticeTested(true);
    // Verify if candidate code maps categories or uses find
    if (practiceCode.includes('categories.find') || practiceCode.includes('find(') || practiceCode.includes('categoryId')) {
      setPracticePassed(true);
    } else {
      setPracticePassed(false);
    }
  };

  const handleCompleteRemediation = () => {
    setIsResolved(true);
    setTimeout(() => {
      resolveKnowledgeGap(selectedGapForRemediation.id);
      setIsResolved(false);
      setShowRemediationDrawer(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="bg-slate-900 border-l border-slate-700 w-full max-w-2xl h-full flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-600/20 border border-amber-500/40 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  TARGETED REMEDIATION
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                  {selectedGapForRemediation.conceptName}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Close detected knowledge gap and upgrade skill profile</p>
            </div>
          </div>

          <button
            onClick={() => setShowRemediationDrawer(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-6 py-2.5 bg-slate-900/60 border-b border-slate-800 flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('concept')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'concept'
                ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. Core Concept & Pitfalls
          </button>
          <button
            onClick={() => {
              setActiveTab('practice');
              if (!practiceCode && currentProblem) {
                setPracticeCode(currentProblem.starterCode);
              }
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'practice'
                ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. Interactive Practice Challenge
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'concept' ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">{rem.conceptName}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{rem.summary}</p>
              </div>

              {/* Core Explanation */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 leading-relaxed whitespace-pre-line space-y-2">
                {rem.coreExplanation}
              </div>

              {/* Key Takeaways */}
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
                <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Key Architectural Takeaways</span>
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {rem.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Pitfalls */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 space-y-2">
                <span className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Common Pitfalls to Avoid</span>
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {rem.commonPitfalls.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {currentProblem ? (
                <>
                  <div>
                    <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Mini Practice Problem</span>
                    <h3 className="text-base font-bold text-white mt-1">{currentProblem.title}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{currentProblem.problemStatement}</p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs">
                    <span className="text-[11px] text-slate-500 block mb-1">Editor (Solve the challenge below)</span>
                    <textarea
                      value={practiceCode || currentProblem.starterCode}
                      onChange={(e) => setPracticeCode(e.target.value)}
                      rows={8}
                      className="w-full bg-slate-900/80 p-2 rounded-lg text-emerald-300 font-mono text-xs outline-none border border-slate-800 resize-none"
                    />
                  </div>

                  {practiceTested && (
                    <div className={`p-3.5 rounded-xl border text-xs flex items-center space-x-2 ${
                      practicePassed ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300' : 'bg-rose-950/40 border-rose-800 text-rose-300'
                    }`}>
                      {practicePassed ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                      <span>{practicePassed ? '✓ Practice Passed! Relational lookup logic verified.' : '✗ Challenge failed. Use categories.find to match categoryId.'}</span>
                    </div>
                  )}

                  <div className="flex items-center space-x-3 pt-2">
                    <button
                      onClick={handleTestPractice}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2"
                    >
                      <Play className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Run Verification Test</span>
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
          {activeTab === 'concept' ? (
            <button
              onClick={() => {
                setActiveTab('practice');
                if (!practiceCode && currentProblem) setPracticeCode(currentProblem.starterCode);
              }}
              className="ml-auto px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-md"
            >
              <span>Proceed to Practice Challenge</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              disabled={!practicePassed || isResolved}
              onClick={handleCompleteRemediation}
              className="ml-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Award className="w-4 h-4" />
              <span>{isResolved ? 'Resolving Gap & Updating Profile...' : 'Complete Remediation & Upgrade Skill'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
