// placementModel.js - display-only helpers shared by the placement pages.
// IMPORTANT: this is NOT the scoring authority. The fixed-60 structure,
// grading, per-level/per-skill scores, and the estimated CEFR level are all
// computed server-side (migration 20261121000100). These constants mirror the
// server contract for display and are asserted to match it in
// tests/placement-engine.test.mjs.

// CEFR ladder: index 0 = level 1 (A1) ... index 5 = level 6 (C2).
export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// The assessment delivers questions at A1-B2 only (placement_skill_distribution
// covers levels 1-4; the A1-B2 restructure removed C1/C2 delivery).
export const TOTAL_LEVELS = 4;
export const ASSESSMENT_LEVELS = CEFR_LEVELS.slice(0, TOTAL_LEVELS);

export function cefrLabel(level) {
  if (!level || level < 1 || level > 6) return '—';
  return CEFR_LEVELS[level - 1];
}

// Fixed-60 structure (mirrors placement_questions_per_level /
// placement_points_per_question / placement_total_questions /
// placement_max_score / placement_mastery_threshold).
// 4 active levels (A1-B2) x 15 questions x 10 points = 60 questions / 600
// points; the server stamps new attempts and results with format 'gv-60'.
export const QUESTIONS_PER_LEVEL = 15;
export const POINTS_PER_QUESTION = 10;
export const TOTAL_QUESTIONS = 60;
export const MAX_SCORE = 600;
export const MASTERY_THRESHOLD = 60;

// A started_at timestamptz -> the YYYY-MM-DD it belongs to on the academy
// calendar (Asia/Tashkent). formatDateOnly consumes date-only strings; a raw
// timestamptz would parse to NaN day components.
export function tashkentDateISO(timestamp) {
  if (!timestamp) return '';
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(new Date(timestamp));
}

// CEFR -> academy group level (A / A1 / B / C), mirroring
// placement_recommended_academy_level(). A recommendation only - group
// changes remain an explicit admin/teacher action.
export const ACADEMY_LEVEL_MAP = { 1: 'A', 2: 'A1', 3: 'B', 4: 'B', 5: 'C', 6: 'C' };

export function recommendedAcademyLevel(level) {
  return ACADEMY_LEVEL_MAP[level] || null;
}

// Review rubric dimensions per teacher-assessed skill (each scored 0-3).
export const WRITING_RUBRIC = ['task_completion', 'grammar_control', 'vocabulary_range', 'coherence'];
export const SPEAKING_RUBRIC = ['intelligibility', 'grammar_control', 'vocabulary_range', 'fluency_coherence'];

// Status translation helpers (keys live in locales/<lang>/placement.json).
export function reviewStatusKey(status) {
  switch (status) {
    case 'pending':
      return 'reviewStatus.pending';
    case 'insufficient_evidence':
      return 'reviewStatus.insufficientEvidence';
    case 'reviewed':
      return 'reviewStatus.reviewed';
    default:
      return 'reviewStatus.pending';
  }
}

export function confidenceKey(confidence) {
  switch (confidence) {
    case 'high':
      return 'confidence.high';
    case 'medium':
      return 'confidence.medium';
    default:
      return 'confidence.low';
  }
}

export function attemptStatusKey(status) {
  switch (status) {
    case 'in_progress':
      return 'attemptStatus.inProgress';
    case 'submitted':
      return 'attemptStatus.submitted';
    case 'reviewed':
      return 'attemptStatus.reviewed';
    case 'expired':
      return 'attemptStatus.expired';
    default:
      return 'attemptStatus.inProgress';
  }
}

// Badge tone by attempt status, following the shared pill conventions.
export function attemptStatusTone(status) {
  switch (status) {
    case 'reviewed':
      return 'text-emerald-700 bg-emerald-50';
    case 'submitted':
      return 'text-brand-700 bg-brand-50';
    case 'expired':
      return 'text-ink/50 bg-ink/[0.06]';
    default:
      return 'text-amber-700 bg-amber-50';
  }
}

// A result is "new format" when the attempt was created under the fixed
// grammar/vocabulary structure (format marker persisted server-side).
// 'gv-60' marks current attempts (8 grammar + 7 vocabulary per level,
// A1-B2); 'fixed-60' marks the earlier fixed-structure era. Legacy adaptive
// attempts — including legacy attempts finalized after the redesign — render
// with their own scale and never as scores out of 600.
export function isFixed60Result(result) {
  return !!result && (result.format === 'gv-60' || result.format === 'fixed-60');
}
