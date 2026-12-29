import { ArrowRight, Code2, Cpu, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { translations } from '../data/translations';
import type { CourseId, Language } from '../data/types';
import { useReveal } from '../hooks/useReveal';

interface CourseMatcherProps {
  lang: Language;
  onSelectCourse: (courseId: CourseId) => void;
}

type InterestChoice = 'hardware' | 'software' | 'both';
type StyleChoice = 'hands' | 'screen';

export function CourseMatcher({ lang, onSelectCourse }: CourseMatcherProps) {
  const t = translations[lang].matcher;
  const tc = translations[lang].courses;
  const reveal = useReveal();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [interest, setInterest] = useState<InterestChoice | null>(null);
  const [style, setStyle] = useState<StyleChoice | null>(null);

  const recommended: CourseId =
    interest === 'hardware'
      ? 'robotics'
      : interest === 'software'
        ? 'programming'
        : style === 'hands'
          ? 'robotics'
          : 'programming';

  const handleReset = () => {
    setInterest(null);
    setStyle(null);
    setStep(1);
  };

  return (
    <section
      id="tanlovchi"
      className="bg-white dark:bg-[#070b17] py-16 sm:py-20 border-y border-slate-200 dark:border-slate-900 transition-colors duration-200"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-9 clip-chamfer reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {t.kicker}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {t.heading}
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span
                className={`px-2.5 py-1 rounded-md border ${
                  step >= 1
                    ? 'border-cyan-500/60 text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-500/10'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                01
              </span>
              <span
                className={`px-2.5 py-1 rounded-md border ${
                  step >= 2
                    ? 'border-cyan-500/60 text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-500/10'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                02
              </span>
              {step === 3 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 ml-1 px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-400 transition-colors font-sans"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t.reset}</span>
                </button>
              )}
            </div>
          </div>

          {step === 1 && (
            <div className="mt-6">
              <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 mb-4">
                {t.step1Prompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {[
                  { id: 'hardware' as const, ...t.interestOptions.hardware, icon: Cpu },
                  { id: 'software' as const, ...t.interestOptions.software, icon: Code2 },
                  { id: 'both' as const, ...t.interestOptions.both, icon: ArrowRight },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setInterest(opt.id);
                        setStep(2);
                      }}
                      className="group text-left p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all"
                    >
                      <Icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mb-3" />
                      <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {opt.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6">
              <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 mb-4">
                {t.step2Prompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setStyle('hands');
                    setStep(3);
                  }}
                  className="text-left p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all"
                >
                  <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mb-2.5" />
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.styleOptions.hands.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {t.styleOptions.hands.desc}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStyle('screen');
                    setStep(3);
                  }}
                  className="text-left p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all"
                >
                  <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mb-2.5" />
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.styleOptions.screen.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {t.styleOptions.screen.desc}
                  </p>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t.back}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="mt-6 rounded-xl bg-slate-950 text-white border border-cyan-500/40 p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-cyan-400">{t.recKicker}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  {tc.items[recommended].title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 max-w-lg leading-relaxed">
                  {t.recReasons[recommended]}
                </p>
                <p className="mt-3 font-mono text-xs sm:text-sm text-cyan-300 tabular-nums">
                  {t.recMeta}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCourse(recommended)}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
              >
                <span>{t.recCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
