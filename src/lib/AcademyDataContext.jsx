// AcademyDataContext.jsx

import { createContext, useContext } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useAcademyData } from './useAcademyData';
import { useAuth } from './AuthContext';

const AcademyDataContext = createContext(null);

export function AcademyDataProvider({ children }) {
  const data = useAcademyData();
  const { profile } = useAuth();

  return (
    <AcademyDataContext.Provider value={data}>
      {/* Core-load failure banner: loadCore retries each query independently,
          but if any section still fails after retries, say so prominently and
          offer a manual Retry that refetches only the failed sections
          (successful data is never reloaded or lost). The provider only
          mounts inside AuthGate, so profile is always resolved here. */}
      {profile && data.coreLoadError && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-inactive/30 bg-inactive/10 px-4 py-2.5 text-sm text-ink">
          <span className="flex min-w-0 items-center gap-2">
            <AlertTriangle size={16} className="flex-shrink-0 text-inactive" aria-hidden="true" />
            <span className="min-w-0">
              Some data could not be loaded ({data.coreLoadError}). Successfully loaded sections are unaffected.
            </span>
          </span>
          <button
            type="button"
            onClick={() => data.retryCore()}
            disabled={data.coreRetrying}
            className="flex-shrink-0 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {data.coreRetrying ? 'Retrying…' : 'Retry'}
          </button>
        </div>
      )}
      {children}
    </AcademyDataContext.Provider>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyDataContext);
  if (!ctx) throw new Error('useAcademy must be used inside AcademyDataProvider');
  return ctx;
}
