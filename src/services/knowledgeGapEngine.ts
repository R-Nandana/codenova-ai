import { KnowledgeGap } from '../types/knowledgeGap';
import { REMEDIATION_CATALOG } from '../data/remediationCatalog';

export class KnowledgeGapEngine {
  /**
   * Creates an active knowledge gap entity from detected diagnostic signals.
   */
  static createGap(
    skillId: string,
    skillName: string,
    conceptId: string,
    conceptName: string,
    source: 'test_failure' | 'explanation_miss' | 'modification_failure' | 'reimplementation_failure',
    evidenceDetails: string[]
  ): KnowledgeGap {
    const remediation = REMEDIATION_CATALOG[conceptId] || {
      id: 'rem_generic_' + conceptId,
      conceptId,
      conceptName,
      skillId,
      summary: `Foundational study for ${conceptName}`,
      coreExplanation: `Understanding the fundamentals of ${conceptName} is essential for reliable software architecture.`,
      keyTakeaways: ['Review core principles', 'Practice edge cases'],
      commonPitfalls: ['Skipping boundary condition checks'],
      practiceProblems: []
    };

    return {
      id: 'gap_' + Date.now() + '_' + conceptId,
      skillId,
      skillName,
      conceptName,
      detectedAt: new Date().toISOString().split('T')[0],
      source,
      evidenceDetails,
      status: 'active',
      targetRemediation: remediation
    };
  }
}
