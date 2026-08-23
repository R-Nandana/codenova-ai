import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { INITIAL_ASSESSMENT_QUESTIONS } from '../../data/assessmentBank';
import { Sparkles, CheckCircle2, HelpCircle, ArrowRight, X } from 'lucide-react';

export const InitialAssessmentModal: React.FC = () => {
  const { showInitialAssessment, setShowInitialAssessment, completeInitialAssessment } = useAppState();
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  if (!showInitialAssessment) return null;

  const currentQ = INITIAL_ASSESSMENT_QUESTIONS[currentQIndex];
  const totalQ = INITIAL_ASSESSMENT_QUESTIONS.length;

  const handleSelectOption = (optionId: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionId
    }));
  };

  const handleNext = () => {
    if (currentQIndex < totalQ - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
      setTimeout(() => {
        completeInitialAssessment(selectedAnswers);
        setIsCompleted(false);
        setCurrentQIndex(0);
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={() => setShowInitialAssessment(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Diagnostic Skill Assessment</span>
        </div>

        <h2 className="text-xl font-bold text-white">
          Question {currentQIndex + 1} of {totalQ}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Skill Domain: <span className="text-slate-200 font-semibold">{currentQ.skillName}</span> ({currentQ.category})
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-4">
          <div
            className="bg-brand-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentQIndex + 1) / totalQ) * 100}%` }}
          />
        </div>

        {/* Question Body */}
        <div className="mt-6 space-y-4">
          <p className="text-sm font-medium text-slate-100 leading-relaxed">
            {currentQ.question}
          </p>

          {currentQ.codeSnippet && (
            <pre className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto">
              <code>{currentQ.codeSnippet}</code>
            </pre>
          )}

          {/* Options */}
          <div className="space-y-2.5 mt-4">
            {currentQ.options.map((opt) => {
              const isSelected = selectedAnswers[currentQ.id] === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 ${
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
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {isCompleted ? 'Analyzing responses...' : 'Select the most conceptually accurate answer.'}
          </span>

          <button
            disabled={!selectedAnswers[currentQ.id] || isCompleted}
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold flex items-center space-x-2 transition-all shadow-md shadow-brand-600/30"
          >
            <span>{currentQIndex === totalQ - 1 ? 'Complete Assessment' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
