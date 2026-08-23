import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { GoogleAccountPickerModal, GoogleAccount } from './GoogleAccountPickerModal';
import {
  Code2,
  ShieldCheck,
  Sparkles,
  BookOpen,
  Terminal,
  Award,
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  Zap
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { loginWithGoogle, loginWithEmail } = useAppState();
  const [showGooglePicker, setShowGooglePicker] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const handleGoogleSelect = (account: GoogleAccount) => {
    loginWithGoogle({
      name: account.name,
      email: account.email,
      avatar: account.avatar,
      college: account.college
    });
    setShowGooglePicker(false);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    loginWithEmail(
      emailInput.trim(),
      nameInput.trim() || emailInput.split('@')[0]
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0D14] flex flex-col lg:flex-row text-slate-100 font-sans selection:bg-brand-500/30 selection:text-brand-200">
      {/* Left Column: Brand Hero & Differentiators */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-between bg-gradient-to-br from-[#0B0F19] via-[#0E1526] to-[#12142E] border-b lg:border-b-0 lg:border-r border-slate-800 relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-xl shadow-brand-500/20">
              <Code2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-black tracking-tight text-white font-mono">
                  CODE<span className="text-brand-400">NOVA</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-bold border border-brand-500/30">
                  PLATFORM 2.0
                </span>
              </div>
              <p className="text-xs text-slate-400 font-semibold tracking-wide">
                Learn. Build. Understand. Prove It.
              </p>
            </div>
          </div>

          {/* Tagline & Mission */}
          <div className="mt-12 space-y-4 max-w-lg">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 text-xs font-semibold border border-brand-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Assistance is Allowed. Understanding is Required.</span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Don't just generate code.<br />
              <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Prove you understand it.
              </span>
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              CodeNova helps college CS/IT students and developers turn programming concepts into real, tested, portfolio-grade projects and defend them in technical interviews.
            </p>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center space-x-2 text-brand-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Understanding Verification</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Live code modification, architectural explanations, and independent reimplementation checks.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-xs">
              <Terminal className="w-4 h-4" />
              <span>6-Tier Pedagogical AI Mentor</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Socratic guidance from subtle hints to pseudocode—never a blind code dumping machine.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
              <BookOpen className="w-4 h-4" />
              <span>Knowledge-Gap Engine</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Automatic weakness detection with bite-sized remediation and immediate reassessment.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center space-x-2 text-purple-400 font-bold text-xs">
              <Award className="w-4 h-4" />
              <span>Placement & Interview Defense</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Dynamic AI mock interviews and evidence-backed portfolio cards for recruiters.
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 relative z-10">
          <span>Demonstrated Capability &gt; Vanity Metrics</span>
          <span>Zero AI Cheating Accusations</span>
        </div>
      </div>

      {/* Right Column: Sign In & Onboarding Entry */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-[#0B0F19] relative">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {authMode === 'signin' ? 'Welcome to CodeNova' : 'Create Your Account'}
            </h2>
            <p className="text-xs text-slate-400">
              Sign in to start building projects and verifying your genuine understanding.
            </p>
          </div>

          {/* Primary Action: Continue with Google */}
          <div className="space-y-4">
            <button
              onClick={() => setShowGooglePicker(true)}
              className="w-full flex items-center justify-center space-x-3 py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs transition-all shadow-xl shadow-white/5 hover:shadow-white/10 hover:scale-[1.01] active:scale-[0.99] border border-slate-200"
            >
              {/* Google G Icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.29 21.39 7.35 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.94 0 12s.46 3.84 1.26 5.42l4.02-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.29 2.61 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Quick Demo Student Sign-in */}
            <button
              onClick={() => {
                loginWithGoogle({
                  name: 'Alex Chen',
                  email: 'alex.chen.cs@gmail.com',
                  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
                  college: 'Stanford University'
                });
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-brand-600/10 hover:bg-brand-600/20 text-brand-300 border border-brand-500/30 text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-brand-400" />
              <span>Quick 1-Click Demo Login (Alex Chen)</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center space-x-3 my-6">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
              Or with Email
            </span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            {authMode === 'signup' && (
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Smith"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="student@university.edu"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                />
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Password</label>
                {authMode === 'signin' && (
                  <button type="button" className="text-[10px] text-brand-400 hover:underline">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                />
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs transition-all shadow-lg shadow-brand-600/25 flex items-center justify-center space-x-2"
            >
              <span>{authMode === 'signin' ? 'Sign In to Workspace' : 'Create Student Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Toggle between Sign In / Sign Up */}
          <div className="text-center text-xs text-slate-400">
            {authMode === 'signin' ? (
              <p>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setAuthMode('signup')}
                  className="text-brand-400 hover:underline font-semibold"
                >
                  Create one now
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setAuthMode('signin')}
                  className="text-brand-400 hover:underline font-semibold"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Google Account Picker Modal */}
      <GoogleAccountPickerModal
        isOpen={showGooglePicker}
        onClose={() => setShowGooglePicker(false)}
        onSelectAccount={handleGoogleSelect}
      />
    </div>
  );
};
