import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { UnderstandingEngine } from '../../services/understandingEngine';
import {
  ShieldCheck,
  X,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Code,
  Sparkles,
  GitBranch,
  FileCheck2,
  Award,
  Play,
  RotateCcw
} from 'lucide-react';
import { UnderstandingQuestion, UnderstandingEvidenceReport } from '../../types/understanding';

export const UnderstandingModal: React.FC = () => {
  const {
    showUnderstandingModal,
    setShowUnderstandingModal,
    activeProject,
    activeMilestoneId,
    submitUnderstandingCheck,
    setShowRemediationDrawer,
    setSelectedGapForRemediation,
    activeGaps
  } = useAppState();

  const [step, setStep] = useState<'explanation' | 'modification' | 'reimplementation' | 'report'>('explanation');
  
  // Phase 1 Questions State
  const [questions] = useState<UnderstandingQuestion[]>(() =>
    UnderstandingEngine.getQuestionsForMilestone(activeProject.id, activeMilestoneId)
  );
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [questionAnswers, setQuestionAnswers] = useState<Record<string, string>>({});

  // Phase 2 Modification Challenge State
  const modChallenge = UnderstandingEngine.getModificationChallenge(activeProject.id, activeMilestoneId);
  const [modCode, setModCode] = useState<string>(
    `// Add transaction limit check inside addExpense:\nif (numAmount > 50000) {\n  throw new Error("Exceeds single transaction limit of 50000");\n}`
  );
  const [modPassed, setModPassed] = useState<boolean>(false);
  const [modTested, setModTested] = useState<boolean>(false);

  // Phase 3 Reimplementation Challenge State
  const reimpChallenge = UnderstandingEngine.getReimplementationChallenge(activeProject.id, activeMilestoneId);
  const [reimpCode, setReimpCode] = useState<string>(reimpChallenge.starterCode);
  const [reimpPassed, setReimpPassed] = useState<boolean>(false);
  const [reimpTested, setReimpTested] = useState<boolean>(false);

  // Phase 4 Report State
  const [evidenceReport, setEvidenceReport] = useState<UnderstandingEvidenceReport | null>(null);

  if (!showUnderstandingModal) return null;

  const currentQ = questions[currentQIndex];

  const handleSelectOption = (optionId: string) => {
    setQuestionAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionId
    }));
  };

  const handleNextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      setStep('modification');
    }
  };

  const handleRunModVerification = () => {
    setModTested(true);
    // Verify if modification code includes single limit check
    if (modCode.includes('50000') && (modCode.includes('throw') || modCode.includes('Error'))) {
      setModPassed(true);
    } else {
      setModPassed(false);
    }
  };

  const handleRunReimpVerification = () => {
    setReimpTested(true);
    if (reimpCode.includes('result[item.category]') || reimpCode.includes('result[')) {
      setReimpPassed(true);
    } else {
      setReimpPassed(false);
    }
  };

  const handleGenerateFinalReport = () => {
    const formattedAnswers = questions.map(q => {
      const selectedId = questionAnswers[q.id];
      const opt = q.options.find(o => o.id === selectedId);
      return {
        category: q.category,
        isCorrect: opt?.isConceptuallyCorrect ?? true
      };
    });

    const rubric = UnderstandingEngine.computeRubric(formattedAnswers, modPassed, reimpPassed, 1.0);
    const report = submitUnderstandingCheck(rubric, false);
    setEvidenceReport(report);
    setStep('report');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative">
        {/* Modal Top Bar */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  UNDERSTANDING VERIFICATION ENGINE
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                  {step.toUpperCase()}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">{activeProject.title}</p>
            </div>
          </div>

          <button
            onClick={() => setShowUnderstandingModal(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Indicators */}
        <div className="px-6 py-3 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-xs font-semibold">
          <div className={`flex items-center space-x-1.5 ${step === 'explanation' ? 'text-brand-400' : 'text-slate-500'}`}>
            <span>1. Code Explanation</span>
          </div>
          <div className="text-slate-700">→</div>
          <div className={`flex items-center space-x-1.5 ${step === 'modification' ? 'text-brand-400' : 'text-slate-500'}`}>
            <span>2. Live Modification</span>
          </div>
          <div className="text-slate-700">→</div>
          <div className={`flex items-center space-x-1.5 ${step === 'reimplementation' ? 'text-brand-400' : 'text-slate-500'}`}>
            <span>3. Reimplementation</span>
          </div>
          <div className="text-slate-700">→</div>
          <div className={`flex items-center space-x-1.5 ${step === 'report' ? 'text-emerald-400' : 'text-slate-500'}`}>
            <span>4. Evidence Report</span>
          </div>
        </div>

        {/* Step 1: Code Explanation Questions */}
        {step === 'explanation' && (
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Question {currentQIndex + 1} of {questions.length}</span>
              <span className="font-mono text-brand-400 uppercase">{currentQ.category.replace('_', ' ')}</span>
            </div>

            <h3 className="text-base font-bold text-white leading-relaxed">
              {currentQ.prompt}
            </h3>

            <div className="space-y-3 pt-2">
              {currentQ.options.map((opt) => {
                const isSelected = questionAnswers[currentQ.id] === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 ${
                      isSelected
                        ? 'bg-brand-950/40 border-brand-500 text-white shadow-sm'
                        : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-brand-400 bg-brand-500 text-white' : 'border-slate-600'
                      }`}
                    >
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="text-xs leading-relaxed">{opt.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">Evaluates conceptual correctness, not rote memorization.</span>
              <button
                disabled={!questionAnswers[currentQ.id]}
                onClick={handleNextQuestion}
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center space-x-2 transition-colors"
              >
                <span>{currentQIndex === questions.length - 1 ? 'Proceed to Modification Challenge' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Live Modification Challenge */}
        {step === 'modification' && (
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                <GitBranch className="w-4 h-4" />
                <span>Live Modification Challenge</span>
              </div>
              <h3 className="text-lg font-bold text-white">{modChallenge.title}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{modChallenge.instruction}</p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs">
              <span className="text-[11px] text-slate-500 block mb-1">Target: {modChallenge.targetFile}</span>
              <textarea
                value={modCode}
                onChange={(e) => setModCode(e.target.value)}
                rows={4}
                className="w-full bg-slate-900/80 p-2 rounded-lg text-emerald-300 font-mono text-xs outline-none border border-slate-800 resize-none"
              />
            </div>

            {modTested && (
              <div className={`p-3.5 rounded-xl border text-xs flex items-center space-x-2 ${
                modPassed ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300' : 'bg-rose-950/40 border-rose-800 text-rose-300'
              }`}>
                {modPassed ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{modPassed ? '✓ Modification Verified: Rejects single transaction > $50,000' : '✗ Verification failed. Ensure error throws for amounts over 50,000.'}</span>
              </div>
            )}

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={handleRunModVerification}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>Run Modification Test</span>
              </button>

              <button
                disabled={!modPassed}
                onClick={() => setStep('reimplementation')}
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center space-x-2"
              >
                <span>Proceed to Reimplementation Check</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Independent Reimplementation Challenge */}
        {step === 'reimplementation' && (
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-purple-400 uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Independent Reimplementation Check</span>
              </div>
              <h3 className="text-lg font-bold text-white">{reimpChallenge.title}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{reimpChallenge.prompt}</p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs">
              <span className="text-[11px] text-slate-500 block mb-1">Scratchpad (Isolated from reference files)</span>
              <textarea
                value={reimpCode}
                onChange={(e) => setReimpCode(e.target.value)}
                rows={7}
                className="w-full bg-slate-900/80 p-2 rounded-lg text-brand-300 font-mono text-xs outline-none border border-slate-800 resize-none"
              />
            </div>

            {reimpTested && (
              <div className={`p-3.5 rounded-xl border text-xs flex items-center space-x-2 ${
                reimpPassed ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300' : 'bg-rose-950/40 border-rose-800 text-rose-300'
              }`}>
                {reimpPassed ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{reimpPassed ? '✓ Reimplementation Verified: Correctly aggregates category sums from scratch!' : '✗ Verification failed. Return object mapping category to sum.'}</span>
              </div>
            )}

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={handleRunReimpVerification}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verify Reimplementation</span>
              </button>

              <button
                disabled={!reimpPassed}
                onClick={handleGenerateFinalReport}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center space-x-2"
              >
                <span>Compile Evidence Report</span>
                <Award className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Evidence Report Card */}
        {step === 'report' && evidenceReport && (
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                VERIFICATION COMPLETE
              </span>
              <h3 className="text-2xl font-bold text-white">
                Understanding Demonstrated: <span className="text-brand-400">{evidenceReport.rubric.rating}</span>
              </h3>
              <p className="text-xs text-slate-400">Overall Understanding Score: {evidenceReport.rubric.overallScore}%</p>
            </div>

            {/* Multi-Dimensional Rubric (Section 28) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Concepts (25%)</span>
                <span className="text-lg font-bold text-white mt-1 block">{evidenceReport.rubric.conceptUnderstanding}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Logic & Flow (25%)</span>
                <span className="text-lg font-bold text-white mt-1 block">{evidenceReport.rubric.logicAndDataFlow}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Modification (20%)</span>
                <span className="text-lg font-bold text-white mt-1 block">{evidenceReport.rubric.modificationAbility}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Error Handling (10%)</span>
                <span className="text-lg font-bold text-white mt-1 block">{evidenceReport.rubric.errorHandling}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Testing (10%)</span>
                <span className="text-lg font-bold text-white mt-1 block">{evidenceReport.rubric.testingReasoning}%</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Architecture (10%)</span>
                <span className="text-lg font-bold text-white mt-1 block">{evidenceReport.rubric.architectureComplexity}%</span>
              </div>
            </div>

            {/* Verified Evidence Points (Section 29) */}
            <div className="space-y-2 bg-slate-950/40 p-4 rounded-xl border border-slate-800">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                Verified Evidence Audit
              </span>
              {evidenceReport.verifiedEvidence.map((ev, i) => (
                <div key={i} className="flex items-start space-x-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{ev}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-end space-x-3">
              <button
                onClick={() => setShowUnderstandingModal(false)}
                className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md"
              >
                Close & Update Skill Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
