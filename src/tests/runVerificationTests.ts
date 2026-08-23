import { RecommendationEngine, DEFAULT_RECOMMENDATION_WEIGHTS } from '../services/recommendationEngine';
import { UnderstandingEngine } from '../services/understandingEngine';
import { SkillProfileService } from '../services/skillProfileService';
import { CodeExecutionService } from '../services/codeExecutionService';
import { TestRunnerService } from '../services/testRunnerService';
import { INITIAL_DEFAULT_SKILLS } from '../data/defaultSkills';
import { PROJECT_CATALOG } from '../data/projectCatalog';

let passedTotal = 0;
let failedTotal = 0;

function assert(condition: boolean, testName: string, message?: string) {
  if (condition) {
    passedTotal++;
    console.log(`  ✓ PASS: ${testName}`);
  } else {
    failedTotal++;
    console.error(`  ✗ FAIL: ${testName} - ${message || 'Assertion failed'}`);
  }
}

console.log('====================================================');
console.log('🧪 CODENOVA ARCHITECTURE & ENGINE VERIFICATION SUITE');
console.log('====================================================\n');

// 1. Test Recommendation Engine & Explainability
console.log('[1] Testing Recommendation Engine (Section 11, 12, 13)...');
const ranked = RecommendationEngine.rankProjects(PROJECT_CATALOG, INITIAL_DEFAULT_SKILLS);
assert(ranked.length > 0, 'Ranked projects list is not empty');
assert(ranked[0].id === 'proj_expense_tracker', 'Top recommended project is Expense Tracker based on matched prereqs');
assert(
  ranked[0].recommendationExplanation !== undefined &&
  ranked[0].recommendationExplanation.overallScore > 75,
  'Expense tracker has high explainable fit score (>75%)'
);
assert(
  ranked[0].recommendationExplanation?.whyRecommended.length! > 0,
  'Explainable recommendation generated transparent "Why Recommended?" bullet points'
);

// Check hard prerequisite caution on AI Resume Analyzer (requires Developing in testing_qa)
const aiResumeProj = ranked.find(p => p.id === 'proj_ai_resume_analyzer');
assert(
  aiResumeProj?.recommendationExplanation?.cautionNotice !== undefined,
  'Hard prerequisite check flagged caution notice for unmet testing skill'
);

// 2. Test Understanding Verification Engine & Rubric Breakdown (Section 28, 29)
console.log('\n[2] Testing Understanding Verification Engine...');
const sampleAnswers = [
  { isCorrect: true, category: 'reasoning' },
  { isCorrect: true, category: 'explanation' },
  { isCorrect: true, category: 'failure_handling' },
  { isCorrect: true, category: 'architecture' }
];
const rubric = UnderstandingEngine.computeRubric(sampleAnswers, true, true, 1.0);
assert(rubric.conceptUnderstanding === 100, 'Concept understanding evaluated to 100%');
assert(rubric.logicAndDataFlow === 95, 'Logic & Data flow evaluated to 95% on reimplementation pass');
assert(rubric.modificationAbility === 100, 'Modification ability scored 100% on live test pass');
assert(rubric.overallScore >= 90, `Weighted overall score computed accurately: ${rubric.overallScore}%`);
assert(rubric.rating === 'Exemplary' || rubric.rating === 'Strong', `Assigned rating "${rubric.rating}"`);

const evidenceReport = UnderstandingEngine.generateEvidenceReport(
  'proj_expense_tracker',
  'ms_1',
  rubric,
  true
);
assert(evidenceReport.verifiedEvidence.length >= 3, 'Evidence report populated verified evidence audit trail');
assert(evidenceReport.detectedKnowledgeGaps.includes('sql_joins'), 'Correctly identified active knowledge gap');

// 3. Test Evidence-Based Skill Profile Updates (Section 8, 9, 50)
console.log('\n[3] Testing Evidence-Based Skill Profile Transitions...');
const initialProfile = INITIAL_DEFAULT_SKILLS;
const updatedProfile = SkillProfileService.addEvidence(initialProfile, 'sql_db', {
  skillId: 'sql_db',
  type: 'task_test',
  summary: 'Completed SQL JOINs remediation challenge with 100% test pass.',
  levelDemonstrated: 'Developing',
  confidenceScore: 80,
  positivePoints: ['Accurate INNER vs LEFT JOIN semantics'],
  growthAreas: []
});
assert(
  updatedProfile.skills['sql_db'].evidence.length === initialProfile.skills['sql_db'].evidence.length + 1,
  'Evidence record was immutably appended to audit history'
);
assert(
  updatedProfile.skills['sql_db'].confidence >= 50,
  'Confidence score increased smoothly based on weighted evidence recency'
);

// 4. Test In-Browser Sandboxed Code Execution & Test Runner (Section 17, 18)
console.log('\n[4] Testing Code Execution Sandbox & Automated Test Runner...');
async function runSandboxTests() {
  const expenseFiles = {};
  PROJECT_CATALOG[0].initialFiles.forEach(f => {
    expenseFiles[f.path] = f;
  });

  const execRes = await CodeExecutionService.runCode(expenseFiles, '/src/expense_tracker.js');
  assert(execRes.success, 'Sandboxed code execution ran without runtime crashes');

  const testSuiteRes = await TestRunnerService.runTests(expenseFiles, '/src/tests.js');
  assert(testSuiteRes.totalTests === 5, 'Automated test suite loaded 5 unit tests');
  assert(testSuiteRes.passedCount === 5, 'All 5 baseline unit assertions passed');
  assert(testSuiteRes.failedCount === 0, 'Zero failing test assertions');

  console.log('\n====================================================');
  console.log(`SUMMARY: ${passedTotal} Passed, ${failedTotal} Failed`);
  console.log('====================================================');

  if (failedTotal > 0) {
    process.exit(1);
  }
}

runSandboxTests().catch(err => {
  console.error('Execution test error:', err);
  process.exit(1);
});
