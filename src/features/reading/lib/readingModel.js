export const READING_LEVELS = [
  { key: 'a1', label: 'A1', nameKey: 'levelA1Name', shortKey: 'levelA1Short' },
  { key: 'a2', label: 'A2', nameKey: 'levelA2Name', shortKey: 'levelA2Short' },
  { key: 'b1', label: 'B1', nameKey: 'levelB1Name', shortKey: 'levelB1Short' },
];

export const QUESTION_TYPES = ['multiple_choice', 'true_false', 'fill_blank', 'matching', 'short_answer'];

export function emptyStats() {
  return { available: 0, completed: 0, avg_best_pct: null, progress_pct: 0 };
}

export function groupLibrary(exercises, levelStats) {
  const list = Array.isArray(exercises) ? exercises : [];
  const stats = levelStats && typeof levelStats === 'object' ? levelStats : {};
  return READING_LEVELS.map((level) => {
    const items = list
      .filter((e) => e.level === level.key)
      .sort((a, b) => a.order_index - b.order_index);
    return {
      ...level,
      exercises: items,
      stats: { ...emptyStats(), ...(stats[level.key] || {}) },
    };
  });
}

export function formatPercent(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 10) / 10;
}

export function recommendationKey(percentage) {
  if (percentage == null || percentage === '') return 'recPractice';
  const pct = Number(percentage);
  if (!Number.isFinite(pct)) return 'recPractice';
  if (pct < 60) return 'recReview';
  if (pct < 80) return 'recPractice';
  return 'recChallenge';
}

export function statusKey(status) {
  if (status === 'in_progress') return 'statusInProgress';
  if (status === 'completed') return 'statusCompleted';
  return 'statusAvailable';
}

export function statusTone(status) {
  if (status === 'in_progress') return 'bg-amber-50 text-amber-700 ring-amber-200';
  if (status === 'completed') return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
  return 'bg-brand-50 text-brand-700 ring-brand-200';
}

export function formatDate(iso, language) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export function isAnswered(qType, answer) {
  if (!answer || typeof answer !== 'object') return false;
  switch (qType) {
    case 'multiple_choice':
      return Number.isInteger(answer.selected_index);
    case 'true_false':
      return typeof answer.value === 'boolean';
    case 'fill_blank':
    case 'short_answer':
      return typeof answer.value === 'string' && answer.value.trim().length > 0;
    case 'matching': {
      const pairs = answer.pairs;
      if (!pairs || typeof pairs !== 'object') return false;
      return Object.keys(pairs).some((k) => pairs[k] !== '' && pairs[k] != null);
    }
    default:
      return false;
  }
}

export function isQuestionAnswered(question, answer) {
  if (question?.q_type === 'matching') {
    const left = question.options?.left;
    if (Array.isArray(left) && left.length > 0) {
      const pairs = answer?.pairs;
      if (!pairs || typeof pairs !== 'object') return false;
      return left.every((_, i) => {
        const chosen = pairs[String(i)];
        return chosen !== '' && chosen != null;
      });
    }
  }
  return isAnswered(question?.q_type, answer);
}

export function answeredCount(questions, draft) {
  if (!Array.isArray(questions)) return 0;
  return questions.filter((q) => isQuestionAnswered(q, draft?.[q.id])).length;
}

export function answerText(question, answer, t) {
  if (!isAnswered(question.q_type, answer)) return t('notAnswered');
  switch (question.q_type) {
    case 'multiple_choice': {
      const options = Array.isArray(question.options) ? question.options : [];
      return options[answer.selected_index] ?? t('notAnswered');
    }
    case 'true_false':
      return answer.value ? t('trueLabel') : t('falseLabel');
    case 'fill_blank':
    case 'short_answer':
      return answer.value;
    case 'matching': {
      const options = question.options || {};
      const left = Array.isArray(options.left) ? options.left : [];
      const right = Array.isArray(options.right) ? options.right : [];
      return left
        .map((label, i) => {
          const chosen = answer.pairs?.[String(i)];
          return `${label} \u2192 ${right[chosen] ?? t('notAnswered')}`;
        })
        .join('; ');
    }
    default:
      return t('notAnswered');
  }
}

export function expectedText(question, review, t) {
  const key = review?.key;
  if (!key) return '';
  switch (question.q_type) {
    case 'multiple_choice': {
      const options = Array.isArray(question.options) ? question.options : [];
      return options[key.correct_index] ?? '';
    }
    case 'true_false':
      return key.value ? t('trueLabel') : t('falseLabel');
    case 'fill_blank':
    case 'short_answer':
      return key.value || '';
    case 'matching': {
      const options = question.options || {};
      const left = Array.isArray(options.left) ? options.left : [];
      const right = Array.isArray(options.right) ? options.right : [];
      return left
        .map((label, i) => {
          const correct = key.pairs?.[String(i)];
          return `${label} \u2192 ${right[correct] ?? ''}`;
        })
        .join('; ');
    }
    default:
      return '';
  }
}
