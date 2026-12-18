import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, CheckCircle2, Circle, ExternalLink, GraduationCap, Play, RotateCcw } from 'lucide-react';

type Resource = {
  id: string; title: string; provider: string; instructor: string; language: string;
  level: string; duration: string; url: string; topic: string; objectives: string[];
  why: string; questions: { prompt: string; options: string[]; answer: number; explanation: string }[];
};

const resources: Resource[] = [
  {
    id: 'python-everybody', title: 'Python for Everybody: Getting Started with Python', provider: 'freeCodeCamp / University of Michigan',
    instructor: 'Dr. Charles Severance (Dr. Chuck)', language: 'English', level: 'Beginner', duration: '14-hour course',
    url: 'https://www.freecodecamp.org/news/python-for-everybody/', topic: 'Python fundamentals',
    objectives: ['Trace variables, expressions, and statements', 'Explain conditional execution and loops', 'Use lists and dictionaries to organize data'],
    why: 'A free beginner course from a named University of Michigan instructor. It covers core Python concepts before data structures.',
    questions: [
      { prompt: 'What does a dictionary lookup by key usually provide?', options: ['Average constant-time lookup using a hash table', 'A scan through every value in all cases', 'Automatic sorting of the dictionary'], answer: 0, explanation: 'Python dictionaries use hash tables, so lookup is average O(1), though worst-case behavior can be slower.' },
      { prompt: 'What is printed by this code?\nvalues = [3, 5]\nprint(values[1])', options: ['3', '5', '1'], answer: 1, explanation: 'Python list indices start at zero, so index 1 refers to the second item, 5.' },
      { prompt: 'Why use a loop to process a list of records?', options: ['To apply an operation to each item without duplicating code', 'To make the list immutable', 'To guarantee every item is unique'], answer: 0, explanation: 'A loop repeats the same operation over items; it does not change uniqueness or mutability by itself.' },
    ]
  },
  {
    id: 'python-crash', title: 'Free Python Crash Course', provider: 'freeCodeCamp', instructor: 'Bobby Stearman', language: 'English', level: 'Beginner', duration: '3-hour course',
    url: 'https://www.freecodecamp.org/news/free-python-crash-course/', topic: 'Python fundamentals',
    objectives: ['Practice Python collections', 'Read loops and conditionals', 'Recognize exceptions and classes'],
    why: 'A free beginner course with an identified instructor and broad coverage of Python syntax and core concepts.',
    questions: [
      { prompt: 'What does a dictionary lookup by key usually provide?', options: ['Average constant-time lookup using a hash table', 'A scan through every value in all cases', 'Automatic sorting of the dictionary'], answer: 0, explanation: 'Python dictionaries use hash tables, so lookup is average O(1), though worst-case behavior can be slower.' },
      { prompt: 'What is printed by this code?\nvalues = [3, 5]\nprint(values[1])', options: ['3', '5', '1'], answer: 1, explanation: 'Python list indices start at zero, so index 1 refers to the second item, 5.' },
    ]
  }
];

type RecordState = { done: string[]; saved: string[]; notes: Record<string, string>; scores: Record<string, { correct: number; total: number; at: string }> };
const storageKey = 'codenova.learning.v1';
const emptyState: RecordState = { done: [], saved: [], notes: {}, scores: {} };

