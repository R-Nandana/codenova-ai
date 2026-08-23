import { GitHubConnectionState, FileDiff, CommitHistoryItem } from '../types/github';
import { WorkspaceFile } from '../types/projects';

export class GitHubService {
  static getInitialState(): GitHubConnectionState {
    return {
      isConnected: true,
      username: 'alex-developer',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      repositoryName: 'codenova-expense-tracker',
      repositoryUrl: 'https://github.com/alex-developer/codenova-expense-tracker',
      currentBranch: 'main',
      grantedScopes: ['repo:status', 'public_repo'],
      permissionsExplanation: {
        canAccess: [
          'Read and write to the designated "codenova-expense-tracker" repository only',
          'Create branches and publish milestone-approved commits',
          'Generate and update verified README documentation'
        ],
        cannotAccess: [
          'No access to private personal repositories outside this project',
          'No access to billing, user passwords, or organization administrative keys',
          'No automatic or silent pushing without explicit learner approval'
        ],
        howToRevoke: 'Revoke instantly at any time via GitHub Settings > Applications > Authorized OAuth Apps > CodeNova.'
      },
      pendingDiffs: [
        {
          filePath: '/src/expense_tracker.js',
          status: 'modified',
          additions: 42,
          deletions: 6,
          diffSummary: 'Added defensive input guards and single-transaction limit check (50k)'
        },
        {
          filePath: '/src/database.js',
          status: 'added',
          additions: 35,
          deletions: 0,
          diffSummary: 'Structured SQLite memory adapter with budget join queries'
        },
        {
          filePath: '/src/tests.js',
          status: 'modified',
          additions: 28,
          deletions: 2,
          diffSummary: 'Expanded test assertions for boundary negative amounts and formatting'
        }
      ],
      suggestedCommitMessage: 'feat(core): implement defensive validation guards and budget join adapter',
      commitHistory: [
        {
          id: 'cm_1',
          sha: '7a9c3e2',
          message: 'chore(init): initialize project structure and test harness',
          author: 'alex-developer',
          timestamp: '2026-08-22 14:30',
          milestoneTitle: 'Project Setup & Harness',
          filesChangedCount: 3,
          testsPassingCount: 2,
          understandingVerified: true
        }
      ]
    };
  }

  /**
   * Simulates intentional, user-approved commit and push.
   */
  static pushMilestoneCommit(
    state: GitHubConnectionState,
    commitMessage: string,
    milestoneTitle: string,
    passingTestsCount: number
  ): GitHubConnectionState {
    const newCommit: CommitHistoryItem = {
      id: 'cm_' + Date.now(),
      sha: Math.random().toString(16).substring(2, 9),
      message: commitMessage,
      author: state.username,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      milestoneTitle,
      filesChangedCount: state.pendingDiffs.length,
      testsPassingCount: passingTestsCount,
      understandingVerified: true
    };

    return {
      ...state,
      commitHistory: [newCommit, ...state.commitHistory],
      pendingDiffs: []
    };
  }
}
