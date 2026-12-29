import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { COURSES, MONTHLY_TUITION_UZS, SCHEDULE_OPTIONS, formatUZS } from '../data/academy';
import { translations } from '../data/translations';
import type { CourseId, Language, ScheduleId } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

interface CoursesAndScheduleProps {
  lang: Language;
  onEnrollWithPreset: (courseId: CourseId, scheduleId?: ScheduleId) => void;
  onSuggestCourse?: (topic: string) => void;
}

type CatalogFilter = 'all' | 'core' | 'upcoming';

interface ExtraTrack {
  id: 'graphic-design' | 'canva' | 'web-dev' | 'python' | 'ai';
  icon: typeof Palette;
  accent: string;
  badgeType: 'soon' | 'special';
  copy: Record<
    Language,
    {
      title: string;
      status: string;
      desc: string;
      topics: string[];
      duration: string;
    }
  >;
}

const EXTRA_TRACKS: ExtraTrack[] = [
  {
    id: 'graphic-design',
    icon: Palette,
    accent: 'from-fuchsia-500/20 to-cyan-500/10 text-fuchsia-600 dark:text-fuchsia-300 border-fuchsia-500/30',
    badgeType: 'soon',
    copy: {
      uz: {
        title: 'Grafik Dizayn',
        status: 'Qo‘shimcha / Yaqinda',
        desc: 'Brending, ranglar uyg‘unligi, tipografika va ijtimoiy tarmoqlar uchun professional poster dizayni.',
        topics: ['Rang va kompozitsiya', 'Logo va brending', 'SMM posterlar'],
        duration: 'Maxsus modul',
      },
      ru: {
        title: 'Графический дизайн',
        status: 'Доп. / Скоро',
        desc: 'Брендинг, теория цвета, типографика и дизайн профессиональных постеров для соцсетей.',
        topics: ['Цвет и композиция', 'Логотип и брендинг', 'SMM-постеры'],
        duration: 'Спецмодуль',
      },
      en: {
        title: 'Graphic Design',
        status: 'Extra / Soon',
        desc: 'Branding, color harmony, typography, and professional poster layouts for social media.',
        topics: ['Color & composition', 'Logo & branding', 'Social posters'],
        duration: 'Special module',
      },
    },
  },
  {
    id: 'canva',
    icon: Layers,
    accent: 'from-sky-500/20 to-indigo-500/10 text-sky-600 dark:text-sky-300 border-sky-500/30',
    badgeType: 'special',
    copy: {
      uz: {
        title: 'Canva',
        status: 'Maxsus modul',
        desc: 'Tezkor taqdimotlar, infografika, vizitka va vizual kontentni noldan professional darajada tayyorlash.',
        topics: ['Taqdimot va slaydlar', 'Infografika', 'Kontent shablonlari'],
        duration: 'Amaliy intensiv',
      },
      ru: {
        title: 'Canva',
        status: 'Спецмодуль',
        desc: 'Быстрое создание презентаций, инфографики, визиток и визуального контента с нуля.',
        topics: ['Презентации', 'Инфографика', 'Шаблоны контента'],
        duration: 'Практический интенсив',
      },
      en: {
        title: 'Canva',
        status: 'Special module',
        desc: 'Fast, polished presentations, infographics, cards, and visual content built from scratch.',
        topics: ['Slide decks', 'Infographics', 'Content templates'],
        duration: 'Hands-on sprint',
      },
    },
  },
  {
    id: 'web-dev',
    icon: Globe,
    accent: 'from-cyan-500/20 to-emerald-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    badgeType: 'soon',
    copy: {
      uz: {
        title: 'Veb Dasturlash',
        status: 'Qo‘shimcha / Yaqinda',
        desc: 'HTML, CSS, Tailwind va JavaScript asosida zamonaviy, mobilga mos saytlar va interaktiv sahifalar yaratish.',
        topics: ['HTML5 & CSS3', 'Responsive layout', 'JavaScript asoslari'],
        duration: 'Amaliy yo‘nalish',
      },
      ru: {
        title: 'Веб-разработка',
        status: 'Доп. / Скоро',
        desc: 'Создание современных адаптивных сайтов и интерактивных страниц на HTML, CSS и JavaScript.',
        topics: ['HTML5 и CSS3', 'Адаптивная верстка', 'Основы JavaScript'],
        duration: 'Практический трек',
      },
      en: {
        title: 'Web Development',
        status: 'Extra / Soon',
        desc: 'Build modern responsive websites and interactive pages with HTML, CSS, and JavaScript.',
        topics: ['HTML5 & CSS3', 'Responsive layouts', 'JavaScript basics'],
        duration: 'Practical track',
      },
    },
  },
  {
    id: 'python',
    icon: Terminal,
    accent: 'from-amber-500/20 to-cyan-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
    badgeType: 'soon',
    copy: {
      uz: {
        title: 'Python',
        status: 'Qo‘shimcha / Yaqinda',
        desc: 'Algoritmik fikrlash, Telegram bot asoslari, avtomatlashtirish va dasturlash mantiqini chuqur o‘rganish.',
        topics: ['Sintaksis va mantiq', 'Mini dasturlar', 'Bot yaratishga kirish'],
        duration: 'O‘rta bosqich',
      },
      ru: {
        title: 'Python',
        status: 'Доп. / Скоро',
        desc: 'Алгоритмическое мышление, основы Telegram-ботов, автоматизация и чистая логика кода.',
        topics: ['Синтаксис и логика', 'Мини-программы', 'Введение в боты'],
        duration: 'Следующий этап',
      },
      en: {
        title: 'Python',
        status: 'Extra / Soon',
        desc: 'Algorithmic thinking, Telegram bot basics, automation, and clear coding logic.',
        topics: ['Syntax & logic', 'Mini programs', 'Intro to bots'],
        duration: 'Next stage',
      },
    },
  },
  {
    id: 'ai',
    icon: Sparkles,
    accent: 'from-indigo-500/20 to-cyan-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    badgeType: 'special',
    copy: {
      uz: {
        title: 'Sun’iy Intellekt',
        status: 'Maxsus modul',
        desc: 'Prompt yozish, o‘qish va loyihalarni tezlashtirish, hamda zamonaviy AI vositalaridan mas’uliyatli foydalanish.',
        topics: ['Prompt engineering', 'AI bilan dizayn/kod', '1-oylik AI amaliyoti'],
        duration: 'Maxsus modul',
      },
      ru: {
        title: 'Искусственный интеллект',
        status: 'Спецмодуль',
        desc: 'Грамотные промпты, ускорение учебы и проектов, осознанная работа с современными AI-инструментами.',
        topics: ['Промпт-инжиниринг', 'AI для дизайна и кода', 'AI-практикум'],
        duration: 'Спецмодуль',
      },
      en: {
        title: 'Artificial Intelligence',
        status: 'Special module',
        desc: 'Effective prompting, faster learning and project workflows, and responsible use of modern AI tools.',
        topics: ['Prompt engineering', 'AI for design & code', 'Monthly AI practice'],
        duration: 'Special module',
      },
    },
  },
];

