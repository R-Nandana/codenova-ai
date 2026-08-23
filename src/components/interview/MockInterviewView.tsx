import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  MessageSquareCode,
  Bot,
  Send,
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

export const MockInterviewView: React.FC = () => {
  const {
    activeProject,
    interviewSession,
    interviewReport,
    startMockInterview,
    submitInterviewAnswer,
    finishMockInterview
  } = useAppState();

  const [currentAnswer, setCurrentAnswer] = useState<string>('');

  const handleStart = () => {
    startMockInterview(activeProject.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAnswer.trim()) return;
    submitInterviewAnswer(currentAnswer);
    setCurrentAnswer('');
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">PHASE 4 — INTERVIEW ENGINE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Dynamic AI Mock Interviewer</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Project Technical Defense & Mock Interview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Defend your architecture, algorithmic decisions, and error-handling strategies under realistic technical interview questioning with dynamic follow-ups.
          </p>
        </div>

        {!interviewSession && (
          <button
            onClick={handleStart}
            className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-brand-600/20 transition-all"
          >
            <MessageSquareCode className="w-4 h-4" />
            <span>Start Mock Interview</span>
          </button>
        )}
      </div>

      {/* Main Content Area */}
      {!interviewSession ? (
        <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-8 text-center max-w-2xl mx-auto space-y-5 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-500/40 flex items-center justify-center mx-auto text-brand-400">
            <Bot className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">Ready for your technical interview?</h2>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              The AI interviewer will ask 5 targeted questions regarding your <strong className="text-brand-400">{activeProject.title}</strong> implementation, including data flow, algorithmic trade-offs, and scalability bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-left max-w-md mx-auto text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Dynamic Follow-Ups</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>6-Dimension Rubric</span>
            </div>
          </div>

          <button
            onClick={handleStart}
            className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-lg shadow-brand-600/30 transition-all"
          >
            Begin Technical Defense Session
          </button>
        </div>
      ) : interviewReport ? (
        /* Final Interview Readiness Report Card (Section 43) */
        <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 md:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">INTERVIEW REPORT CARD</span>
              <h2 className="text-2xl font-bold text-white mt-1">
                Readiness Evaluation: <span className="text-brand-400">{interviewReport.overallRating}</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">Project: {interviewReport.projectName} • Evaluated on {interviewReport.timestamp}</p>
            </div>

            <button
              onClick={handleStart}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2 transition-colors self-start sm:self-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Interview</span>
            </button>
          </div>

          {/* 6 Dimensions Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(interviewReport.dimensions).map(([key, dim]) => (
              <div key={key} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-950/60 text-brand-300 border border-brand-800">
                    {dim.score}% ({dim.rating})
                  </span>
                </div>

                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: `${dim.score}%` }} />
                </div>

                <p className="text-[11px] text-slate-400 leading-tight pt-1">{dim.evidence[0]}</p>
              </div>
            ))}
          </div>

          {/* Actionable Recommendations (Section 43) */}
          <div className="p-5 rounded-xl bg-slate-950/40 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Targeted Interview Improvement Actions
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {interviewReport.recommendedActions.map((act, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        /* Live Interview Exchange View (Section 42) */
        <div className="bg-slate-900/80 rounded-2xl border border-slate-800 flex flex-col h-[600px] shadow-xl overflow-hidden">
          {/* Interview Progress Top Bar */}
          <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bot className="w-5 h-5 text-brand-400" />
              <div>
                <span className="text-xs font-bold text-white">
                  Question {interviewSession.currentQuestionIndex + 1} of {interviewSession.questions.length}
                </span>
                <span className="text-slate-600 mx-2">•</span>
                <span className="text-xs text-brand-400 font-mono">
                  {interviewSession.questions[interviewSession.currentQuestionIndex]?.categoryLabel}
                </span>
              </div>
            </div>

            <button
              onClick={finishMockInterview}
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              End & Generate Report
            </button>
          </div>

          {/* Exchanges Conversation Stream */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5 font-sans">
            {/* Previous completed exchanges */}
            {interviewSession.exchanges.map((exch) => (
              <div key={exch.id} className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200">
                  <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider block mb-1">INTERVIEWER</span>
                  <p className="font-semibold text-white">{exch.question.question}</p>
                </div>

                <div className="p-4 rounded-xl bg-brand-950/40 border border-brand-800/60 text-xs text-slate-200 ml-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">YOUR ANSWER</span>
                  <p>{exch.learnerAnswer}</p>
                </div>

                {exch.dynamicFollowUp && (
                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-800/50 text-xs text-purple-200 space-y-1">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">DYNAMIC FOLLOW-UP</span>
                    <p>{exch.dynamicFollowUp.question}</p>
                  </div>
                )}
              </div>
            ))}

            {/* Current Active Question */}
            <div className="p-4 rounded-xl bg-slate-950/90 border border-brand-500/40 shadow-md text-xs text-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider">CURRENT QUESTION</span>
                <span className="text-[10px] text-slate-500">Evaluating Technical Depth</span>
              </div>
              <p className="text-sm font-bold text-white leading-relaxed">
                {interviewSession.questions[interviewSession.currentQuestionIndex]?.question}
              </p>
              <p className="text-[11px] text-slate-400 pt-1">
                Context: {interviewSession.questions[interviewSession.currentQuestionIndex]?.contextWhyAsked}
              </p>
            </div>
          </div>

          {/* Answer Input Bar */}
          <form onSubmit={handleSubmit} className="p-4 bg-slate-950/90 border-t border-slate-800 flex items-center space-x-3">
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your technical defense or explanation..."
              rows={2}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 outline-none focus:border-brand-500 resize-none"
            />
            <button
              type="submit"
              disabled={!currentAnswer.trim()}
              className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-brand-600/30 transition-all shrink-0"
            >
              <span>Submit Answer</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
