import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserSkillProfile, SkillLevel } from '../types/skills';
import { Project, ProjectTask, TaskStatus, WorkspaceFile } from '../types/projects';
import { UserProfile, CareerGoalType, ExperienceLevelType, PreferredLanguageType } from '../types/user';
import { KnowledgeGap } from '../types/knowledgeGap';
import { GitHubConnectionState } from '../types/github';
import { PortfolioProfile, PortfolioProjectCard } from '../types/portfolio';
import { InterviewSession, InterviewReadinessReport } from '../types/interview';
import { UnderstandingEvidenceReport, UnderstandingScoreRubric } from '../types/understanding';

import { INITIAL_DEFAULT_SKILLS } from '../data/defaultSkills';
import { PROJECT_CATALOG } from '../data/projectCatalog';
import { SkillProfileService } from '../services/skillProfileService';
import { RecommendationEngine } from '../services/recommendationEngine';
import { GitHubService } from '../services/githubService';
import { KnowledgeGapEngine } from '../services/knowledgeGapEngine';
import { InterviewEngine } from '../services/interviewEngine';

export type ActiveTab = 'dashboard' | 'learn' | 'practice' | 'catalog' | 'workspace' | 'prove' | 'portfolio' | 'interview';

const STORAGE_KEY_USER = 'codenova_user_profile_v2';
const STORAGE_KEY_SKILLS = 'codenova_user_skills_v2';

const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'user_alex',
  name: 'Alex Chen',
  email: 'alex.chen.cs@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  collegeName: 'Stanford University',
  collegeDegree: 'B.S. in Computer Science',
  graduationYear: 2027,
  careerGoal: 'Backend Engineer',
  experienceLevel: 'Intermediate (Built small scripts / apps)',
  preferredLanguage: 'Python',
  isAuthenticated: false, // Starts on login page
  onboardingCompleted: false,
  initialAssessmentCompleted: true,
  totalProjectsCompleted: 1,
  verifiedConceptsCount: 14,
  knowledgeGapsResolvedCount: 3,
  historyCapabilityGain: [
    {
      period: 'Before CodeNova',
      skills: {
        python_lang: 'Developing',
        sql_db: 'Beginner',
        testing_qa: 'Beginner',
        rest_apis: 'Beginner'
      }
    },
    {
      period: 'Current Demonstrated State',
      skills: {
        python_lang: 'Strong',
        sql_db: 'Developing',
        testing_qa: 'Developing',
        rest_apis: 'Developing'
      }
    }
  ]
};

