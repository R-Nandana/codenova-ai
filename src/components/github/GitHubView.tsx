import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Github, Info } from 'lucide-react';

export const GitHubView: React.FC = () => {
  const { githubState } = useAppState();

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <Github className="h-6 w-6 text-brand-400" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">GitHub integration</p>
            <h1 className="text-xl font-bold text-white">Connect a repository</h1>
          </div>
        </div>
        <div className="mt-6 flex gap-3 rounded-xl border border-amber-800/60 bg-amber-950/30 p-4 text-sm text-amber-200" role="status">
          <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            {githubState.isConnected
              ? 'A GitHub connection is configured.'
              : 'GitHub OAuth is not configured. No account is connected, and CodeNova has not accessed or published to a repository.'}
          </p>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          Repository review and publishing will be available after an authorized GitHub OAuth integration is configured.
        </p>
      </section>
    </div>
  );
};