const EXTRA_UI: Record<
  Language,
  {
    tabAll: string;
    tabCore: string;
    tabUpcoming: string;
    extraKicker: string;
    extraHeading: string;
    extraDesc: string;
    suggestBtn: string;
    suggestTopic: string;
  }
> = {
  uz: {
    tabCore: 'Asosiy kurslar (2)',
    tabUpcoming: 'Qo‘shimcha / Yaqinda (5)',
    tabAll: 'Barchasi (7)',
    extraKicker: 'Kengaytirilgan katalog',
    extraHeading: 'Qo‘shimcha va yaqinda ochiladigan yo‘nalishlar',
    extraDesc:
      'Asosiy fokusimiz Robototexnika va Boshlang‘ich dasturlash bo‘lib qoladi. Quyidagi modullar talab va guruhlar shakllanishiga qarab ochiladi.',
    suggestBtn: 'Qiziqish bildirish',
    suggestTopic: 'Yangi kurs g‘oyasi',
  },
  ru: {
    tabCore: 'Основные курсы (2)',
    tabUpcoming: 'Доп. / Скоро (5)',
    tabAll: 'Все (7)',
    extraKicker: 'Расширенный каталог',
    extraHeading: 'Дополнительные и будущие направления',
    extraDesc:
      'Главный фокус — Робототехника и Основы программирования. Эти модули открываются по мере набора групп.',
    suggestBtn: 'Оставить интерес',
    suggestTopic: 'Идея нового курса',
  },
  en: {
    tabCore: 'Core courses (2)',
    tabUpcoming: 'Extra / Soon (5)',
    tabAll: 'All (7)',
    extraKicker: 'Expanded catalog',
    extraHeading: 'Additional and upcoming tracks',
    extraDesc:
      'Our primary focus remains Robotics and Beginner Programming. These modules open as groups form.',
    suggestBtn: 'Express interest',
    suggestTopic: 'New course idea',
  },
};