interface AppStateContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: UserProfile;
  skillProfile: UserSkillProfile;
  projects: Project[];
  activeProject: Project;
  activeMilestoneId: string;
  activeTaskId: string;
  workspaceFiles: Record<string, WorkspaceFile>;
  setWorkspaceFiles: React.Dispatch<React.SetStateAction<Record<string, WorkspaceFile>>>;
  activeGaps: KnowledgeGap[];
  githubState: GitHubConnectionState;
  portfolio: PortfolioProfile;
  interviewSession: InterviewSession | null;
  interviewReport: InterviewReadinessReport | null;
  showInitialAssessment: boolean;
  setShowInitialAssessment: (show: boolean) => void;
  showUnderstandingModal: boolean;
  setShowUnderstandingModal: (show: boolean) => void;
  showRemediationDrawer: boolean;
  setShowRemediationDrawer: (show: boolean) => void;
  selectedGapForRemediation: KnowledgeGap | null;
  setSelectedGapForRemediation: (gap: KnowledgeGap | null) => void;

  // Auth & Onboarding Actions
  loginWithGoogle: (account: { name: string; email: string; avatar: string; college?: string }) => void;
  loginWithEmail: (email: string, name: string) => void;
  completeOnboarding: (details: Partial<UserProfile>) => void;
  updateUserProfile: (details: Partial<UserProfile>) => void;
  logout: () => void;

  // Learning & Project Actions
  selectProject: (projectId: string) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  updateFileContent: (filePath: string, content: string) => void;
  completeInitialAssessment: (answers: Record<string, string>) => void;
  submitUnderstandingCheck: (rubric: UnderstandingScoreRubric, hasSqlGap?: boolean) => UnderstandingEvidenceReport;
  resolveKnowledgeGap: (gapId: string) => void;
  pushGitHubMilestone: (commitMessage: string) => void;
  startMockInterview: (projectId: string) => void;
  submitInterviewAnswer: (answer: string) => void;
  finishMockInterview: () => void;
  resetToDemoState: () => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // User Profile
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load user profile from storage', e);
    }
    return DEFAULT_USER_PROFILE;
  });

  // Dynamic Skill Profile
  const [skillProfile, setSkillProfile] = useState<UserSkillProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SKILLS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load skills from storage', e);
    }
    return INITIAL_DEFAULT_SKILLS;
  });

  // Save to LocalStorage whenever user changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SKILLS, JSON.stringify(skillProfile));
    } catch (e) {}
  }, [skillProfile]);

  // Projects & Catalog
  const [projects, setProjects] = useState<Project[]>(() => {
    return RecommendationEngine.rankProjects(PROJECT_CATALOG, skillProfile);
  });

  const [activeProject, setActiveProject] = useState<Project>(PROJECT_CATALOG[0]);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('ms_1');
  const [activeTaskId, setActiveTaskId] = useState<string>('task_1_1');

  // Workspace Files
  const [workspaceFiles, setWorkspaceFiles] = useState<Record<string, WorkspaceFile>>(() => {
    const fileMap: Record<string, WorkspaceFile> = {};
    PROJECT_CATALOG[0].initialFiles.forEach(f => {
      fileMap[f.path] = f;
    });
    return fileMap;
  });

  // Active Knowledge Gaps
  const [activeGaps, setActiveGaps] = useState<KnowledgeGap[]>([
    KnowledgeGapEngine.createGap(
      'sql_db',
      'SQL & Databases',
      'sql_joins',
      'SQL Table JOINs (INNER vs. LEFT)',
      'explanation_miss',
      [
        'Demonstrated uncertainty when differentiating INNER JOIN vs LEFT JOIN on unmatched budget items.',
        'Failed relational query test in Milestone 2 mock test run.'
      ]
    )
  ]);

  // GitHub State
  const [githubState, setGithubState] = useState<GitHubConnectionState>(GitHubService.getInitialState());

  // Portfolio State
  const [portfolio, setPortfolio] = useState<PortfolioProfile>({
    studentName: user.name,
    headline: `Aspiring ${user.careerGoal} | ${user.collegeDegree} (${user.collegeName})`,
    bio: 'CS student building tested, evidence-verified applications. Passionate about API architecture, resilient storage layers, and test-driven reliability.',
    publicUrl: `https://codenova.dev/portfolio/${encodeURIComponent(user.name.toLowerCase().replace(/\s+/g, '-'))}`,
    careerReadinessScore: 86,
    verifiedProjects: [
      {
        id: 'port_1',
        projectId: 'proj_expense_tracker',
        title: 'Personal Finance & Expense Tracker',
        tagline: 'Robust data-backed financial manager with defensive validation & SQL budget joins',
        difficulty: 'Beginner',
        completedDate: 'August 2026',
        technologies: ['JavaScript', 'SQLite Store', 'Unit Testing', 'Defensive Guards'],
        skillsDemonstrated: ['Python/JS Logic', 'SQL JOINs', 'Unit Testing', 'Input Validation'],
        githubUrl: 'https://github.com/alex-developer/codenova-expense-tracker',
        liveDemoUrl: 'https://expense-tracker.codenova-demo.app',
        isPublic: true,
        qualityMetrics: {
          functionality: 94,
          testing: 88,
          codeQuality: 90,
          documentation: 85
        },
        understandingRating: 'Strong',
        understandingRubric: {
          conceptUnderstanding: 90,
          logicAndDataFlow: 88,
          modificationAbility: 95,
          errorHandling: 85,
          testingReasoning: 88,
          architectureComplexity: 85,
          overallScore: 89,
          rating: 'Strong'
        },
        verifiedBadges: [
          {
            id: 'b_under',
            title: 'Verified Understanding',
            description: 'Demonstrated complete architectural comprehension in live review',
            category: 'understanding',
            verifiedAt: '2026-08-23',
            iconName: 'ShieldCheck'
          },
          {
            id: 'b_mod',
            title: 'Independent Modification',
            description: 'Successfully modified validation guards and passed test regressions',
            category: 'modification',
            verifiedAt: '2026-08-23',
            iconName: 'GitBranch'
          },
          {
            id: 'b_reimp',
            title: 'Clean Reimplementation',
            description: 'Reimplemented core data structures independently without reference code',
            category: 'reimplementation',
            verifiedAt: '2026-08-23',
            iconName: 'Sparkles'
          }
        ],
        keyTechnicalDecisions: [
          'Implemented boundary sanitization at domain layer to prevent NaN pollution',
          'Decoupled storage adapter from calculation logic enabling 100% isolated unit test mocking',
          'Optimized category totals into O(1) hash map accumulation'
        ],
        readmeMarkdown: `# Personal Finance & Expense Tracker\n\nVerified CodeNova Project by **${user.name}**\n\n## Overview\nA reliable expense management engine built with defensive programming, SQLite-compatible data adapter, and automated test coverage.`
      }
    ]
  });

  // Mock Interview State
  const [interviewSession, setInterviewSession] = useState<InterviewSession | null>(null);
  const [interviewReport, setInterviewReport] = useState<InterviewReadinessReport | null>(null);

  // Modals & Drawers
  const [showInitialAssessment, setShowInitialAssessment] = useState<boolean>(false);
  const [showUnderstandingModal, setShowUnderstandingModal] = useState<boolean>(false);
  const [showRemediationDrawer, setShowRemediationDrawer] = useState<boolean>(false);
  const [selectedGapForRemediation, setSelectedGapForRemediation] = useState<KnowledgeGap | null>(null);

  // Sync portfolio profile if user details change
  useEffect(() => {
    setPortfolio(prev => ({
      ...prev,
      studentName: user.name,
      headline: `Aspiring ${user.careerGoal} | ${user.collegeDegree} (${user.collegeName})`,
      publicUrl: `https://codenova.dev/portfolio/${encodeURIComponent(user.name.toLowerCase().replace(/\s+/g, '-'))}`
    }));
  }, [user.name, user.careerGoal, user.collegeDegree, user.collegeName]);

  // Re-rank projects whenever skill profile changes
  useEffect(() => {
    const updatedRankings = RecommendationEngine.rankProjects(PROJECT_CATALOG, skillProfile);
    setProjects(updatedRankings);
  }, [skillProfile]);

  // Auth Handlers
  const loginWithGoogle = (account: { name: string; email: string; avatar: string; college?: string }) => {
    setUser(prev => ({
      ...prev,
      name: account.name,
      email: account.email,
      avatar: account.avatar,
      collegeName: account.college || prev.collegeName,
      isAuthenticated: true,
      onboardingCompleted: false // Shows onboarding setup
    }));
  };

  const loginWithEmail = (email: string, name: string) => {
    setUser(prev => ({
      ...prev,
      name: name || 'Developer',
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name || email)}`,
      isAuthenticated: true,
      onboardingCompleted: false
    }));
  };

  const completeOnboarding = (details: Partial<UserProfile>) => {
    setUser(prev => ({
      ...prev,
      ...details,
      onboardingCompleted: true
    }));
  };

  const updateUserProfile = (details: Partial<UserProfile>) => {
    setUser(prev => ({
      ...prev,
      ...details
    }));
  };

  const logout = () => {
    setUser(prev => ({
      ...prev,
      isAuthenticated: false,
      onboardingCompleted: false
    }));
    setActiveTab('dashboard');
  };

  const selectProject = (projectId: string) => {
    const target = projects.find(p => p.id === projectId) || PROJECT_CATALOG[0];
    setActiveProject(target);
    if (target.milestones.length > 0) {
      setActiveMilestoneId(target.milestones[0].id);
      if (target.milestones[0].tasks.length > 0) {
        setActiveTaskId(target.milestones[0].tasks[0].id);
      }
    }
    const fileMap: Record<string, WorkspaceFile> = {};
    target.initialFiles.forEach(f => {
      fileMap[f.path] = f;
    });
    setWorkspaceFiles(fileMap);
    setActiveTab('workspace');
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setActiveProject(prev => {
      const updatedMilestones = prev.milestones.map(ms => {
        const updatedTasks = ms.tasks.map(t => {
          if (t.id === taskId) {
            return { ...t, status };
          }
          return t;
        });
        const allCompleted = updatedTasks.every(t => t.status === 'COMPLETED');
        return {
          ...ms,
          tasks: updatedTasks,
          isCompleted: allCompleted
        };
      });
      return { ...prev, milestones: updatedMilestones };
    });
  };

  const updateFileContent = (filePath: string, content: string) => {
    setWorkspaceFiles(prev => {
      if (!prev[filePath]) return prev;
      return {
        ...prev,
        [filePath]: { ...prev[filePath], content }
      };
    });
  };

  const completeInitialAssessment = (answers: Record<string, string>) => {
    let updated = SkillProfileService.addEvidence(skillProfile, 'python_lang', {
      skillId: 'python_lang',
      type: 'assessment',
      summary: 'Completed Initial Skill Diagnostic Assessment with high marks in Control Flow and Hash Maps.',
      levelDemonstrated: 'Strong',
      confidenceScore: 90,
      positivePoints: ['Accurate O(1) hash map reasoning', 'Solid syntax mastery'],
      growthAreas: []
    });

    updated = SkillProfileService.addEvidence(updated, 'sql_db', {
      skillId: 'sql_db',
      type: 'assessment',
      summary: 'Diagnostic revealed need for reinforcement on multi-table joins.',
      levelDemonstrated: 'Beginner',
      confidenceScore: 40,
      positivePoints: ['Basic SELECT queries'],
      growthAreas: ['SQL JOIN table semantics']
    });

    setSkillProfile(updated);
    setUser(u => ({ ...u, initialAssessmentCompleted: true }));
    setShowInitialAssessment(false);
  };

  const submitUnderstandingCheck = (rubric: UnderstandingScoreRubric, hasSqlGap: boolean = false): UnderstandingEvidenceReport => {
    const report = {
      id: 'rep_' + Date.now(),
      projectId: activeProject.id,
      milestoneId: activeMilestoneId,
      timestamp: new Date().toISOString().split('T')[0],
      rubric,
      verifiedEvidence: [
        'Demonstrated thorough reasoning for O(1) hash map aggregation over quadratic filtering',
        'Successfully completed live modification challenge enforcing single transaction bounds',
        'Independently reproduced category aggregation function from scratch'
      ],
      growthAreas: hasSqlGap ? ['Multi-table SQL JOIN queries require reinforcement'] : [],
      detectedKnowledgeGaps: hasSqlGap ? ['sql_joins'] : []
    };

    let updated = SkillProfileService.addEvidence(skillProfile, 'python_lang', {
      skillId: 'python_lang',
      type: 'modification_check',
      summary: `Verified Milestone 1 Understanding for "${activeProject.title}": Passed live modification and independent reimplementation.`,
      levelDemonstrated: 'Strong',
      confidenceScore: 95,
      positivePoints: ['Passed live single-transaction constraint modification', 'Clean hash map reimplementation'],
      growthAreas: []
    });

    if (hasSqlGap) {
      const newGap = KnowledgeGapEngine.createGap(
        'sql_db',
        'SQL & Databases',
        'sql_joins',
        'SQL Table JOINs (INNER vs. LEFT)',
        'explanation_miss',
        ['Demonstrated uncertainty when joining budgets with expenses in Milestone 2 preview.']
      );
      setActiveGaps(prev => [...prev.filter(g => g.conceptName !== newGap.conceptName), newGap]);
    }

    setSkillProfile(updated);

    setActiveProject(prev => ({
      ...prev,
      milestones: prev.milestones.map(ms => {
        if (ms.id === activeMilestoneId) {
          return { ...ms, understandingCheckCompleted: true, isCompleted: true };
        }
        return ms;
      })
    }));

    return report;
  };

  const resolveKnowledgeGap = (gapId: string) => {
    setActiveGaps(prev => prev.filter(g => g.id !== gapId));
    
    const updated = SkillProfileService.addEvidence(skillProfile, 'sql_db', {
      skillId: 'sql_db',
      type: 'task_test',
      summary: 'Completed targeted SQL JOINs remediation module & solved 2 practice challenges.',
      levelDemonstrated: 'Developing',
      confidenceScore: 75,
      positivePoints: ['Mastered INNER vs LEFT JOIN semantics', 'Successfully solved budget limit join query'],
      growthAreas: ['Advanced Subqueries']
    });

    const updatedWithConcept = SkillProfileService.markConceptDemonstrated(updated, 'sql_db', 'sql_joins');
    setSkillProfile(updatedWithConcept);

    setUser(u => ({
      ...u,
      knowledgeGapsResolvedCount: u.knowledgeGapsResolvedCount + 1,
      historyCapabilityGain: [
        ...u.historyCapabilityGain,
        {
          period: 'Post-Remediation (SQL JOINs Mastered)',
          skills: {
            python_lang: 'Strong',
            sql_db: 'Developing',
            testing_qa: 'Developing',
            rest_apis: 'Developing'
          }
        }
      ]
    }));
  };

  const pushGitHubMilestone = (commitMessage: string) => {
    const updatedGithub = GitHubService.pushMilestoneCommit(
      githubState,
      commitMessage,
      activeProject.milestones[0]?.title || 'Milestone 1',
      5
    );
    setGithubState(updatedGithub);
  };

  const startMockInterview = (projectId: string) => {
    const target = projects.find(p => p.id === projectId) || activeProject;
    const session = InterviewEngine.startSession(target.id, target.title);
    setInterviewSession(session);
    setInterviewReport(null);
    setActiveTab('interview');
  };

  const submitInterviewAnswer = (answer: string) => {
    if (!interviewSession) return;
    const currentQ = interviewSession.questions[interviewSession.currentQuestionIndex];
    const evaluation = InterviewEngine.evaluateAnswer(currentQ, answer);

    const newExchange = {
      id: 'exch_' + Date.now(),
      question: currentQ,
      learnerAnswer: answer,
      isEvaluating: false,
      evaluationFeedback: evaluation.feedback,
      dynamicFollowUp: evaluation.dynamicFollowUp
    };

    const nextIndex = interviewSession.currentQuestionIndex + 1;
    const isFinished = nextIndex >= interviewSession.questions.length;

    const updatedSession: InterviewSession = {
      ...interviewSession,
      currentQuestionIndex: isFinished ? interviewSession.currentQuestionIndex : nextIndex,
      status: isFinished ? 'completed' : 'in_progress',
      exchanges: [...interviewSession.exchanges, newExchange]
    };

    setInterviewSession(updatedSession);

    if (isFinished) {
      const report = InterviewEngine.generateReadinessReport(updatedSession);
      setInterviewReport(report);
      
      const updated = SkillProfileService.addEvidence(skillProfile, 'python_lang', {
        skillId: 'python_lang',
        type: 'interview',
        summary: `Demonstrated technical fluency and architectural defense in Project Mock Interview for "${activeProject.title}".`,
        levelDemonstrated: 'Strong',
        confidenceScore: 92,
        positivePoints: ['Articulated algorithmic choices clearly', 'Justified separation of concerns cleanly'],
        growthAreas: ['Could touch more on concurrency and cache invalidation']
      });
      setSkillProfile(updated);
    }
  };

  const finishMockInterview = () => {
    if (interviewSession) {
      const report = InterviewEngine.generateReadinessReport(interviewSession);
      setInterviewReport(report);
      setInterviewSession(prev => prev ? { ...prev, status: 'completed' } : null);
    }
  };

  const resetToDemoState = () => {
    setSkillProfile(INITIAL_DEFAULT_SKILLS);
    setActiveProject(PROJECT_CATALOG[0]);
    setActiveMilestoneId('ms_1');
    setActiveTaskId('task_1_1');
    const fileMap: Record<string, WorkspaceFile> = {};
    PROJECT_CATALOG[0].initialFiles.forEach(f => {
      fileMap[f.path] = f;
    });
    setWorkspaceFiles(fileMap);
    setActiveGaps([
      KnowledgeGapEngine.createGap(
        'sql_db',
        'SQL & Databases',
        'sql_joins',
        'SQL Table JOINs (INNER vs. LEFT)',
        'explanation_miss',
        ['Demonstrated uncertainty when differentiating INNER JOIN vs LEFT JOIN on unmatched budget items.']
      )
    ]);
  };

  return (
    <AppStateContext.Provider
      value={{
        activeTab,
        setActiveTab,
        user,
        skillProfile,
        projects,
        activeProject,
        activeMilestoneId,
        activeTaskId,
        workspaceFiles,
        setWorkspaceFiles,
        activeGaps,
        githubState,
        portfolio,
        interviewSession,
        interviewReport,
        showInitialAssessment,
        setShowInitialAssessment,
        showUnderstandingModal,
        setShowUnderstandingModal,
        showRemediationDrawer,
        setShowRemediationDrawer,
        selectedGapForRemediation,
        setSelectedGapForRemediation,
        loginWithGoogle,
        loginWithEmail,
        completeOnboarding,
        updateUserProfile,
        logout,
        selectProject,
        updateTaskStatus,
        updateFileContent,
        completeInitialAssessment,
        submitUnderstandingCheck,
        resolveKnowledgeGap,
        pushGitHubMilestone,
        startMockInterview,
        submitInterviewAnswer,
        finishMockInterview,
        resetToDemoState
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
