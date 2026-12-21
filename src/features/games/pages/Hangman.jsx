// Hangman.jsx
// Hangman (Game & Practice System, migration 0179) - replaces Listening
// Challenge in the visible Game Center (2026-08-19: on-device TTS proved
// unreliable on Android, no client-side fix possible). Pure text/tap
// game - no audio, no images, can't hit the same device problem.
//
// Classic letter-by-letter guessing against the Uzbek translation as a
// hint. Wrong guesses cost lives (5); the client only
// ever submits the fully-assembled word once solved (or '' + skipped on
// a loss) - grading (does that match lesson_vocabulary.english) happens
// in submitGameRound() on the server, same as Word Scramble/Word Builder.

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshCw, ArrowLeft, CheckCircle2, XCircle, PartyPopper, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import GameProgress from '../components/GameProgress';
import { getHangmanRound, submitGameRound } from '../../../lib/storageBridge';
import useGameRecord from '../hooks/useGameRecord';
import GameLeaderboardBlock from '../components/GameLeaderboardBlock';
import GameLevelStatus, { LevelBadge } from '../components/GameLevelStatus';

function Gallows({ wrongCount, phase }) {
  // wrongCount 0-5 progressive parts: 1=head 2=body 3=arms 4=legs 5=final (full)
  const showHead = wrongCount >= 1;
  const showBody = wrongCount >= 2;
  const showArms = wrongCount >= 3;
  const showLegs = wrongCount >= 4;
  const complete = wrongCount >= 5;
  const hanging = phase === 'hanging' || phase === 'settled';
  const isDeath = wrongCount >= 5 && phase === 'hanging';
  return (
    <div className="mx-auto w-full max-w-[220px] sm:max-w-[240px]" aria-hidden="true">
      <svg viewBox="0 0 200 180" className="h-[150px] w-full sm:h-[170px]" role="img">
        {/* gallows */}
        <line x1="20" y1="170" x2="80" y2="170" stroke="#9b7e5a" strokeWidth="6" strokeLinecap="round" />
        <line x1="40" y1="170" x2="40" y2="15" stroke="#9b7e5a" strokeWidth="6" strokeLinecap="round" />
        <line x1="40" y1="15" x2="125" y2="15" stroke="#9b7e5a" strokeWidth="6" strokeLinecap="round" />
        <line x1="65" y1="15" x2="40" y2="40" stroke="#9b7e5a" strokeWidth="4" strokeLinecap="round" />
        {/* rope — moves with character during hanging */}
        <g className={hanging ? 'hang-rope' : ''} style={hanging ? { transformOrigin: '125px 15px' } : undefined}>
          <line x1="125" y1="15" x2="125" y2={complete ? 38 : 32} stroke="#c9a86a" strokeWidth="3" strokeLinecap="round" />
          {/* character group */}
          <g className={`${hanging ? 'hang-figure' : ''}${isDeath ? ' hang-death' : ''}`}>
            {showHead && (
              <circle cx="125" cy="52" r="16" fill="#fff7ed" stroke="#44403c" strokeWidth="2.2" className={wrongCount === 1 ? 'hang-part-in' : ''} />
            )}
            {showHead && (
              <>
                <circle cx="120" cy="50" r="1.7" fill="#44403c" className="hang-head" />
                <circle cx="130" cy="50" r="1.7" fill="#44403c" className="hang-head" />
                <path d={complete ? 'M119 58 Q125 54 131 58' : 'M119 57 Q125 60 131 57'} stroke="#44403c" strokeWidth="1.4" fill="none" strokeLinecap="round" className="hang-torso" />
              </>
            )}
            {showBody && <line x1="125" y1="68" x2="125" y2="105" stroke="#44403c" strokeWidth="2.4" strokeLinecap="round" className={wrongCount === 2 ? 'hang-part-in hang-body' : 'hang-body'} />}
{showArms && (
              <>,
                <line x1="125" y1="78" x2="108" y2="92" stroke="#44403c" strokeWidth="2.2" strokeLinecap="round" className="hang-left-arm" />
                <line x1="125" y1="78" x2="142" y2="92" stroke="#44403c" strokeWidth="2.2" strokeLinecap="round" className="hang-right-arm" />
              </>
            )}
{showLegs && (
              <>,
                <line x1="125" y1="105" x2="110" y2="128" stroke="#44403c" strokeWidth="2.2" strokeLinecap="round" className="hang-left-leg" />
                <line x1="125" y1="105" x2="140" y2="128" stroke="#44403c" strokeWidth="2.2" strokeLinecap="round" className="hang-right-leg" />
              </>
            )}
          </g>
        </g>
      </svg>
      <style>{`
        .hang-part-in { animation: hangPartIn 260ms ease-out both; }
        @keyframes hangPartIn { from { opacity:0; transform: scale(0.7); } to { opacity:1; transform: scale(1); } }
        .hang-complete { animation: hangComplete 300ms ease-out both; }
        @keyframes hangComplete { from { transform: translateY(-4px); } to { transform: translateY(0); } }
        .hang-figure { animation: hangDrop 380ms cubic-bezier(0.34,1.26,0.64,1) both 420ms, hangSwing 650ms ease-in-out 800ms; }
        .hang-rope { animation: hangRopeSwing 650ms ease-in-out 800ms; }
        @keyframes hangDrop { from { transform: translateY(-10px); } to { transform: translateY(14px); } }
        @keyframes hangSwing { 0%{ transform: translateY(14px) rotate(0deg);} 25%{transform: translateY(14px) rotate(2deg);} 50%{transform: translateY(14px) rotate(-1.6deg);} 75%{transform: translateY(14px) rotate(1deg);} 100%{transform: translateY(14px) rotate(0deg);} }
        @keyframes hangRopeSwing { 0%{transform: rotate(0deg);} 25%{transform: rotate(1.2deg);} 50%{transform: rotate(-1deg);} 75%{transform: rotate(0.6deg);} 100%{transform: rotate(0deg);} }
        .hang-death.hang-figure {
          animation: hangDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s,
            hangRopeDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s;
        }

        .hang-death .hang-head {
          animation: headDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s;
        }
        .hang-death .hang-torso {
          animation: torsoDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s;
        }
        .hang-death .hang-left-arm,
        .hang-death .hang-right-arm {
          animation: armDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s;
        }
        .hang-death .hang-left-leg,
        .hang-death .hang-right-leg {
          animation: legDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s;
        }
        .hang-death .hang-rope {
          animation: ropeDeath 1.8s cubic-bezier(0.34,1.56,0.64,1) both 0s;
        }

@keyframes hangDeath {
           0%   { transform: translateY(14px) rotate(0deg); }
           5%   { transform: translateY(12px) rotate(0deg); }
           10%  { transform: translateY(14px) rotate(0deg); }
           15%  { transform: translateY(12px) rotate(0deg); }
           20%  { transform: translateY(14px) rotate(0deg); }
           25%  { transform: translateY(14px) rotate(0deg); }
           30%  { transform: translateY(16px) rotate(2deg); }
           35%  { transform: translateY(20px) rotate(5deg); }
           40%  { transform: translateY(28px) rotate(12deg); }
           45%  { transform: translateY(30px) rotate(18deg); }
           50%  { transform: translateY(30px) rotate(22deg); }
           55%  { transform: translateY(28px) rotate(20deg); }
           60%  { transform: translateY(24px) rotate(15deg); }
           65%  { transform: translateY(20px) rotate(10deg); }
           70%  { transform: translateY(18px) rotate(6deg); }
           75%  { transform: translateY(16px) rotate(3deg); }
           80%  { transform: translateY(15px) rotate(1deg); }
           85%  { transform: translateY(14.5px) rotate(0.3deg); }
           90%  { transform: translateY(14.2px) rotate(0.1deg); }
           95%  { transform: translateY(14.1px) rotate(0.05deg); }
           100% { transform: translateY(14px) rotate(0deg); }
         }

         @keyframes headDeath {
           0%   { transform: translateY(0) rotate(0deg); }
           20%  { transform: translateY(0) rotate(0deg); }
           30%  { transform: translateY(-1px) rotate(-2deg); }
           40%  { transform: translateY(1px) rotate(2deg); }
           50%  { transform: translateY(0) rotate(0deg); }
           60%  { transform: translateY(0) rotate(0deg); }
           70%  { transform: translateY(-0.5px) rotate(-1deg); }
           80%  { transform: translateY(0.5px) rotate(1deg); }
           90%  { transform: translateY(0) rotate(0deg); }
           100% { transform: translateY(0) rotate(0deg); }
         }

         @keyframes torsoDeath {
           0%   { transform: translateY(0) rotate(0deg); }
           20%  { transform: translateY(0) rotate(0deg); }
           25%  { transform: translateY(2px) rotate(2deg); }
           30%  { transform: translateY(4px) rotate(4deg); }
           35%  { transform: translateY(6px) rotate(6deg); }
           40%  { transform: translateY(8px) rotate(8deg); }
           45%  { transform: translateY(10px) rotate(10deg); }
           50%  { transform: translateY(12px) rotate(12deg); }
           55%  { transform: translateY(10px) rotate(10deg); }
           60%  { transform: translateY(8px) rotate(8deg); }
           65%  { transform: translateY(6px) rotate(6deg); }
           70%  { transform: translateY(4px) rotate(4deg); }
           75%  { transform: translateY(2px) rotate(2deg); }
           80%  { transform: translateY(0) rotate(0deg); }
           85%  { transform: translateY(0) rotate(0deg); }
           90%  { transform: translateY(0) rotate(0deg); }
           95%  { transform: translateY(0) rotate(0deg); }
           100% { transform: translateY(0) rotate(0deg); }
         }

         @keyframes armDeath {
           0%   { transform: rotate(0deg); }
           10%  { transform: rotate(0deg); }
           20%  { transform: rotate(-5deg); }
           30%  { transform: rotate(5deg); }
           40%  { transform: rotate(-8deg); }
           50%  { transform: rotate(12deg); }
           60%  { transform: rotate(-10deg); }
           70%  { transform: rotate(6deg); }
           80%  { transform: rotate(-3deg); }
           90%  { transform: rotate(2deg); }
           100% { transform: rotate(0deg); }
         }

         @keyframes legDeath {
           0%   { transform: rotate(0deg); }
           10%  { transform: rotate(0deg); }
           20%  { transform: rotate(-4deg); }
           30%  { transform: rotate(4deg); }
           40%  { transform: rotate(-6deg); }
           50%  { transform: rotate(8deg); }
           60%  { transform: rotate(-5deg); }
           70%  { transform: rotate(3deg); }
           80%  { transform: rotate(-2deg); }
           90%  { transform: rotate(1deg); }
           100% { transform: rotate(0deg); }
         }

         @keyframes ropeDeath {
           0%   { transform: rotate(0deg); }
           5%   { transform: rotate(0deg); }
           10%  { transform: rotate(-2deg); }
           20%  { transform: rotate(4deg); }
           30%  { transform: rotate(-6deg); }
           40%  { transform: rotate(8deg); }
           50%  { transform: rotate(-6deg); }
           60%  { transform: rotate(4deg); }
           70%  { transform: rotate(-2deg); }
           80%  { transform: rotate(1deg); }
           90%  { transform: rotate(-0.5deg); }
           100% { transform: rotate(0deg); }
         }

        @media (prefers-reduced-motion: reduce) {
          .hang-part-in, .hang-complete, .hang-figure, .hang-rope { animation: none !important; }
          .hang-figure { transform: translateY(14px) !important; }
          .hang-death.hang-figure { animation: none !important; }
          .hang-death .hang-head,
          .hang-death .hang-torso,
          .hang-death .hang-left-arm,
          .hang-death .hang-right-arm,
          .hang-death .hang-left-leg,
          .hang-death .hang-right-leg,
          .hang-death .hang-rope { animation: none !important; }
          .hang-death .hang-head,
          .hang-death .hang-torso { transform: none !important; }
        }
      `}</style>
    </div>
  );
}