export function CoursesAndSchedule({
  lang,
  onEnrollWithPreset,
  onSuggestCourse,
}: CoursesAndScheduleProps) {
  const t = translations[lang].courses;
  const ui = EXTRA_UI[lang];
  const headerReveal = useReveal();
  const scheduleReveal = useReveal();
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [selectedMonths, setSelectedMonths] = useState<Record<CourseId, number>>({
    robotics: 0,
    programming: 0,
  });
  const [activeSchedule, setActiveSchedule] = useState<ScheduleId>('odd');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const scheduleDays = activeSchedule === 'odd' ? t.oddDays : t.evenDays;
  const scheduleSlots =
    SCHEDULE_OPTIONS.find((item) => item.id === activeSchedule)?.slots ??
    SCHEDULE_OPTIONS[0].slots;

  const showCore = catalogFilter === 'all' || catalogFilter === 'core';
  const showUpcoming = catalogFilter === 'all' || catalogFilter === 'upcoming';

  return (
    <section
      id="kurslar"
      className="relative bg-white dark:bg-[#070b17] py-20 sm:py-24 border-y border-slate-200 dark:border-slate-900 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={headerReveal.ref}
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 reveal-base ${
            headerReveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">{t.kicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.subheading}
            </p>
          </div>

          {/* Catalog Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.heading}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: ui.tabAll },
                { id: 'core', label: ui.tabCore },
                { id: 'upcoming', label: ui.tabUpcoming },
              ] as const
            ).map((tab) => {
              const active = catalogFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCatalogFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlighted Core Courses */}
        {showCore && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
            {COURSES.map((course) => {
              const loc = t.items[course.id];
              const activeMonthIndex = selectedMonths[course.id];
              const activeModule = loc.modules[activeMonthIndex];
              const Icon = course.id === 'robotics' ? Cpu : Code2;

              return (
                <TiltCard key={course.id} maxTilt={3.5} className="rounded-2xl flex">
                  <article className="flex flex-col w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/65 backdrop-blur-xl overflow-hidden transition-colors hover:border-cyan-500/50 dark:hover:border-cyan-400/50">
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      {!failedImages[course.id] ? (
                        <img
                          src={course.image}
                          alt={loc.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [course.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-6">
                          <Icon className="w-10 h-10 text-cyan-400 mb-2" />
                          <span className="font-display font-semibold">{loc.title}</span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent"
                      />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-slate-100">
                        <span>
                          {loc.ageRange}{' '}
                          <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>{' '}
                          {loc.formatLabel}
                        </span>
                        <span className="font-mono text-cyan-300 tabular-nums">
                          {formatUZS(MONTHLY_TUITION_UZS)}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col p-6 sm:p-7">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {course.index}. {loc.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                        {loc.subtitle}
                      </p>
                      <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {loc.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-slate-200/90 dark:border-slate-800">
                        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-950/80 rounded-lg border border-transparent dark:border-slate-800">
                          {loc.modules.map((mod, idx) => {
                            const isActive = activeMonthIndex === idx;
                            return (
                              <button
                                key={mod.month}
                                type="button"
                                onClick={() =>
                                  setSelectedMonths((prev) => ({
                                    ...prev,
                                    [course.id]: idx,
                                  }))
                                }
                                className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                  isActive
                                    ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-cyan-300 shadow-sm'
                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                {mod.month}
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-4 min-h-[126px]">
                          <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                            {activeModule.title}
                          </p>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {activeModule.summary}
                          </p>
                          <ul className="mt-3 space-y-1.5">
                            {activeModule.outcomes.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                              >
                                <Check className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-200/90 dark:border-slate-800 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {t.monthlyLabel}
                          </p>
                          <p className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                            {formatUZS(MONTHLY_TUITION_UZS)} {t.perMonth}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onEnrollWithPreset(course.id, activeSchedule)}
                          className="inline-flex items-center justify-center gap-1.5 min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-xl hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{t.enrollButton}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        )}

        {/* Expanded Upcoming & Special Modules */}
        {showUpcoming && (
          <div className={showCore ? 'mt-12 pt-10 border-t border-slate-200 dark:border-slate-800/80' : 'mt-10'}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {ui.extraKicker}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {ui.extraHeading}
                </h3>
              </div>
              <p className="max-w-md text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {ui.extraDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXTRA_TRACKS.map((track) => {
                const loc = track.copy[lang];
                const Icon = track.icon;
                return (
                  <article
                    key={track.id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/55 p-6 transition-all hover:border-cyan-500/40 dark:hover:border-cyan-400/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${track.accent} border flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap ${
                            track.badgeType === 'special'
                              ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30'
                              : 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30'
                          }`}
                        >
                          {loc.status}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                        {loc.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {loc.desc}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {loc.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <Check className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {loc.duration}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSuggestCourse
                            ? onSuggestCourse(ui.suggestTopic)
                            : onEnrollWithPreset('programming', activeSchedule)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:text-cyan-900 dark:hover:text-cyan-200 transition-colors whitespace-nowrap"
                      >
                        <span>{ui.suggestBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <div
          id="jadval"
          ref={scheduleReveal.ref}
          className={`mt-7 rounded-2xl bg-slate-950 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-[#080f1f] dark:to-indigo-950/50 text-white p-7 sm:p-10 border border-slate-800 dark:border-slate-800/90 shadow-xl reveal-base ${
            scheduleReveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-cyan-400">{t.scheduleKicker}</p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {t.scheduleHeading}
              </h3>
              <p className="mt-4 font-mono text-3xl sm:text-4xl font-bold text-cyan-400 tabular-nums">
                {formatUZS(MONTHLY_TUITION_UZS)}
                <span className="font-sans text-base font-normal text-slate-300">
                  {' '}
                  {t.perMonth}
                </span>
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                {t.schedulePerks.map((perk, i) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        i === 1 ? 'text-indigo-400' : 'text-cyan-400'
                      }`}
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <CalendarDays className="w-4 h-4 text-cyan-400" />
                  <span>{t.chooseDays}</span>
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
                  {(['odd', 'even'] as ScheduleId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveSchedule(id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        id === activeSchedule
                          ? 'bg-cyan-400 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {id === 'odd' ? t.oddShort : t.evenShort}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-slate-400">{t.mainDaysLabel}</p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {scheduleDays.join(', ')}
                  </p>
                  <p className="mt-3 text-xs font-medium text-slate-400">{t.bonusDayLabel}</p>
                  <p className="mt-1 text-sm font-semibold text-cyan-300">{t.bonusDayValue}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">{t.shiftsLabel}</p>
                  <div className="mt-2 space-y-2">
                    {scheduleSlots.map((slot) => (
                      <div
                        key={slot}
                        className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-900/90 border border-slate-800 font-mono text-sm text-slate-100 tabular-nums"
                      >
                        <span>{slot}</span>
                        <span className="font-sans text-xs text-slate-400">
                          {t.shiftDuration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-slate-300">{t.scheduleNote}</p>
                <button
                  type="button"
                  onClick={() => onEnrollWithPreset('robotics', activeSchedule)}
                  className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl hover:brightness-105 transition-all whitespace-nowrap shrink-0"
                >
                  {t.scheduleCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
