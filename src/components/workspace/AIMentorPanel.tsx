import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ASSISTANCE_TIERS, AssistanceLevel, MentorMessage } from '../../types/mentor';
import { AIMentorService } from '../../services/aiMentorService';
import {
  Bot,
  Send,
  Sparkles,
  HelpCircle,
  ChevronRight,
  BookOpen,
  Code,
  ShieldCheck,
  AlertCircle,
  Lightbulb
} from 'lucide-react';

export const AIMentorPanel: React.FC = () => {
  const { activeProject, activeTaskId, workspaceFiles } = useAppState();
  const [selectedLevel, setSelectedLevel] = useState<AssistanceLevel>(1);
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: 'mentor_init',
      sender: 'mentor',
      text: `👋 Hello Alex! I'm your **CodeNova AI Mentor**.\n\nI won't just dump raw code solutions—I'm here to build your genuine understanding and problem-solving capability. Select your desired assistance level below or ask any question!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      assistanceLevel: 1,
      isSocraticQuestion: false
    }
  ]);

  // Find active task
  let currentTask = activeProject.milestones[0]?.tasks[0];
  for (const ms of activeProject.milestones) {
    const t = ms.tasks.find(x => x.id === activeTaskId);
    if (t) {
      currentTask = t;
      break;
    }
  }

  const handleRequestAssistance = (level: AssistanceLevel) => {
    setSelectedLevel(level);
    const mainCode = workspaceFiles['/src/expense_tracker.js']?.content || '';
    const mentorReply = AIMentorService.generateResponse(
      currentTask || activeProject.milestones[0].tasks[0],
      level,
      userPrompt,
      mainCode
    );

    setMessages(prev => [
      ...prev,
      {
        id: 'user_req_' + Date.now(),
        sender: 'user',
        text: `Requested ${ASSISTANCE_TIERS[level].name}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        assistanceLevel: level
      },
      mentorReply
    ]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim()) return;

    const userMsg: MentorMessage = {
      id: 'user_' + Date.now(),
      sender: 'user',
      text: userPrompt.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const mainCode = workspaceFiles['/src/expense_tracker.js']?.content || '';
    const mentorReply = AIMentorService.generateResponse(
      currentTask || activeProject.milestones[0].tasks[0],
      selectedLevel,
      userPrompt,
      mainCode
    );

    setMessages(prev => [...prev, userMsg, mentorReply]);
    setUserPrompt('');
  };

  return (
    <div className="w-80 md:w-96 bg-slate-950/90 border-l border-slate-800/80 flex flex-col h-full select-none">
      {/* Mentor Header */}
      <div className="p-3.5 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 rounded-lg bg-brand-600/30 border border-brand-500/40 flex items-center justify-center">
            <Bot className="w-4 h-4 text-brand-400" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold text-white">AI MENTOR</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800">
                Socratic
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Pedagogical Guidance System</p>
          </div>
        </div>
      </div>

      {/* 6-Tier Assistance Hierarchy Selector (Section 20) */}
      <div className="p-2.5 bg-slate-900/40 border-b border-slate-800/80">
        <div className="flex items-center justify-between mb-1.5 px-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Assistance Tier (Level {selectedLevel})
          </span>
          <span className="text-[10px] text-brand-400 font-mono">Learner Choice</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {([1, 2, 3, 4, 5, 6] as AssistanceLevel[]).map((lvl) => {
            const tier = ASSISTANCE_TIERS[lvl];
            const isSelected = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                onClick={() => handleRequestAssistance(lvl)}
                className={`px-2 py-1.5 rounded-lg text-[10px] font-semibold text-left transition-all border ${
                  isSelected
                    ? `${tier.badgeColor} shadow-sm`
                    : 'bg-slate-950/40 text-slate-400 border-slate-800/80 hover:bg-slate-800/40 hover:text-slate-200'
                }`}
                title={tier.pedagogicalIntent}
              >
                <div className="truncate font-bold">L{lvl}: {tier.name.split(':')[1]?.trim() || tier.name}</div>
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-slate-500 mt-1.5 px-1 leading-tight">
          {ASSISTANCE_TIERS[selectedLevel].shortDescription}
        </p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 font-sans">
        {messages.map((msg) => {
          const isMentor = msg.sender === 'mentor';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMentor ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[90%] p-3 rounded-xl text-xs leading-relaxed ${
                  isMentor
                    ? 'bg-slate-900/90 border border-slate-800 text-slate-200 shadow-sm'
                    : 'bg-brand-600 text-white shadow-sm'
                }`}
              >
                {/* Level indicator pill */}
                {msg.assistanceLevel && isMentor && (
                  <div className="mb-2">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${ASSISTANCE_TIERS[msg.assistanceLevel].badgeColor}`}>
                      {ASSISTANCE_TIERS[msg.assistanceLevel].name}
                    </span>
                  </div>
                )}

                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.followUpPrompt && (
                  <div className="mt-3 p-2 rounded-lg bg-brand-950/40 border border-brand-800/50 text-brand-300 text-[11px] font-medium flex items-start space-x-1.5">
                    <HelpCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>{msg.followUpPrompt}</span>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
            </div>
          );
        })}
      </div>

      {/* Chat Input */}
      <form onSubmit={handleSendMessage} className="p-2.5 bg-slate-900/60 border-t border-slate-800/80">
        <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5">
          <input
            type="text"
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Ask mentor or answer prompt..."
            className="flex-1 bg-transparent text-xs text-slate-200 outline-none placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={!userPrompt.trim()}
            className="p-1 text-brand-400 hover:text-brand-300 disabled:opacity-30"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};
