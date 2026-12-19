import React, { useState, useRef, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { useAppState, ActiveTab } from '../../context/AppStateContext';
import {
  Code2,
  BookOpen,
  FolderGit2,
  Terminal,
  ShieldCheck,
  Briefcase,
  MessageSquareCode,
  RotateCcw,
  Sparkles,
  Award,
  AlertTriangle,
  LogOut,
  User,
  GraduationCap,
  ChevronDown,
  Settings
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    user,
    activeGaps,
    setShowInitialAssessment,
    resetToDemoState,
    logout,
    updateUserProfile
  } = useAppState();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Award className="w-4 h-4" /> },
    { id: 'practice', label: 'Practice Arena', icon: <Code2 className="w-4 h-4" /> },
    { id: 'learn', label: 'Skills & Concepts', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'catalog', label: 'Project Catalog', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'workspace', label: 'Workspace', icon: <Terminal className="w-4 h-4" /> },
    { id: 'prove', label: 'Prove Understanding', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'portfolio', label: 'Portfolio', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'interview', label: 'Mock Interview', icon: <MessageSquareCode className="w-4 h-4" /> }
  ];

  const handleReopenOnboarding = () => {
    setShowUserMenu(false);
    updateUserProfile({ onboardingCompleted: false });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tagline */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-black tracking-tight text-white font-mono">
                  CODE<span className="text-brand-400">NOVA</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30">
                  VERIFIED LEARNING
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Learn. Build. Understand. Prove It.</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-600/20 text-brand-300 border border-brand-500/40 shadow-sm shadow-brand-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Profile & Diagnostic Controls */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            {activeGaps.length > 0 && (
              <div className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{activeGaps.length} Active Gap</span>
              </div>
            )}

            <button
              onClick={() => setShowInitialAssessment(true)}
              className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
              title="Retake Skill Diagnostic Assessment"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Skill Check</span>
            </button>

            <button
              onClick={resetToDemoState}
              className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
              title="Reset Demo State"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Profile Dropdown Menu */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 pl-2 border-l border-slate-800 hover:opacity-90 transition-opacity"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full ring-2 ring-brand-500/30 object-cover"
                />
                <div className="hidden xl:block text-left">
                  <p className="text-xs font-semibold text-slate-200 leading-none">{user.name}</p>
                  <p className="text-[10px] text-brand-400 font-mono mt-1">{user.careerGoal}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {/* Dropdown Popover */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-[#111827] border border-slate-700 rounded-2xl p-4 shadow-2xl z-50 text-slate-200 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-brand-500/50"
                    />
                    <div className="overflow-hidden">
                      <h4 className="text-xs font-bold text-white truncate">{user.name}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{user.email || 'student@university.edu'}</p>
                    </div>
                  </div>

                  <div className="py-3 space-y-2 text-xs text-slate-300 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="w-4 h-4 text-brand-400 shrink-0" />
                      <span className="truncate">{user.collegeName}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span className="truncate">{user.careerGoal} ({user.graduationYear})</span>
                    </div>
                  </div>

                  <div className="pt-2 space-y-1">
                    <button
                      onClick={handleReopenOnboarding}
                      className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 text-slate-400" />
                      <span>Edit Student Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                      }}
                      className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
