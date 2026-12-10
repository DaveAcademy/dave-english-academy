// HomeworkEmptyState.jsx
// Consistent empty states for the homework dashboard.
import { useTranslation } from 'react-i18next';
import { Sparkles, BookOpen, Award, FileText } from 'lucide-react';

export default function HomeworkEmptyState({ variant = 'default', title, subtitle, action }) {
  const { t } = useTranslation(['homework', 'portal']);

  const variants = {
    default: {
      icon: Sparkles,
      iconColor: 'text-brand-500',
      title: title || t('noLessonsMatch'),
      subtitle: subtitle || t('noLessonsMatchHint'),
    },
    noHomework: {
      icon: BookOpen,
      iconColor: 'text-brand-500',
      title: title || t('noHomeworkAssignedYet'),
      subtitle: subtitle || t('noHomeworkAssignedHint'),
    },
    noTeacherHomework: {
      icon: FileText,
      iconColor: 'text-ink/30',
      title: title || t('noTeacherHomework'),
      subtitle: subtitle || t('noTeacherHomeworkHint'),
    },
    allCaughtUp: {
      icon: Award,
      iconColor: 'text-active',
      title: title || t('allCaughtUp'),
      subtitle: subtitle || t('allCaughtUpSub'),
    },
  };

  const v = variants[variant] || variants.default;

  return (
    <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 px-4 py-3">
        <v.icon size={22} className={v.iconColor} aria-hidden="true" />
      </div>
      <h2 className="mx-auto mt-4 max-w-[28ch] font-display text-xl font-bold leading-tight text-ink">{v.title}</h2>
      <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed text-ink/55">{v.subtitle}</p>
      {action && (
        <div className="mt-6 flex justify-center">
          {action}
        </div>
      )}
    </div>
  );
}
