import { Cpu } from 'lucide-react';
import { useEffect, useState } from 'react';

export function SplashLoader() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (phase === 'done') return;

    const rafId = window.requestAnimationFrame(() => setStarted(true));
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 950);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1250);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#050811] transition-opacity duration-300 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <div className="relative w-16 h-16 rounded-2xl bg-slate-950 border border-cyan-400/50 flex items-center justify-center shadow-[0_0_36px_-6px_rgba(34,211,238,0.55)] clip-chamfer">
          <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
        </div>

        <div className="text-center">
          <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            CAMPUS{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-400 dark:from-cyan-300 dark:via-indigo-300 dark:to-cyan-400 bg-clip-text text-transparent">
              AYTI
            </span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Oltinko‘l · Andijon
          </p>
        </div>

        <div className="w-44 h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-indigo-400 to-cyan-300 transition-transform duration-[900ms] ease-out ${
              started ? 'scale-x-100' : 'scale-x-0'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
