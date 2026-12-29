import { ArrowRight, MessageSquareText } from 'lucide-react';
import { ADVICE_TOPICS, type AdviceRecord } from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import { MagneticWrap } from './MagneticButton';

interface AdviceSectionProps {
  onOpenAdvice: (presetTopic?: string) => void;
  recentAdvice: AdviceRecord[];
}

export function AdviceSection({ onOpenAdvice, recentAdvice }: AdviceSectionProps) {
  const reveal = useReveal();

  return (
    <section
      id="maslahat"
      className="relative bg-white dark:bg-[#070b17] text-slate-900 dark:text-white py-20 sm:py-24 border-b border-slate-200 dark:border-slate-900 transition-colors duration-200 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-cyan-400/10 dark:bg-cyan-500/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          {/* Left Callout */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">
              Ochiq muloqot
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Akademiyani yaxshilash bo‘yicha maslahatingiz bormi?
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[54ch]">
              Yangi kurs ochish, dars vaqtlarini qulaylashtirish, laboratoriya jihozlari yoki o‘quvchilar uchun musobaqalar haqidagi har bir g‘oyani qabul qilamiz.
            </p>
            <p className="mt-4 inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30">
              Direktor Nursaidga yuboriladi
            </p>

            <div className="mt-8">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => onOpenAdvice()}
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl shadow-[0_0_26px_-6px_rgba(34,211,238,0.65)] hover:shadow-[0_0_32px_-4px_rgba(34,211,238,0.85)] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#070b17]"
                >
                  <MessageSquareText className="w-4 h-4" />
                  <span>Maslahat yozish</span>
                </button>
              </MagneticWrap>
            </div>
          </div>

          {/* Right Topic Shortcuts + Recent Local History */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/65 backdrop-blur-xl p-6 sm:p-7">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Mavzuni tanlab darhol boshlang
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Tanlangan mavzu maslahat oynasida avtomatik belgilanadi.
              </p>

              <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
                {ADVICE_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => onOpenAdvice(topic)}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left text-sm sm:text-[15px] font-medium text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                  >
                    <span>{topic}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {recentAdvice.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6">
                <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  Shu brauzerda tayyorlangan so‘nggi maslahatlaringiz
                </p>
                <div className="mt-3 space-y-3">
                  {recentAdvice.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="pt-3 first:pt-0 first:border-t-0 border-t border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {item.topic}
                        </span>
                        <span className="font-mono tabular-nums">{item.createdAt}</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                        {item.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