const MAX_WRONG = 5;
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

export default function Hangman() {
  const { t } = useTranslation('game');
  const [round, setRound] = useState(null); // [{ id, english, uzbek }]
  const [roundId, setRoundId] = useState(null);
  const [level, setLevel] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [guessed, setGuessed] = useState(new Set());
  const [wrongCount, setWrongCount] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'incorrect' | null
  const [hangPhase, setHangPhase] = useState('idle'); // idle | hanging | settled
  const [winAnim, setWinAnim] = useState(false);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { record } = useGameRecord('hangman', !!result);

  const startRound = useCallback(async () => {
    setLoading(true);
    setResult(null);
    setAnswers([]);
    setIndex(0);
    setGuessed(new Set());
    setWrongCount(0);
    setFeedback(null);
    setHangPhase('idle');
    setWinAnim(false);
    setError(null);
    try {
      const { roundId: rid, level: lvl, words } = await getHangmanRound();
      setRoundId(rid);
      setLevel(lvl);
      setRound(words);
    } catch (err) {
      setError(err.message || String(err));
      setRound(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    startRound();
  }, [startRound]);

  const current = round?.[index];
  const solved = current && !feedback && current.english.toLowerCase().split('').every((ch) => guessed.has(ch));

  const recordAnswer = (answer, skipped) => {
    const isCorrect = !skipped && answer.toLowerCase() === current.english.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setAnswers((prev) => [...prev, { vocabulary_id: current.id, answer, used_hint: false, skipped }]);
  };

  // Auto-record the moment the word is fully revealed or lives run out
  useEffect(() => {
    if (!current || feedback) return;
    if (solved) {
      setWinAnim(true);
      setTimeout(() => recordAnswer(current.english, false), 420);
    } else if (wrongCount >= MAX_WRONG) {
      setHangPhase('hanging');
      setTimeout(() => setHangPhase('settled'), 1500);
      setTimeout(() => recordAnswer('', true), 950);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved, wrongCount, current, feedback]);

  const handleGuess = (letter) => {
    if (feedback || guessed.has(letter) || submitting) return;
    const next = new Set(guessed);
    next.add(letter);
    setGuessed(next);
    if (!current.english.toLowerCase().includes(letter)) {
      setWrongCount((c) => c + 1);
    }
  };

  const handleNext = async () => {
    if (submitting) return;
    if (index + 1 < round.length) {
      setIndex((i) => i + 1);
      setGuessed(new Set());
      setWrongCount(0);
      setFeedback(null);
      setHangPhase('idle');
      setWinAnim(false);
      return;
    }
    setSubmitting(true);
    setLoading(true);
    setError(null);
    try {
      const res = await submitGameRound('hangman', roundId, answers);
      setResult(res);
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  if (loading && !result) {
    return <p className="p-10 text-center text-sm text-ink/40">{t('loading')}</p>;
  }

  if (result) {
    const isWin = result.pass;
    return (
      <div className="mx-auto max-w-sm animate-[fadeIn_0.3s_ease-out]">
        <div className={`overflow-hidden rounded-2xl p-6 text-center shadow-card sm:p-8 ${isWin ? 'bg-gradient-to-br from-emerald-50 to-teal-100' : 'bg-gradient-to-br from-stone-50 to-stone-100'}`}>
          {isWin ? (
            <>
              <div className="animate-[bounceIn_0.4s_ease-out] motion-safe:animate-[bounceIn_0.4s_ease-out]">
                <PartyPopper size={36} className="mx-auto text-emerald-500" aria-hidden="true" />
              </div>
              <h1 className="mt-2 font-display text-xl font-bold text-ink">{t('resultsTitle')}</h1>
              <p className="mt-1 animate-[scaleIn_0.3s_ease-out_0.2s_both] text-sm font-semibold text-emerald-600">{t('wordSaved')}</p>
            </>
          ) : (
            <>
              <p className="text-2xl" aria-hidden>🪢</p>
              <h1 className="mt-2 font-display text-xl font-bold text-ink">{t('gameOverTitle')}</h1>
              <p className="mt-1 text-sm text-stone-500">{t('wordNotSaved')}</p>
            </>
          )}
          {result.game_points_awarded > 0 ? (
            <div className="mt-4 animate-[scaleIn_0.3s_ease-out_0.15s_both]">
              <p className="font-display text-5xl font-extrabold text-amber-500">+{result.game_points_awarded}</p>
              <p className="mt-1 text-sm font-semibold text-amber-600">{t('gamePoints')}{result.game_points_is_perfect ? ' ⭐' : ''}</p>
            </div>
          ) : (
            <p className="mt-4 font-display text-5xl font-extrabold text-brand-600">{result.score}</p>
          )}
          <div className="mt-2 flex items-center justify-center gap-3 text-sm font-medium text-ink/60">
            <span>{t('correctCount', { correct: result.words_correct, total: result.words_total })}</span>
          </div>
          {result.is_new_best && (
            <p className="mt-3 inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950 animate-[pulse_1s_ease-in-out_infinite]">{t('newBest')}</p>
          )}

          <GameLevelStatus
            level={result.level}
            pass={result.pass}
            leveledUp={result.leveled_up}
            gamePointsAwarded={result.game_points_awarded}
            gamePointsIsPerfect={result.game_points_is_perfect}
          />

          <GameLeaderboardBlock record={record} isNewBest={result.is_new_best} />

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              onClick={startRound}
              className="flex items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-sm transition-transform active:scale-95"
            >
              <RefreshCw size={16} aria-hidden="true" /> {t('playAgain')}
            </button>
            <Link
              to="/games"
              className="flex items-center justify-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink/70 shadow-sm transition-transform active:scale-95"
            >
              <ArrowLeft size={16} aria-hidden="true" /> {t('backToPortal')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-card">
        <p className="font-display text-lg font-semibold text-rose-600">{t('loadError')}</p>
        <button
          onClick={handleNext}
          disabled={submitting}
          className="mt-4 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-transform active:scale-95 disabled:opacity-50"
        >
          {t('retryButton')}
        </button>
      </div>
    );
  }

  if (!round || round.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-card">
        <p className="font-display text-lg font-semibold text-ink">{t('noWords')}</p>
      </div>
    );
  }

  const livesLeft = MAX_WRONG - wrongCount;

  return (
    <div className="mx-auto max-w-sm">
      <header className="mb-4 flex items-center gap-2">
        <Link to="/games" className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/70 text-ink/55 ring-1 ring-ink/10 hover:bg-white hover:text-ink" aria-label={t('backToPortal')}>
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <h1 className="font-display text-lg font-bold text-ink">🪢 {t('hangmanTitle')}</h1>
        <span className="ml-auto"><LevelBadge level={level} /></span>
      </header>

      <div className="mb-4">
        <GameProgress current={index} total={round.length} />
        <p className="mt-1.5 text-center text-xs font-semibold text-ink/40">{t('wordOf', { current: index + 1, total: round.length })}</p>
      </div>

      <div className={`rounded-2xl p-5 shadow-card sm:p-6 transition-colors duration-300 ${winAnim ? 'bg-gradient-to-br from-emerald-50 to-teal-100' : hangPhase !== 'idle' ? 'bg-gradient-to-br from-stone-50 to-stone-100' : 'bg-gradient-to-br from-fuchsia-50 to-purple-100'}`}>
        <Gallows wrongCount={wrongCount} phase={hangPhase} />

        <div className="flex items-center justify-center gap-1">
          {Array.from({ length: MAX_WRONG }).map((_, i) => (
            <Heart
              key={i}
              size={18}
              className={`transition-all duration-300 ${i < livesLeft ? 'fill-rose-500 text-rose-500 scale-100' : 'text-ink/15 scale-75 opacity-40'}`}
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="mt-3 text-center text-xs font-bold uppercase tracking-wide text-fuchsia-700/60">{current.uzbek}</p>

        <div className="mt-2 flex flex-wrap justify-center gap-1.5" aria-label={current.english}>
          {current.english.split('').map((ch, i) => {
            const revealed = guessed.has(ch.toLowerCase()) || feedback;
            return (
              <span
                key={i}
                className={`flex h-10 w-8 flex-shrink-0 items-center justify-center border-b-4 border-fuchsia-400 font-display text-xl font-bold text-fuchsia-900 sm:h-12 sm:w-9 sm:text-2xl transition-all duration-200 ${revealed ? 'animate-letter-reveal' : ''}`}
              >
                {revealed ? ch.toUpperCase() : ''}
              </span>
            );
          })}
        </div>

        {feedback && hangPhase === 'idle' && !winAnim && (
          <p
            role="status"
            className={`mt-3 flex items-center justify-center gap-1.5 text-center text-sm font-bold animate-[scaleIn_0.2s_ease-out] ${
              feedback === 'correct' ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {feedback === 'correct' ? (
              <>
                <CheckCircle2 size={18} aria-hidden="true" /> {t('correct')}
              </>
            ) : (
              <>
                <XCircle size={18} aria-hidden="true" /> {t('incorrect')} ({current.english})
              </>
            )}
          </p>
        )}

        <div className="mt-4 flex flex-col items-center gap-1">
          {ROWS.map((row, i) => (
            <div key={i} className="flex w-full justify-center gap-1">
              {row.split('').map((letter) => {
                const isGuessed = guessed.has(letter);
                const isHit = isGuessed && current.english.toLowerCase().includes(letter);
                let style = 'bg-white text-ink hover:bg-ink/5 active:scale-95 hover:shadow-md';
                if (isGuessed) style = isHit ? 'bg-emerald-500 text-white animate-correct' : 'bg-ink/10 text-ink/30 animate-incorrect';
                return (
                  <button
                    key={letter}
                    onClick={() => handleGuess(letter)}
                    disabled={!!feedback || isGuessed || submitting}
                    aria-label={letter}
                    className={`flex h-11 flex-1 max-w-[2.25rem] items-center justify-center rounded-md text-xs font-bold shadow-sm transition-all duration-200 sm:h-10 sm:max-w-[2rem] sm:text-sm ${style}`}
                  >
                    {letter.toUpperCase()}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          {feedback && (
            <button
              onClick={handleNext}
              disabled={submitting}
              className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform active:scale-95 disabled:opacity-50"
            >
              {submitting ? t('loading') : t('next')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
