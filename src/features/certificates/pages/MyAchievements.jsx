// MyAchievements.jsx — Student Achievement History
// Combines Official Certificates + Monthly Performance History

import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, Download, Printer, MessageSquare, ChevronDown, ChevronUp, Trophy, Medal, TrendingUp, TrendingDown, Minus, Info, Star } from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { downloadCertificatePdf, printCertificatePdf, pickCertificateTemplate } from '../../../utils/pdf';
import { getAttachmentUrl } from '../../../lib/db';

import { formatMonthYear } from '../../../utils/date';

export default function MyAchievements() {
  const { t } = useTranslation('portal');
  const { me, certificates, certificateTemplates, monthlyPerformanceHistory, loading } = useAcademy();

  const [certError, setCertError] = useState('');
  const [expandedMonths, setExpandedMonths] = useState(12); // Show first 12 months initially

  const resolveTemplate = async (title) => {
    const row = pickCertificateTemplate(certificateTemplates, title);
    return {
      templateKey: row?.key || null,
      templateFileUrl: row?.file_url ? await getAttachmentUrl(row.file_url) : null,
      templateFileName: row?.file_name || null,
      showTitleOverlay: row?.show_title_overlay ?? true,
    };
  };

  const handleDownload = async (c) => {
    setCertError('');
    try {
      const template = await resolveTemplate(c.title);
      await downloadCertificatePdf({
        studentName: me?.real_name || 'Student',
        title: c.title,
        issuedDate: c.issued_date,
        ...template,
      });
    } catch {
      setCertError(t('certificateUnavailable'));
    }
  };

  const handlePrint = async (c) => {
    setCertError('');
    try {
      const template = await resolveTemplate(c.title);
      await printCertificatePdf({
        studentName: me?.real_name || 'Student',
        title: c.title,
        issuedDate: c.issued_date,
        ...template,
      });
    } catch {
      setCertError(t('certificateUnavailable'));
    }
  };

  const toggleExpand = () => {
    setExpandedMonths((prev) => (prev === 12 ? monthlyPerformanceHistory.length : 12));
  };

  // Achievement Overview calculations
  const overviewStats = useMemo(() => {
    const totalCertificates = certificates.length;
    const monthlyFirstPlaces = monthlyPerformanceHistory.filter((m) => m.is_recognition_winner).length;
    const ranksWithValues = monthlyPerformanceHistory.filter((m) => m.rank != null).map((m) => m.rank);
    const bestMonthlyRank = ranksWithValues.length > 0 ? Math.min(...ranksWithValues) : null;
    const monthsWithActivity = monthlyPerformanceHistory.filter((m) => m.has_activity).length;
    const totalMonthlyAchievements = monthlyFirstPlaces + monthlyPerformanceHistory.filter((m) => m.rank && m.rank <= 3 && !m.is_recognition_winner).length;

    return {
      totalCertificates,
      monthlyFirstPlaces,
      bestMonthlyRank,
      totalMonthlyAchievements,
      monthsWithActivity,
    };
  }, [certificates, monthlyPerformanceHistory]);

  const visibleHistory = useMemo(() => monthlyPerformanceHistory.slice(0, expandedMonths), [monthlyPerformanceHistory, expandedMonths]);
  const hasMoreMonths = expandedMonths < monthlyPerformanceHistory.length;

  if (!me) {
    return (
      <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
        <p className="font-display text-lg font-semibold text-ink">{t('dashboard:notLinkedYet')}</p>
        <p className="mt-1 text-sm text-ink/50">{t('dashboard:notLinkedSubtitle', { defaultValue: '' })}</p>
      </div>
    );
  }

  return (
    <div>
      <header className="sp-pagehead mb-6">
        <div>
          <p className="sp-kicker">{t('nav:myProgress', { defaultValue: 'Progress' })}</p>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-[30px]">{t('myAchievementsTitle')}</h1>
          <p className="mt-1 text-sm text-ink/50">{t('achievementsSubtitle')}</p>
        </div>
      </header>

      {certError && (
        <div className="mb-4 rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive">
          {certError}
        </div>
      )}

      {/* 1. ACHIEVEMENT OVERVIEW */}
      <section className="mb-6" aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="sr-only">{t('achievementOverviewTitle')}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard
            label={t('totalCertificates')}
            value={overviewStats.totalCertificates}
            icon={<Award size={20} className="text-brand-600" />}
            iconBg="bg-brand-50"
          />
          <StatCard
            label={t('monthlyFirstPlaces')}
            value={overviewStats.monthlyFirstPlaces}
            icon={<Trophy size={20} className="text-amber-600" />}
            iconBg="bg-amber-50"
          />
          <StatCard
            label={t('bestMonthlyRank')}
            value={overviewStats.bestMonthlyRank ? `#${overviewStats.bestMonthlyRank}` : t('dashboard:noData', { defaultValue: '—' })}
            icon={<Medal size={20} className="text-levelB" />}
            iconBg="bg-levelB/10"
          />
          <StatCard
            label={t('totalMonthlyAchievements')}
            value={overviewStats.totalMonthlyAchievements}
            icon={<TrendingUp size={20} className="text-active" />}
            iconBg="bg-active/10"
          />
        </div>
      </section>

      {/* 2. MONTHLY PERFORMANCE HISTORY */}
      <section className="mb-6" aria-labelledby="history-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="history-heading" className="font-display text-base font-bold text-ink">{t('monthlyPerformanceHistory')}</h2>
          <div className="flex items-center gap-1.5 text-xs text-ink/50">
            <Info size={12} aria-hidden="true" />
            <span>{t('historicalNote')}</span>
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-card">
            <p className="text-sm text-ink/50">{t('common:loading', { defaultValue: 'Loading...' })}</p>
          </div>
        ) : monthlyPerformanceHistory.length === 0 ? (
          <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
            <Trophy className="mx-auto mb-3 text-ink/15" size={32} aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-ink">{t('noMonthlyHistory')}</p>
            <p className="mt-1 max-w-md mx-auto text-sm text-ink/50">{t('noMonthlyHistoryHint')}</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-xl border border-ink/[0.06] bg-white shadow-card">
              <table className="w-full text-left text-sm" role="table">
                <thead>
                  <tr className="border-b border-ink/10 bg-paper/50">
                    <th className="px-3 py-2.5 font-semibold text-ink/70 whitespace-nowrap">{t('monthColumn')}</th>
                    <th className="px-3 py-2.5 font-semibold text-ink/70 whitespace-nowrap text-right">{t('pointsColumn')}</th>
                    <th className="px-3 py-2.5 font-semibold text-ink/70 whitespace-nowrap text-center">{t('rankColumn')}</th>
                    <th className="px-3 py-2.5 font-semibold text-ink/70 whitespace-nowrap text-center">{t('badgeColumn')}</th>
                    <th className="px-3 py-2.5 font-semibold text-ink/70 whitespace-nowrap text-center">{t('changeColumn')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/5">
                  {visibleHistory.map((month, idx) => (
                    <tr key={month.month_start} className={month.has_activity ? '' : 'bg-ink/[0.02]'}>
                      <td className="px-3 py-2.5 font-medium text-ink whitespace-nowrap">
                        {formatMonthYear(new Date(month.month_start + 'T00:00:00Z'))}
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums font-bold text-ink">
                        {month.points > 0 ? month.points.toLocaleString() : <span className="text-ink/30">—</span>}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        {month.rank != null ? (
                          <span className="inline-flex items-center justify-center rounded-full bg-ink/5 px-2.5 py-0.5 text-xs font-bold text-ink">
                            {t('rankNofM', { rank: month.rank, total: month.total_students })}
                          </span>
                        ) : (
                          <span className="text-ink/30 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        {month.is_recognition_winner ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                            <Trophy size={10} aria-hidden="true" /> {t('badgeFirst')}
                          </span>
                        ) : month.rank === 1 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                            <Medal size={10} className="text-amber-500" aria-hidden="true" /> {t('badgeFirst')}
                          </span>
                        ) : month.rank === 2 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2 py-0.5 text-xs font-bold text-gray-700 ring-1 ring-gray-200">
                            <Medal size={10} className="text-gray-500" aria-hidden="true" /> {t('badgeSecond')}
                          </span>
                        ) : month.rank === 3 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                            <Medal size={10} className="text-amber-700" aria-hidden="true" /> {t('badgeThird')}
                          </span>
                        ) : month.rank && month.rank <= 10 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700 ring-1 ring-brand-100">
                            <Star size={10} className="text-amber-400" aria-hidden="true" /> {t('badgeTopTen')}
                          </span>
                        ) : month.has_activity ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2 py-0.5 text-xs font-medium text-ink/50">
                            {t('badgeParticipation')}
                          </span>
                        ) : (
                          <span className="text-ink/20 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        {month.rank_change != null && month.rank_change !== 0 ? (
                          month.rank_change > 0 ? (
                            <span className="inline-flex items-center justify-center gap-1 rounded-full bg-active/10 px-2 py-0.5 text-xs font-bold text-active">
                              <TrendingUp size={10} aria-hidden="true" /> {t('rankUp', { count: month.rank_change })}
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center gap-1 rounded-full bg-inactive/10 px-2 py-0.5 text-xs font-bold text-inactive">
                              <TrendingDown size={10} aria-hidden="true" /> {t('rankDown', { count: Math.abs(month.rank_change) })}
                            </span>
                          )
                        ) : month.rank_change === 0 ? (
                          <span className="inline-flex items-center justify-center gap-1 rounded-full bg-ink/5 px-2 py-0.5 text-xs font-semibold text-ink/40">
                            <Minus size={10} aria-hidden="true" /> {t('rankSteady')}
                          </span>
                        ) : (
                          <span className="text-ink/20 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {hasMoreMonths && (
              <button
                type="button"
                onClick={toggleExpand}
                className="mt-3 w-full rounded-lg border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink/60 hover:bg-ink/5 transition-colors"
              >
                {expandedMonths === 12 ? t('loadMoreMonths') : t('loadMoreMonths')}
                <ChevronDown size={14} className="ml-1" aria-hidden="true" />
              </button>
            )}
          </>
        )}
      </section>

      {/* 3. OFFICIAL CERTIFICATES */}
      <section aria-labelledby="certificates-heading">
        <h2 id="certificates-heading" className="mb-3 font-display text-base font-bold text-ink">{t('officialCertificates')}</h2>

        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-card">
            <p className="text-sm text-ink/50">{t('common:loading', { defaultValue: 'Loading...' })}</p>
          </div>
        ) : certificates.length === 0 ? (
          <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
            <Award className="mx-auto mb-3 text-ink/15" size={32} aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-ink">{t('noCertificatesYet')}</p>
            <p className="mt-1 text-sm text-ink/50">{t('certificatesSubtitle')}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {certificates.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-ink/[0.06] bg-white p-3 shadow-card sm:p-4"
              >
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Award size={18} />
                </div>
                <div className="min-w-0 flex-1 basis-40">
                  <p className="break-words font-semibold text-ink">{c.title}</p>
                  <p className="text-xs text-ink/50">{t('issuedOn', { date: c.issued_date })}</p>
                </div>
                <div className="flex w-full flex-shrink-0 flex-wrap items-center gap-1.5 sm:w-auto">
                  <button
                    onClick={() => handleDownload(c)}
                    className="flex items-center gap-1.5 rounded-lg border border-brand-500 px-3 py-2 text-xs font-semibold text-brand-600 transition-colors hover:bg-brand-50 sm:py-1.5"
                  >
                    <Download size={14} /> PDF
                  </button>
                  <button
                    onClick={() => handlePrint(c)}
                    className="flex items-center gap-1.5 rounded-lg border border-ink/10 px-3 py-2 text-xs font-semibold text-ink/60 transition-colors hover:bg-ink/5 sm:py-1.5"
                  >
                    <Printer size={14} /> {t('print')}
                  </button>
                  <Link
                    to={`/chat?type=certificate&id=${c.id}`}
                    className="rounded-md p-2 text-ink/40 transition-colors hover:bg-ink/5 sm:p-1.5"
                    aria-label={t('discussCertificateAria')}
                  >
                    <MessageSquare size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value, icon, iconBg }) {
  return (
    <div className="rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card">
      <div className="flex items-center gap-2">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconBg}`}>{icon}</span>
        <span className="text-xs font-bold uppercase tracking-wide text-ink/40">{label}</span>
      </div>
      <p className="mt-2 font-display text-xl font-bold leading-none text-ink">{value}</p>
    </div>
  );
}