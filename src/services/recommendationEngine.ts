import { Project, RecommendationExplanation } from '../types/projects';
import { UserSkillProfile, SkillLevel } from '../types/skills';

export interface RecommendationWeights {
  prerequisiteMatch: number; // default 0.30
  skillGapRelevance: number; // default 0.25
  careerRelevance: number;   // default 0.20
  difficultyFit: number;     // default 0.15
  technologyRelevance: number; // default 0.10
}

export const DEFAULT_RECOMMENDATION_WEIGHTS: RecommendationWeights = {
  prerequisiteMatch: 0.30,
  skillGapRelevance: 0.25,
  careerRelevance: 0.20,
  difficultyFit: 0.15,
  technologyRelevance: 0.10
};

const SKILL_LEVEL_RANK: Record<SkillLevel, number> = {
  Beginner: 1,
  Developing: 2,
  Strong: 3,
  Proficient: 4
};

export class RecommendationEngine {
  /**
   * Evaluates all catalog projects against learner skill profile and generates explainable rankings.
   */
  static rankProjects(
    projects: Project[],
    skillProfile: UserSkillProfile,
    weights: RecommendationWeights = DEFAULT_RECOMMENDATION_WEIGHTS
  ): Project[] {
    return projects.map(project => {
      const explanation = this.evaluateProject(project, skillProfile, weights);
      return {
        ...project,
        recommendationExplanation: explanation
      };
    }).sort((a, b) => (b.recommendationExplanation?.overallScore || 0) - (a.recommendationExplanation?.overallScore || 0));
  }

  /**
   * Generates multi-criteria score breakdown and human-readable 'Why?' explanation.
   */
  static evaluateProject(
    project: Project,
    skillProfile: UserSkillProfile,
    weights: RecommendationWeights
  ): RecommendationExplanation {
    const satisfiedPrerequisites: string[] = [];
    const missingPrerequisites: string[] = [];
    let hardPrereqFailed = false;

    // 1. Prerequisite Score (30%)
    let prereqPoints = 0;
    const totalPrereqs = project.prerequisites.length;

    project.prerequisites.forEach(prereq => {
      const userSkill = skillProfile.skills[prereq.skillId];
      const userLevelRank = userSkill ? SKILL_LEVEL_RANK[userSkill.level] : 0;
      const requiredRank = SKILL_LEVEL_RANK[prereq.requiredLevel];

      if (userLevelRank >= requiredRank) {
        satisfiedPrerequisites.push(`${prereq.skillName} (${prereq.conceptName}) demonstrated [${userSkill.level}]`);
        prereqPoints += 1;
      } else {
        missingPrerequisites.push(`${prereq.skillName} requires [${prereq.requiredLevel}], current is [${userSkill?.level || 'None'}]`);
        if (prereq.isHardRequirement) {
          hardPrereqFailed = true;
        }
      }
    });

    const prereqScore = totalPrereqs > 0 ? (prereqPoints / totalPrereqs) * 100 : 100;

    // 2. Skill Gap Relevance (25%)
    // High score if project targets skills where the learner is Developing or Beginner
    let gapScore = 50;
    const targetSkillsToDevelop: string[] = [];

    project.prerequisites.forEach(prereq => {
      const userSkill = skillProfile.skills[prereq.skillId];
      if (userSkill && (userSkill.level === 'Beginner' || userSkill.level === 'Developing')) {
        targetSkillsToDevelop.push(`${userSkill.name} (Currently ${userSkill.level})`);
        gapScore += 25;
      }
    });
    gapScore = Math.min(100, gapScore);

    // 3. Career Relevance (20%)
    const careerScore = 90; // High relevance to software/backend engineering

    // 4. Difficulty Fit (15%)
    // Beginner projects fit Beginner/Developing skills, etc.
    let difficultyScore = 85;
    if (project.difficulty === 'Beginner') {
      difficultyScore = 95;
    } else if (project.difficulty === 'Intermediate') {
      difficultyScore = hardPrereqFailed ? 40 : 80;
    } else if (project.difficulty === 'Portfolio') {
      difficultyScore = hardPrereqFailed ? 30 : 75;
    }

    // 5. Technology Relevance (10%)
    const techScore = 90;

    // Weighted Overall Calculation
    let overallScore = Math.round(
      prereqScore * weights.prerequisiteMatch +
      gapScore * weights.skillGapRelevance +
      careerScore * weights.careerRelevance +
      difficultyScore * weights.difficultyFit +
      techScore * weights.technologyRelevance
    );

    // If hard prereq failed, cap score and provide explicit caution
    let cautionNotice: string | undefined = undefined;
    if (hardPrereqFailed) {
      overallScore = Math.min(55, overallScore);
      cautionNotice = `This project requires prerequisite concepts you have not yet demonstrated (${missingPrerequisites.join(', ')}). You can complete the foundational modules first or attempt this as an advanced challenge.`;
    }

    // Build transparent bullet points
    const whyRecommended: string[] = [];
    satisfiedPrerequisites.forEach(p => whyRecommended.push(`✓ ${p}`));
    if (targetSkillsToDevelop.length > 0) {
      whyRecommended.push(`△ Reinforces active growth target: ${targetSkillsToDevelop.join(', ')}`);
    }
    whyRecommended.push(`✓ Difficulty matches your current demonstrated capability`);
    whyRecommended.push(`✓ High relevance for practical development & placement readiness`);

    return {
      overallScore,
      prerequisiteMatchScore: Math.round(prereqScore),
      skillGapRelevanceScore: Math.round(gapScore),
      careerRelevanceScore: Math.round(careerScore),
      difficultyFitScore: Math.round(difficultyScore),
      technologyRelevanceScore: Math.round(techScore),
      satisfiedPrerequisites,
      missingPrerequisites,
      targetSkillsToDevelop,
      whyRecommended,
      cautionNotice
    };
  }
}
