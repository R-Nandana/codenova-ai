import React, { useState } from 'react';
import { X, UserPlus, ShieldCheck, Check, ArrowRight } from 'lucide-react';

export interface GoogleAccount {
  name: string;
  email: string;
  avatar: string;
  college?: string;
}

const PRESET_GOOGLE_ACCOUNTS: GoogleAccount[] = [
  {
    name: 'Alex Chen',
    email: 'alex.chen.cs@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    college: 'Stanford University'
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma.tech@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    college: 'Indian Institute of Technology'
  },
  {
    name: 'Marcus Vance',
    email: 'marcus.vance.dev@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    college: 'UC Berkeley'
  }
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelectAccount: (account: GoogleAccount) => void;
}

export const GoogleAccountPickerModal: React.FC<Props> = ({ isOpen, onClose, onSelectAccount }) => {
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');

  if (!isOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customEmail.trim()) return;

    onSelectAccount({
      name: customName.trim(),
      email: customEmail.trim().toLowerCase().includes('@') ? customEmail.trim() : `${customEmail.trim()}@gmail.com`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(customName)}`
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1E2433] border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl relative text-slate-100 overflow-hidden">
        {/* Top Google Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-700/60">
          <div className="flex items-center space-x-2.5">
            {/* Google Logo SVG */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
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
            <span className="text-sm font-semibold text-white">Sign in with Google</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-4">
          <p className="text-xs text-slate-300 font-medium">
            Choose an account to continue to <strong className="text-brand-400 font-mono">CodeNova</strong>
          </p>

          {!isCustomMode ? (
            <div className="mt-4 space-y-2">
              {PRESET_GOOGLE_ACCOUNTS.map((acc, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectAccount(acc)}
                  className="flex items-center justify-between p-3 rounded-2xl border border-slate-700/60 bg-slate-900/60 hover:bg-slate-800/80 hover:border-brand-500/50 cursor-pointer transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={acc.avatar}
                      alt={acc.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-700 group-hover:ring-brand-500 transition-all"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-brand-300 transition-colors">
                        {acc.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono">{acc.email}</p>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-brand-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}

              {/* Use another account option */}
              <div
                onClick={() => setIsCustomMode(true)}
                className="flex items-center space-x-3 p-3 rounded-2xl border border-dashed border-slate-700 hover:border-slate-500 cursor-pointer text-slate-400 hover:text-slate-200 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                  <UserPlus className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium">Use another Google account</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="mt-4 space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Smith"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1">Google Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. jordan.smith@gmail.com"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 outline-none focus:border-brand-500"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCustomMode(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md shadow-brand-600/30"
                >
                  Sign In with Google
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Security Footer Notice */}
        <div className="pt-3 border-t border-slate-700/60 flex items-center space-x-1.5 text-[10px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>CodeNova requests standard email and profile identity only.</span>
        </div>
      </div>
    </div>
  );
};
