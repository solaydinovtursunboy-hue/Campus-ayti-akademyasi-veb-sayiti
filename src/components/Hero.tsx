import { ArrowRight, CalendarDays, Cpu, MessageSquareText, Wallet } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { HERO_IMAGE } from '../data/academy';
import { translations } from '../data/translations';
import type { Language } from '../data/types';
import { MagneticWrap } from './MagneticButton';
import { ParticleField } from './ParticleField';
import { TiltCard } from './TiltCard';

interface HeroProps {
  isDark: boolean;
  lang: Language;
  onOpenEnroll: () => void;
  onOpenAdvice: () => void;
}

export function Hero({ isDark, lang, onOpenEnroll, onOpenAdvice }: HeroProps) {
  const t = translations[lang].hero;
  const [imgError, setImgError] = useState(false);
  const [cursorGlow, setCursorGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursorGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative -mt-[68px] pt-[108px] pb-16 sm:pt-[124px] sm:pb-20 lg:pt-[134px] lg:pb-24 overflow-x-clip bg-slate-50 dark:bg-[#050811] cyber-grid transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursorGlow.active ? 1 : 0,
          background: isDark
            ? `radial-gradient(520px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(34, 211, 238, 0.09), transparent 65%)`
            : `radial-gradient(520px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(6, 182, 212, 0.07), transparent 65%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-[480px] h-[480px] rounded-full bg-cyan-400/15 dark:bg-cyan-500/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-[460px] h-[460px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/14 blur-[120px]"
      />

      <ParticleField isDark={isDark} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex w-fit items-center text-xs sm:text-[13px] font-medium text-cyan-800 dark:text-cyan-300 bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200 dark:border-slate-800 px-4 py-1.5 clip-chamfer">
              {t.badge}
            </div>

            <h1 className="mt-5 font-display font-extrabold tracking-tight text-slate-950 dark:text-white text-balance text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06]">
              {t.headlineBefore}
              <span className="kinetic-gradient-text bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-400 dark:from-cyan-300 dark:via-indigo-300 dark:to-cyan-400 bg-clip-text text-transparent">
                CAMPUS AYTI
              </span>
              {t.headlineAfter}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[54ch]">
              {t.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={onOpenEnroll}
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] hover:shadow-[0_0_34px_-4px_rgba(34,211,238,0.85)] hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <span>{t.enrollCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </MagneticWrap>

              <button
                type="button"
                onClick={onOpenAdvice}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm sm:text-base font-semibold text-slate-900 dark:text-white bg-white/80 dark:bg-slate-900/70 backdrop-blur-md border border-slate-300 dark:border-slate-700 rounded-xl hover:border-indigo-500 dark:hover:border-cyan-400/70 hover:text-indigo-700 dark:hover:text-cyan-300 transition-all whitespace-nowrap shrink-0"
              >
                <MessageSquareText className="w-4 h-4" />
                <span>{t.adviceCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <TiltCard maxTilt={4} className="w-full flex rounded-2xl">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[395px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-2xl shadow-slate-900/15 dark:shadow-cyan-950/25">
                {!imgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="CAMPUS AYTI"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 via-indigo-950 to-cyan-950">
                    <Cpu className="w-12 h-12 text-cyan-400 mb-3" />
                    <p className="font-display text-lg font-semibold text-white">CAMPUS AYTI</p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-cyan-300">{t.mediaKicker}</p>
                    <p className="font-display text-base sm:text-lg font-semibold text-white mt-0.5">
                      {t.mediaTitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-200 tabular-nums whitespace-nowrap shrink-0">
                    {t.mediaCount}
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <TiltCard maxTilt={5} className="rounded-2xl">
            <div className="h-full rounded-2xl p-5 sm:p-6 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 transition-colors shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.statPriceLabel}
                </span>
                <Wallet className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <p className="mt-2.5 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                {t.statPriceValue}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t.statPriceDesc}</p>
            </div>
          </TiltCard>

          <TiltCard maxTilt={5} className="rounded-2xl">
            <div className="h-full rounded-2xl p-5 sm:p-6 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800/90 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition-colors shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.statScheduleLabel}
                </span>
                <CalendarDays className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <p className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {t.statScheduleValue}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {t.statScheduleDesc}
              </p>
            </div>
          </TiltCard>

          <TiltCard maxTilt={5} className="rounded-2xl">
            <div className="h-full rounded-2xl p-5 sm:p-6 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 transition-colors shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.statTracksLabel}
                </span>
                <Cpu className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <p className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {t.statTracksValue}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {t.statTracksDesc}
              </p>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
