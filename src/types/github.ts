export interface FileDiff {
  filePath: string;
  status: 'added' | 'modified' | 'deleted';
  additions: number;
  deletions: number;
  diffSummary: string;
}

export interface CommitHistoryItem {
  id: string;
  sha: string;
  message: string;
  author: string;
  timestamp: string;
  milestoneTitle: string;
  filesChangedCount: number;
  testsPassingCount: number;
  understandingVerified: boolean;
}

export interface GitHubConnectionState {
  isConnected: boolean;
  username: string;
  avatarUrl: string;
  repositoryName: string;
  repositoryUrl: string;
  currentBranch: string;
  grantedScopes: string[];
  permissionsExplanation: {
    canAccess: string[];
    cannotAccess: string[];
    howToRevoke: string;
  };
  pendingDiffs: FileDiff[];
  suggestedCommitMessage: string;
  commitHistory: CommitHistoryItem[];
}
