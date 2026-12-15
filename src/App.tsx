import React from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { Navbar } from './components/layout/Navbar';
import { LoginPage } from './components/auth/LoginPage';
import { OnboardingModal } from './components/auth/OnboardingModal';
import { CapabilityDashboard } from './components/dashboard/CapabilityDashboard';
import { PracticeArenaView } from './components/practice/PracticeArenaView';
import { SkillProfileView } from './components/learn/SkillProfileView';
import { InitialAssessmentModal } from './components/learn/InitialAssessmentModal';
import { ProjectCatalogView } from './components/build/ProjectCatalogView';
import { CodeWorkspace } from './components/workspace/CodeWorkspace';
import { ProveView } from './components/prove/ProveView';
import { UnderstandingModal } from './components/prove/UnderstandingModal';
import { KnowledgeGapDrawer } from './components/remediation/KnowledgeGapDrawer';
import { PortfolioView } from './components/portfolio/PortfolioView';
import { MockInterviewView } from './components/interview/MockInterviewView';

const AppContent: React.FC = () => {
  const { activeTab, user } = useAppState();

  // If user is not logged in, show Login Screen
  if (!user.isAuthenticated) {
    return <LoginPage />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <CapabilityDashboard />;
      case 'practice':
        return <PracticeArenaView />;
      case 'learn':
        return <SkillProfileView />;
      case 'catalog':
        return <ProjectCatalogView />;
      case 'workspace':
        return <CodeWorkspace />;
      case 'prove':
        return <ProveView />;
      case 'portfolio':
        return <PortfolioView />;
      case 'interview':
        return <MockInterviewView />;
      default:
        return <CapabilityDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0D14] text-slate-100 flex flex-col font-sans selection:bg-brand-500/30 selection:text-brand-200">
      {/* Navbar */}
      <Navbar />

      {/* Main Viewport */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Global Modals & Drawers */}
      <OnboardingModal />
      <InitialAssessmentModal />
      <UnderstandingModal />
      <KnowledgeGapDrawer />
    </div>
  );
};

export function App() {
  return (
    <AppStateProvider>
      <WorkspaceProvider>
        <AppContent />
      </WorkspaceProvider>
    </AppStateProvider>
  );
}

export default App;