export const SkillProfileView: React.FC = () => {
  const [state, setState] = useState<RecordState>(() => {
    try { return { ...emptyState, ...JSON.parse(localStorage.getItem(storageKey) || '{}') }; } catch { return emptyState; }
  });
  const [activeId, setActiveId] = useState(resources[0].id);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const active = useMemo(() => resources.find(r => r.id === activeId) || resources[0], [activeId]);
  const score = state.scores[active.id];

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(state)); }, [state]);
  const update = (patch: Partial<RecordState>) => setState(prev => ({ ...prev, ...patch }));
  const submit = () => {
    const correct = active.questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
    update({ scores: { ...state.scores, [active.id]: { correct, total: active.questions.length, at: new Date().toISOString() } } });
    setSubmitted(true);
  };

  return <div className="max-w-7xl mx-auto py-7 px-4 sm:px-6 lg:px-8 space-y-6">
    <header>
      <p className="text-xs font-bold text-brand-400 uppercase tracking-wider">LEARN · HUMAN INSTRUCTORS</p>
      <h1 className="text-2xl font-bold text-white mt-2">Learn from real educators</h1>
      <p className="text-sm text-slate-400 mt-2 max-w-3xl">Choose a free instructor-led resource, keep notes, then check your understanding. Learning activity is saved in this browser and is not synced to an account.</p>
    </header>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <aside className="lg:col-span-4 space-y-3" aria-label="Learning resources">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Python · Beginner</h2>
        {resources.map(resource => <button key={resource.id} onClick={() => { setActiveId(resource.id); setAnswers({}); setSubmitted(false); }} className={`w-full text-left p-4 rounded-xl border transition-colors ${resource.id === activeId ? 'bg-slate-800 border-brand-500/50' : 'bg-slate-900 border-slate-800 hover:border-slate-600'}`}>
          <span className="text-sm font-semibold text-white block">{resource.title}</span><span className="text-xs text-slate-400 mt-2 block">{resource.provider} · {resource.duration}</span>
          <span className="text-xs text-brand-300 mt-2 block">{state.done.includes(resource.id) ? 'Lesson marked complete' : resource.level}</span>
        </button>)}
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 text-xs text-slate-400">Progress overview: {state.done.length}/{resources.length} lessons marked complete · {Object.keys(state.scores).length} assessments submitted.</div>
      </aside>
      <section className="lg:col-span-8 space-y-5">
        <article className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4"><div><span className="text-xs text-brand-300">{active.provider}</span><h2 className="text-xl font-bold text-white mt-1">{active.title}</h2><p className="text-sm text-slate-300 mt-2 flex items-center gap-2"><GraduationCap className="w-4 h-4"/> Instructor: {active.instructor}</p></div><button aria-label="Bookmark resource" onClick={() => update({ saved: state.saved.includes(active.id) ? state.saved.filter(id => id !== active.id) : [...state.saved, active.id] })} className="p-2 text-slate-300 hover:text-amber-300"><Bookmark className={`w-5 h-5 ${state.saved.includes(active.id) ? 'fill-amber-400 text-amber-400' : ''}`}/></button></div>
          <p className="text-xs text-slate-400 mt-4">{active.level} · {active.duration} · {active.language} · Free access listed by the publisher</p>
          <p className="text-sm text-slate-300 mt-4">{active.why}</p>
          <h3 className="text-sm font-semibold text-white mt-5">Learning objectives</h3><ul className="mt-2 space-y-2">{active.objectives.map(o => <li key={o} className="text-sm text-slate-300 flex gap-2"><CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0"/>{o}</li>)}</ul>
          <a href={active.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-5 px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold">Open lesson <ExternalLink className="w-4 h-4"/></a>
          <button onClick={() => update({ done: state.done.includes(active.id) ? state.done : [...state.done, active.id] })} className="ml-3 mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 text-sm text-slate-200">{state.done.includes(active.id) ? <CheckCircle2 className="w-4 h-4 text-teal-400"/> : <Circle className="w-4 h-4"/>} Mark lesson complete</button>
        </article>
        <article className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
          <h3 className="text-base font-bold text-white">Personal notes</h3><textarea aria-label="Personal lesson notes" value={state.notes[active.id] || ''} onChange={e => update({ notes: { ...state.notes, [active.id]: e.target.value } })} placeholder="Write your own notes…" className="mt-3 min-h-24 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-brand-500"/><p className="text-xs text-slate-500 mt-2">Saved automatically in this browser.</p>
        </article>
        <article className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
          <div className="flex justify-between items-center"><h3 className="text-base font-bold text-white">Understanding check</h3>{submitted && <button onClick={() => { setAnswers({}); setSubmitted(false); }} className="text-xs text-brand-300 flex gap-1"><RotateCcw className="w-3 h-3"/> Retake</button>}</div>
          <p className="text-xs text-slate-400 mt-1">Answer each question independently. Results reflect these submitted answers only.</p>
          {active.questions.map((q, i) => <fieldset key={q.prompt} className="mt-5"><legend className="text-sm text-slate-200 whitespace-pre-line">{i + 1}. {q.prompt}</legend><div className="mt-2 space-y-2">{q.options.map((option, oi) => <label key={option} className="flex items-start gap-2 text-sm text-slate-300 cursor-pointer"><input type="radio" name={`q${i}`} checked={answers[i] === oi} disabled={submitted} onChange={() => setAnswers({ ...answers, [i]: oi })} className="mt-1 accent-indigo-500"/>{option}</label>)}</div>{submitted && <p className={`text-xs mt-2 ${answers[i] === q.answer ? 'text-teal-300' : 'text-amber-300'}`}>{answers[i] === q.answer ? 'Correct. ' : 'Review. '}{q.explanation}</p>}</fieldset>)}
          {!submitted ? <button onClick={submit} disabled={Object.keys(answers).length !== active.questions.length} className="mt-5 px-4 py-2.5 rounded-lg bg-brand-600 disabled:opacity-40 text-sm font-semibold text-white">Submit answers</button> : <p className="mt-5 text-sm text-teal-300">Recorded result: {state.scores[active.id]?.correct}/{state.scores[active.id]?.total} correct. This is a local practice result, not a verified skill rating.</p>}
        </article>
      </section>
    </div>
  </div>;
};
