export type AssistanceLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface AssistanceTier {
  level: AssistanceLevel;
  name: string;
  shortDescription: string;
  pedagogicalIntent: string;
  badgeColor: string;
}

export const ASSISTANCE_TIERS: Record<AssistanceLevel, AssistanceTier> = {
  1: {
    level: 1,
    name: 'Level 1: Hint',
    shortDescription: 'Gentle nudge without revealing logic or solution',
    pedagogicalIntent: 'Stimulate recall and self-directed problem solving',
    badgeColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-800'
  },
  2: {
    level: 2,
    name: 'Level 2: Concept Explanation',
    shortDescription: 'Explains underlying theoretical concept or mechanism',
    pedagogicalIntent: 'Build conceptual foundation before code syntax',
    badgeColor: 'text-blue-400 bg-blue-950/40 border-blue-800'
  },
  3: {
    level: 3,
    name: 'Level 3: Approach',
    shortDescription: 'High-level algorithmic steps and data flow',
    pedagogicalIntent: 'Provide architectural direction and decompose complexity',
    badgeColor: 'text-indigo-400 bg-indigo-950/40 border-indigo-800'
  },
  4: {
    level: 4,
    name: 'Level 4: Pseudocode',
    shortDescription: 'Structured logic layout without concrete code',
    pedagogicalIntent: 'Bridge abstract approach to structural logic',
    badgeColor: 'text-amber-400 bg-amber-950/40 border-amber-800'
  },
  5: {
    level: 5,
    name: 'Level 5: Implementation Guidance',
    shortDescription: 'Function signatures, built-in methods, edge cases',
    pedagogicalIntent: 'Guide syntax and implementation details while retaining learner authorship',
    badgeColor: 'text-orange-400 bg-orange-950/40 border-orange-800'
  },
  6: {
    level: 6,
    name: 'Level 6: Example / Detailed Help',
    shortDescription: 'Concrete code example with follow-up comprehension check',
    pedagogicalIntent: 'Dissect working pattern then prompt learner to explain and adapt',
    badgeColor: 'text-purple-400 bg-purple-950/40 border-purple-800'
  }
};

export interface MentorMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  timestamp: string;
  assistanceLevel?: AssistanceLevel;
  codeSnippet?: string;
  conceptReferences?: string[];
  followUpPrompt?: string;
  isSocraticQuestion?: boolean;
}

export interface MentorSessionLog {
  taskId: string;
  highestAssistanceLevelRequested: AssistanceLevel;
  messagesCount: number;
  conceptsDiscussed: string[];
}
