import { UserSkillProfile, Skill, SkillLevel, SkillEvidence } from '../types/skills';

export class SkillProfileService {
  /**
   * Adds new concrete evidence and recomputes the skill level and confidence.
   */
  static addEvidence(
    profile: UserSkillProfile,
    skillId: string,
    evidenceData: Omit<SkillEvidence, 'id' | 'timestamp'>
  ): UserSkillProfile {
    const existingSkill = profile.skills[skillId];
    if (!existingSkill) return profile;

    const newEvidence: SkillEvidence = {
      ...evidenceData,
      id: 'ev_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toISOString().split('T')[0]
    };

    const updatedEvidenceList = [newEvidence, ...existingSkill.evidence];

    // Recompute level and confidence based on accumulated evidence
    const { newLevel, newConfidence, status } = this.evaluateSkillState(updatedEvidenceList, existingSkill.level);

    const updatedSkill: Skill = {
      ...existingSkill,
      level: newLevel,
      confidence: newConfidence,
      status: status,
      lastAssessed: newEvidence.timestamp,
      evidence: updatedEvidenceList
    };

    return {
      ...profile,
      skills: {
        ...profile.skills,
        [skillId]: updatedSkill
      },
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  }

  /**
   * Calculates dynamic skill level from weighted evidence history.
   * Prevents erratic jumps and ensures solid evidence backing.
   */
  private static evaluateSkillState(
    evidenceList: SkillEvidence[],
    currentLevel: SkillLevel
  ): { newLevel: SkillLevel; newConfidence: number; status: 'weakness' | 'developing' | 'strength' } {
    if (evidenceList.length === 0) {
      return { newLevel: currentLevel, newConfidence: 30, status: 'weakness' };
    }

    // Weight recent evidence higher
    let totalScore = 0;
    let totalWeight = 0;

    const levelWeights: Record<SkillLevel, number> = {
      Beginner: 35,
      Developing: 65,
      Strong: 85,
      Proficient: 95
    };

    evidenceList.slice(0, 5).forEach((ev, idx) => {
      const recencyFactor = 1 / (idx + 1);
      const evLevelBase = levelWeights[ev.levelDemonstrated] || 50;
      const normalizedEvScore = Math.round(evLevelBase * 0.6 + (ev.confidenceScore || 50) * 0.4);
      totalScore += normalizedEvScore * recencyFactor;
      totalWeight += recencyFactor;
    });

    const averageNormalizedScore = totalWeight > 0 ? Math.round(totalScore / totalWeight) : 40;

    let computedLevel: SkillLevel = 'Beginner';
    let status: 'weakness' | 'developing' | 'strength' = 'weakness';

    if (averageNormalizedScore >= 80) {
      computedLevel = 'Strong';
      status = 'strength';
    } else if (averageNormalizedScore >= 50) {
      computedLevel = 'Developing';
      status = 'developing';
    } else {
      computedLevel = 'Beginner';
      status = 'weakness';
    }

    return {
      newLevel: computedLevel,
      newConfidence: Math.min(99, Math.max(20, averageNormalizedScore)),
      status
    };
  }

  /**
   * Resolves a knowledge gap concept and promotes concept status.
   */
  static markConceptDemonstrated(
    profile: UserSkillProfile,
    skillId: string,
    conceptId: string
  ): UserSkillProfile {
    const skill = profile.skills[skillId];
    if (!skill) return profile;

    const updatedConcepts = skill.concepts.map(c => {
      if (c.id === conceptId) {
        return {
          ...c,
          status: 'Demonstrated' as const,
          evidenceCount: c.evidenceCount + 1
        };
      }
      return c;
    });

    return {
      ...profile,
      skills: {
        ...profile.skills,
        [skillId]: {
          ...skill,
          concepts: updatedConcepts
        }
      }
    };
  }
}
