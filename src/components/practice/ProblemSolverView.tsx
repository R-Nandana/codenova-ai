import React, { useState } from 'react';
import { PracticeProblem, ProblemSubmissionResult } from '../../types/practice';
import { useAppState } from '../../context/AppStateContext';
import {
  ArrowLeft,
  Play,
  Send,
  BookOpen,
  FileText,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  Award,
  RotateCcw,
  Code2,
  Terminal,
  HelpCircle,
  Layers,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  problem: PracticeProblem;
  onBack: () => void;
}

export const ProblemSolverView: React.FC<Props> = ({ problem, onBack }) => {
  const { resolveKnowledgeGap, activeGaps, submitUnderstandingCheck } = useAppState();

  const [activeTab, setActiveTab] = useState<'description' | 'tutorial' | 'editorial' | 'mentor'>('description');
  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'python'>('javascript');
  const [userCode, setUserCode] = useState<string>(problem.starterCode.javascript);
  const [activeTestCaseIndex, setActiveTestCaseIndex] = useState<number>(0);
  const [customInputCode, setCustomInputCode] = useState<string>('');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  // Execution & Submission State
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<ProblemSubmissionResult | null>(null);
  const [mentorLevel, setMentorLevel] = useState<number>(1);
  const [mentorChatLogs, setMentorChatLogs] = useState<string[]>([
    `👋 Stuck on "${problem.title}"? I can guide you through the concept step-by-step with hints, pseudocode, or approaches!`
  ]);

  const handleLanguageChange = (lang: 'javascript' | 'python') => {
    setSelectedLanguage(lang);
    setUserCode(problem.starterCode[lang]);
  };

  const handleResetCode = () => {
    setUserCode(problem.starterCode[selectedLanguage]);
    setLastResult(null);
  };

  // Run Sample Test Cases
  const handleRunCode = async () => {
    setIsRunning(true);
    const logs: string[] = [];
    const startTime = performance.now();

    try {
      // Evaluate function in sandbox
      const fn = new Function('assert', userCode + '\n' + problem.sampleTestCases[activeTestCaseIndex].testFunctionCode);
      let pass = true;
      let errorMsg = '';

      const customAssert = (condition: boolean, msg: string) => {
        if (!condition) {
          pass = false;
          errorMsg = msg || 'Assertion failed';
        }
      };

      try {
        fn(customAssert);
      } catch (e: any) {
        pass = false;
        errorMsg = e.message;
      }

      const elapsed = Math.round(performance.now() - startTime);

      setLastResult({
        passed: pass,
        totalTests: 1,
        passedTests: pass ? 1 : 0,
        runtimeMs: elapsed,
        results: [
          {
            testCaseId: problem.sampleTestCases[activeTestCaseIndex].id,
            name: `Test Case ${activeTestCaseIndex + 1}`,
            passed: pass,
            input: problem.sampleTestCases[activeTestCaseIndex].inputDisplay,
            expected: problem.sampleTestCases[activeTestCaseIndex].expectedOutputDisplay,
            errorMessage: errorMsg
          }
        ],
        stdoutLogs: logs
      });
    } catch (e: any) {
      setLastResult({
        passed: false,
        totalTests: 1,
        passedTests: 0,
        runtimeMs: 0,
        results: [
          {
            testCaseId: 'err',
            name: 'Syntax / Compilation Error',
            passed: false,
            input: '',
            expected: '',
            errorMessage: e.message
          }
        ],
        stdoutLogs: [e.message]
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Submit against All Hidden Test Cases
  const handleSubmitSolution = async () => {
    setIsSubmitting(true);
    const startTime = performance.now();
    const allTests = [...problem.sampleTestCases, ...problem.hiddenTestCases];
    const testResults: any[] = [];
    let passedCount = 0;

    try {
      for (const tc of allTests) {
        let tcPassed = true;
        let errMsg = '';
        const customAssert = (condition: boolean, msg: string) => {
          if (!condition) {
            tcPassed = false;
            errMsg = msg || 'Assertion failed';
          }
        };

        try {
          const fn = new Function('assert', userCode + '\n' + tc.testFunctionCode);
          fn(customAssert);
        } catch (e: any) {
          tcPassed = false;
          errMsg = e.message;
        }

        if (tcPassed) passedCount++;

        testResults.push({
          testCaseId: tc.id,
          name: `Test: ${tc.inputDisplay.slice(0, 30)}`,
          passed: tcPassed,
          input: tc.inputDisplay,
          expected: tc.expectedOutputDisplay,
          errorMessage: errMsg
        });
      }

      const elapsed = Math.round(performance.now() - startTime);
      const isAllPassed = passedCount === allTests.length;

      setLastResult({
        passed: isAllPassed,
        totalTests: allTests.length,
        passedTests: passedCount,
        runtimeMs: elapsed,
        results: testResults,
        stdoutLogs: []
      });

      if (isAllPassed) {
        // Trigger celebratory confetti
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {}

        // If this problem maps to an active knowledge gap, auto-resolve it!
        const matchingGap = activeGaps.find(g => g.conceptName.toLowerCase().includes(problem.conceptName.toLowerCase()));
        if (matchingGap) {
          resolveKnowledgeGap(matchingGap.id);
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAskMentor = (level: number) => {
    setMentorLevel(level);
    let reply = '';
    if (level === 1) {
      reply = `💡 **Hint**: ${problem.hints[0] || 'Think about initializing an empty container first.'}`;
    } else if (level === 2) {
      reply = `📚 **Concept (${problem.conceptTutorial.title})**:\n${problem.conceptTutorial.plainEnglishExplanation}`;
    } else if (level === 3) {
      reply = `🗺️ **Algorithmic Approach**:\n${problem.editorial.optimalApproach.description}`;
    } else {
      reply = `📝 **Pseudocode Guide**:\n${problem.editorial.optimalApproach.code}`;
    }

    setMentorChatLogs(prev => [...prev, `[Assistance Level ${level}]:\n${reply}`]);
    setActiveTab('mentor');
  };

  const lineCount = userCode.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 15) }, (_, i) => i + 1);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#0A0D14] overflow-hidden">
      {/* Top Header Bar */}
      <div className="h-14 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center space-x-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-semibold hidden sm:inline">Problem Arena</span>
          </button>

          <span className="text-slate-600 hidden sm:inline">•</span>

          <div className="flex items-center space-x-2 truncate">
            <h2 className="text-sm font-bold text-white truncate">{problem.title}</h2>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                problem.difficulty === 'Easy'
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                  : problem.difficulty === 'Medium'
                  ? 'bg-blue-950/60 text-blue-300 border-blue-800'
                  : 'bg-purple-950/60 text-purple-300 border-purple-800'
              }`}
            >
              {problem.difficulty}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => handleAskMentor(1)}
            className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold flex items-center space-x-1.5 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>AI Mentor Hint</span>
          </button>

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>

          <button
            onClick={handleSubmitSolution}
            disabled={isSubmitting}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-md shadow-emerald-600/30 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Evaluating Tests...' : 'Submit Solution'}</span>
          </button>
        </div>
      </div>

      {/* Dual Pane Layout (Left Info vs Right Editor) */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Pane (Tabs: Description, Concept Tutorial, Editorial, AI Mentor) */}
        <div className="lg:w-1/2 flex flex-col bg-slate-950/90 border-r border-slate-800/80 overflow-hidden">
          {/* Tabs Bar */}
          <div className="flex items-center space-x-1 px-3 py-2 bg-slate-900/80 border-b border-slate-800 overflow-x-auto select-none">
            <button
              onClick={() => setActiveTab('description')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'description'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Description</span>
            </button>

            <button
              onClick={() => setActiveTab('tutorial')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'tutorial'
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-400" />
              <span>Learn Concept First</span>
            </button>

            <button
              onClick={() => setActiveTab('editorial')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'editorial'
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Editorial (O(N) vs O(1))</span>
            </button>

            <button
              onClick={() => setActiveTab('mentor')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'mentor'
                  ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Guidance</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-200 text-xs leading-relaxed">
            {/* 1. Description Tab */}
            {activeTab === 'description' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-xl font-bold text-white tracking-tight">{problem.title}</h1>
                  <p className="text-xs text-slate-400 mt-1">{problem.summary}</p>
                </div>

                {/* Problem Markdown Body */}
                <div className="whitespace-pre-line text-slate-300 font-sans space-y-3">
                  {problem.descriptionMarkdown}
                </div>

                {/* Examples */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Examples</h3>
                  {problem.examples.map((ex, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 font-mono">
                      <div>
                        <span className="text-slate-500 font-sans font-semibold">Input: </span>
                        <span className="text-emerald-300">{ex.input}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans font-semibold">Output: </span>
                        <span className="text-brand-300">{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <div className="text-slate-400 font-sans text-[11px] pt-1 border-t border-slate-800/60">
                          <strong className="text-slate-300">Explanation: </strong> {ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Constraints</h3>
                  <ul className="list-disc pl-5 space-y-1 text-slate-400 font-mono">
                    {problem.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* 2. Visual Concept Tutorial Tab (For complete beginners!) */}
            {activeTab === 'tutorial' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-300 text-[10px] font-bold border border-brand-500/30 mb-2">
                    <BookOpen className="w-3 h-3" />
                    <span>Zero-Jargon Beginner Tutorial</span>
                  </div>
                  <h2 className="text-lg font-bold text-white">{problem.conceptTutorial.title}</h2>
                  <p className="text-xs text-brand-400 font-medium">{problem.conceptTutorial.subtitle}</p>
                </div>

                {/* Why This Matters */}
                <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 space-y-1">
                  <span className="text-xs font-bold text-indigo-300 flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Why This Matters</span>
                  </span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {problem.conceptTutorial.whyThisMatters}
                  </p>
                </div>

                {/* Plain English Breakdown */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Intuitive Explanation</h3>
                  <p className="text-slate-300 whitespace-pre-line leading-relaxed">
                    {problem.conceptTutorial.plainEnglishExplanation}
                  </p>
                </div>

                {/* Visual Diagram Box */}
                {problem.conceptTutorial.visualDiagramSnippet && (
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto">
                    <code>{problem.conceptTutorial.visualDiagramSnippet}</code>
                  </pre>
                )}

                {/* Step-by-Step Guide */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Step-by-Step Walkthrough</h3>
                  {problem.conceptTutorial.stepByStepGuide.map((step) => (
                    <div key={step.stepNumber} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                      <div className="flex items-center space-x-2">
                        <span className="w-5 h-5 rounded-full bg-brand-600/30 text-brand-300 flex items-center justify-center font-bold text-[10px]">
                          {step.stepNumber}
                        </span>
                        <h4 className="font-bold text-white text-xs">{step.title}</h4>
                      </div>
                      <p className="text-slate-400 text-[11px]">{step.description}</p>
                      {step.codeExample && (
                        <pre className="p-2 rounded bg-slate-950 text-brand-300 font-mono text-[11px] overflow-x-auto">
                          <code>{step.codeExample}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </div>

                {/* Common Beginner Pitfalls */}
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 space-y-2">
                  <span className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Common Beginner Pitfalls to Avoid</span>
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    {problem.conceptTutorial.commonBeginnerPitfalls.map((pitfall, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{pitfall}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* 3. Editorial Solution Tab */}
            {activeTab === 'editorial' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white">Algorithm Complexity & Editorial</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Understand time and space trade-offs</p>
                </div>

                {/* Brute Force vs Optimal Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <span className="text-xs font-bold text-rose-400">Brute Force Approach</span>
                    <p className="text-[11px] text-slate-300">{problem.editorial.bruteForceApproach.description}</p>
                    <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 space-y-0.5 font-mono">
                      <div>Time: <span className="text-rose-400">{problem.editorial.bruteForceApproach.timeComplexity}</span></div>
                      <div>Space: <span className="text-slate-300">{problem.editorial.bruteForceApproach.spaceComplexity}</span></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/50 space-y-2">
                    <span className="text-xs font-bold text-emerald-400">Optimal Approach (Target)</span>
                    <p className="text-[11px] text-slate-300">{problem.editorial.optimalApproach.description}</p>
                    <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 space-y-0.5 font-mono">
                      <div>Time: <span className="text-emerald-400 font-bold">{problem.editorial.optimalApproach.timeComplexity}</span></div>
                      <div>Space: <span className="text-slate-300">{problem.editorial.optimalApproach.spaceComplexity}</span></div>
                    </div>
                  </div>
                </div>

                {/* Optimal Code Walkthrough */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Optimal Solution Code</h3>
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed">
                    <code>{problem.editorial.optimalApproach.code}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* 4. AI Socratic Mentor Tab */}
            {activeTab === 'mentor' && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Socratic AI Mentor</h2>
                  <p className="text-xs text-slate-400">Ask for progressive hints without spoiling the entire challenge</p>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => handleAskMentor(lvl)}
                      className={`p-2 rounded-xl text-center text-xs font-bold border transition-all ${
                        mentorLevel === lvl
                          ? 'bg-amber-600/30 border-amber-500 text-amber-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Level {lvl}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  {mentorChatLogs.map((msg, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 whitespace-pre-line">
                      {msg}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane (Code Editor + Tabbed Test Cases / Output Console) */}
        <div className="lg:w-1/2 flex flex-col bg-[#0E131F] overflow-hidden">
          {/* Editor Header Bar */}
          <div className="h-10 bg-slate-950 px-3 flex items-center justify-between border-b border-slate-800 select-none">
            <div className="flex items-center space-x-2">
              <Code2 className="w-3.5 h-3.5 text-brand-400" />
              <select
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value as any)}
                className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-0.5 text-xs text-white outline-none font-mono"
              >
                <option value="javascript">JavaScript (ES6+)</option>
                <option value="python">Python 3</option>
              </select>
            </div>

            <button
              onClick={handleResetCode}
              className="p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-slate-900 transition-colors"
              title="Reset code template"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Main Code Editor Area */}
          <div className="flex-1 flex overflow-hidden font-mono text-xs relative">
            <div className="w-10 bg-slate-950/50 text-slate-600 text-right pr-2 pt-3 select-none leading-relaxed border-r border-slate-800/40">
              {lineNumbers.map((n) => (
                <div key={n} className="h-5">
                  {n}
                </div>
              ))}
            </div>

            <div className="flex-1 h-full">
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                spellCheck={false}
                className="w-full h-full p-3 bg-transparent text-slate-100 font-mono text-xs leading-relaxed outline-none resize-none focus:ring-0 whitespace-pre overflow-auto"
                style={{ tabSize: 2, lineHeight: '1.25rem' }}
              />
            </div>
          </div>

          {/* Bottom Test Panel (Test Cases & Results Console) */}
          <div className="h-60 bg-slate-950 border-t border-slate-800/90 flex flex-col font-mono text-xs">
            {/* Test Panel Header */}
            <div className="px-3 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between select-none">
              <div className="flex items-center space-x-2">
                <Terminal className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-[11px] font-bold text-slate-300 font-sans">TEST CASES & OUTPUT</span>
              </div>

              {lastResult && (
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      lastResult.passed
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                        : 'bg-rose-950/60 text-rose-300 border border-rose-800'
                    }`}
                  >
                    {lastResult.passed ? '✓ All Tests Passed' : '✗ Tests Failed'} ({lastResult.passedTests}/{lastResult.totalTests})
                  </span>
                  <span className="text-[10px] text-slate-500">{lastResult.runtimeMs}ms</span>
                </div>
              )}
            </div>

            {/* Test Case Tab Selector */}
            <div className="px-3 py-1.5 bg-slate-950 border-b border-slate-800/60 flex items-center space-x-1.5 overflow-x-auto select-none">
              {problem.sampleTestCases.map((tc, idx) => (
                <button
                  key={tc.id}
                  onClick={() => {
                    setActiveTestCaseIndex(idx);
                    setIsCustomMode(false);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeTestCaseIndex === idx && !isCustomMode
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Case {idx + 1}
                </button>
              ))}
            </div>

            {/* Active Test Case Input / Expected Output */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2 font-mono text-[11px] select-text">
              {lastResult && lastResult.results.length > 0 ? (
                <div className="space-y-2">
                  {lastResult.results.map((res, i) => (
                    <div
                      key={i}
                      className={`p-2.5 rounded-lg border ${
                        res.passed
                          ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-300'
                          : 'bg-rose-950/30 border-rose-800/60 text-rose-300'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5 font-bold">
                        {res.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        <span>{res.name} — {res.passed ? 'PASSED' : 'FAILED'}</span>
                      </div>
                      {res.errorMessage && (
                        <p className="text-[10px] text-rose-400 mt-1 pl-5">Error: {res.errorMessage}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-1.5 text-slate-300">
                  <div>
                    <span className="text-slate-500">Input: </span>
                    <span className="text-slate-200">{problem.sampleTestCases[activeTestCaseIndex]?.inputDisplay}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Expected Output: </span>
                    <span className="text-emerald-400">{problem.sampleTestCases[activeTestCaseIndex]?.expectedOutputDisplay}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
