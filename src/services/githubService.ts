import { GitHubConnectionState } from '../types/github';

/** GitHub is unconfigured in this frontend-only prototype. */
export class GitHubService {
  static getInitialState(): GitHubConnectionState {
    return {
      isConnected: false,
      username: '',
      avatarUrl: '',
      repositoryName: '',
      repositoryUrl: '',
      currentBranch: '',
      grantedScopes: [],
      permissionsExplanation: {
        canAccess: [],
        cannotAccess: [],
        howToRevoke: 'No GitHub authorization is active.'
      },
      pendingDiffs: [],
      suggestedCommitMessage: '',
      commitHistory: []
    };
  }

  /** Kept for existing callers; it cannot create a local fake commit. */
  static pushMilestoneCommit(state: GitHubConnectionState): GitHubConnectionState {
    return state;
  }
}
