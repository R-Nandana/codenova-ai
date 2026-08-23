import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  GraduationCap,
  Briefcase,
  Code2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  Award
} from 'lucide-react';
import { CareerGoalType, ExperienceLevelType, PreferredLanguageType } from '../../types/user';

export const OnboardingModal: React.FC = () => {
  const { user, completeOnboarding, setShowInitialAssessment } = useAppState();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form Fields
  const [name, setName] = useState(user.name || 'Alex Chen');
  const [collegeName, setCollegeName] = useState(user.collegeName || 'Stanford University');
  const [collegeDegree, setCollegeDegree] = useState(user.collegeDegree || 'B.S. in Computer Science');
  const [graduationYear, setGraduationYear] = useState<number>(user.graduationYear || 2027);

  const [careerGoal, setCareerGoal] = useState<CareerGoalType>(user.careerGoal || 'Backend Engineer');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevelType>(
    user.experienceLevel || 'Intermediate (Built small scripts / apps)'
  );
  const [preferredLanguage, setPreferredLanguage] = useState<PreferredLanguageType>(
    user.preferredLanguage || 'Python'
  );

  const [takeDiagnosticNow, setTakeDiagnosticNow] = useState(true);

  if (!user.isAuthenticated || user.onboardingCompleted) {
    return null;
  }

  const handleFinish = () => {
    completeOnboarding({
      name: name.trim() || 'Developer',
      collegeName: collegeName.trim() || 'University',
      collegeDegree: collegeDegree.trim() || 'B.S. in Computer Science',
      graduationYear,
      careerGoal,
      experienceLevel,
      preferredLanguage
    });

    if (takeDiagnosticNow) {
      setShowInitialAssessment(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-[#111827] border border-slate-700 rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative text-slate-100 overflow-hidden">
        {/* Header & Steps Indicator */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider font-mono">
                CODENOVA ONBOARDING
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-400">Step {step} of 3</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">
              {step === 1 && 'Academic & College Identity'}
              {step === 2 && 'Career Goal & Experience'}
              {step === 3 && 'Skill Diagnostic Calibration'}
            </h2>
          </div>

          <div className="flex items-center space-x-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  step === s ? 'bg-brand-500 w-6' : step > s ? 'bg-emerald-500' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Academic & College Details */}
        {step === 1 && (
          <div className="py-6 space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              CodeNova tailors project difficulty and interview preparation to your current collegiate track.
            </p>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Chen"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">College / University Name</label>
              <input
                type="text"
                required
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="e.g. Stanford University / IIT / Georgia Tech"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Degree / Major</label>
                <select
                  value={collegeDegree}
                  onChange={(e) => setCollegeDegree(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-brand-500"
                >
                  <option value="B.S. in Computer Science">B.S. / B.Tech in Computer Science</option>
                  <option value="B.S. in Information Technology">B.S. in Information Technology</option>
                  <option value="B.S. in AI & Data Science">B.S. in AI & Data Science</option>
                  <option value="M.S. in Computer Science">M.S. in Computer Science</option>
                  <option value="Self-Taught / Bootcamp">Self-Taught / Bootcamp Track</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Graduation Year</label>
                <select
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-brand-500"
                >
                  <option value={2025}>2025 (Immediate Placement)</option>
                  <option value={2026}>2026 (Senior Year)</option>
                  <option value={2027}>2027 (Junior Year)</option>
                  <option value={2028}>2028 (Sophomore Year)</option>
                  <option value={2029}>2029 (Freshman Year)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Target Career Direction & Language */}
        {step === 2 && (
          <div className="py-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Target Software Engineering Role</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(
                  [
                    'Backend Engineer',
                    'Full-Stack Developer',
                    'Frontend Engineer',
                    'AI / Data Engineer'
                  ] as CareerGoalType[]
                ).map((role) => (
                  <div
                    key={role}
                    onClick={() => setCareerGoal(role)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      careerGoal === role
                        ? 'bg-brand-950/50 border-brand-500 text-white shadow-sm'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-xs font-medium">{role}</span>
                    {careerGoal === role && <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Current Experience Level</label>
              <div className="space-y-2">
                {(
                  [
                    'Beginner (Learning syntax & basics)',
                    'Intermediate (Built small scripts / apps)',
                    'Placement & Internship Ready (Preparing for interviews)'
                  ] as ExperienceLevelType[]
                ).map((lvl) => (
                  <div
                    key={lvl}
                    onClick={() => setExperienceLevel(lvl)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      experienceLevel === lvl
                        ? 'bg-brand-950/50 border-brand-500 text-white shadow-sm'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-xs">{lvl}</span>
                    {experienceLevel === lvl && <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Primary Preferred Language</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['Python', 'JavaScript / TypeScript', 'Java', 'C++'] as PreferredLanguageType[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setPreferredLanguage(lang)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      preferredLanguage === lang
                        ? 'bg-indigo-600/30 border-indigo-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Diagnostic Skill Assessment Calibration */}
        {step === 3 && (
          <div className="py-6 space-y-5">
            <div className="p-4 rounded-2xl bg-brand-950/30 border border-brand-800/50 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Evidence-Based Skill Calibration</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                CodeNova uses a quick 4-question diagnostic check to establish your verified baseline in <strong className="text-white">Python</strong>, <strong className="text-white">SQL</strong>, <strong className="text-white">Testing</strong>, and <strong className="text-white">APIs</strong>.
              </p>
            </div>

            <div className="space-y-3">
              <div
                onClick={() => setTakeDiagnosticNow(true)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  takeDiagnosticNow
                    ? 'bg-brand-950/40 border-brand-500 text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                    takeDiagnosticNow ? 'border-brand-400 bg-brand-500 text-white' : 'border-slate-600'
                  }`}
                >
                  {takeDiagnosticNow && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">
                    Take 2-Minute Diagnostic Skill Check (Recommended)
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Calibrates initial skill ratings with verified diagnostic evidence.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setTakeDiagnosticNow(false)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  !takeDiagnosticNow
                    ? 'bg-brand-950/40 border-brand-500 text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                    !takeDiagnosticNow ? 'border-brand-400 bg-brand-500 text-white' : 'border-slate-600'
                  }`}
                >
                  {!takeDiagnosticNow && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">
                    Start with Foundational Baseline Profile
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Jump straight into project recommendations and build evidence on the fly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as any)}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-brand-600/25"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-emerald-600/30"
            >
              <span>Enter CodeNova Platform</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
