import {
  Clock,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  UserRound,
  X,
  Youtube,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { translations } from '../data/translations';
import type { Language } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

export type LessonCategory = 'Barchasi' | 'Robototexnika' | 'Dasturlash';

export interface VideoLesson {
  id: string;
  title: string;
  category: Exclude<LessonCategory, 'Barchasi'>;
  duration: string;
  instructor: string;
  thumbnail: string;
  summary: string;
  chapters: { time: string; label: string }[];
  /**
   * Haqiqiy YouTube havolasini shu yerga qo'ying:
   * Masalan: 'https://www.youtube.com/watch?v=VIDEO_ID' yoki 'https://youtu.be/VIDEO_ID'
   * Bo'sh qoldirilsa, interaktiv dars ko'rinishi ochiladi.
   */
  youtubeUrl: string;
}

/**
 * VIDEO DARSLIKLAR RO'YXATI
 * Akademiyaning haqiqiy YouTube dars havolalarini faqat shu massivdagi
 * `youtubeUrl` maydoniga qo'ysangiz kifoya — player avtomatik ishlaydi.
 */
export const videos: VideoLesson[] = [
  {
    id: 'lesson-led',
    title: 'Arduino va LED chiroqlar bilan ilk sxema yig‘ish',
    category: 'Robototexnika',
    duration: '12:40',
    instructor: 'Javlonbek',
    thumbnail: '/src/assets/images/yt_arduino_led_1798550675159.jpg',
    summary:
      'Maket platasi (breadboard), rezistor va LED ulanish qoidalarini noldan o‘rganib, birinchi miltillovchi elektron zanjirni ishga tushiramiz.',
    chapters: [
      { time: '00:00', label: 'Kerakli qismlar va xavfsizlik' },
      { time: '03:20', label: 'Breadboard va LED ulash tartibi' },
      { time: '07:45', label: 'Birinchi boshqaruv kodini yuklash' },
    ],
    youtubeUrl: '',
  },
  {
    id: 'lesson-logic',
    title: 'Algoritmlar va blok-sxemalar: dasturlash mantig‘i',
    category: 'Dasturlash',
    duration: '15:15',
    instructor: 'Ruxshona',
    thumbnail: '/src/assets/images/yt_algorithms_logic_1798550675894.jpg',
    summary:
      'Har qanday murakkab vazifani oddiy qadamlarga bo‘lish, shart va takrorlanish (sikl) tushunchalarini real misollarda tushuntiramiz.',
    chapters: [
      { time: '00:00', label: 'Algoritm nima?' },
      { time: '05:10', label: 'Blok-sxema belgilarini o‘qish' },
      { time: '10:30', label: 'Kichik mantiqiy masala yechimi' },
    ],
    youtubeUrl: '',
  },
  {
    id: 'lesson-ultrasonic',
    title: 'Ultrasonik sensor yordamida to‘siqni sezuvchi robot',
    category: 'Robototexnika',
    duration: '18:05',
    instructor: 'Javlonbek',
    thumbnail: '/src/assets/images/yt_ultrasonic_robot_1798550675417.jpg',
    summary:
      'Masofa datchigi qanday ishlashini amalda ko‘rsatamiz va kichik robot mashinani to‘siqqa yaqinlashganda buriladigan qilamiz.',
    chapters: [
      { time: '00:00', label: 'Ultrasonik sensor ishlash prinsipi' },
      { time: '06:25', label: 'Datchikni robot shassisiga ulash' },
      { time: '12:50', label: 'Test maydonchasida sinov' },
    ],
    youtubeUrl: '',
  },
  {
    id: 'lesson-web',
    title: 'Birinchi zamonaviy veb-sahifani yaratish (HTML & CSS)',
    category: 'Dasturlash',
    duration: '21:30',
    instructor: 'Ruxshona',
    thumbnail: '/src/assets/images/yt_web_layout_1798550675491.jpg',
    summary:
      'Noldan chiroyli sahifa tuzilishini, ranglar muvozanatini va telefon ekranlariga moslashuvchan kartochkalar yasashni ko‘rib chiqamiz.',
    chapters: [
      { time: '00:00', label: 'Loyiha fayllarini tayyorlash' },
      { time: '08:00', label: 'Sarlavha va kartochka bloklari' },
      { time: '15:10', label: 'Rang, shrift va mobil moslashuv' },
    ],
    youtubeUrl: '',
  },
];

const CATEGORIES: LessonCategory[] = ['Barchasi', 'Robototexnika', 'Dasturlash'];

function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match?.[1]) return match[1];
  }
  return null;
}

function VideoModal({
  lesson,
  lang,
  onClose,
}: {
  lesson: VideoLesson | null;
  lang: Language;
  onClose: () => void;
}) {
  const t = translations[lang].youtube;
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(14);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    if (!lesson) return;
    setPlaying(true);
    setProgress(12);
    setActiveChapter(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lesson, onClose]);

  useEffect(() => {
    if (!lesson || !playing) return;
    const ytId = extractYouTubeId(lesson.youtubeUrl);
    if (ytId) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return prev + 0.6;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [lesson, playing]);

  if (!lesson) return null;

  const youtubeId = extractYouTubeId(lesson.youtubeUrl);
  const localizedLesson = t.lessons[lesson.id];
  const displayTitle = localizedLesson?.title ?? lesson.title;
  const displaySummary = localizedLesson?.summary ?? lesson.summary;
  const displayChapters = localizedLesson?.chapters ?? lesson.chapters;
  const displayCategory =
    lesson.category === 'Robototexnika' ? t.tabs.robotics : t.tabs.programming;
  const externalLink =
    lesson.youtubeUrl.trim() ||
    `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `CAMPUS AYTI ${displayTitle}`
    )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl my-auto rounded-2xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden animate-modal-in">
        {/* Top bar */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-cyan-400">
              {displayCategory} <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
              {t.instructorPrefix}: {lesson.instructor}
            </p>
            <h3
              id="video-modal-title"
              className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white truncate"
            >
              {displayTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video bg-black overflow-hidden">
          {youtubeId ? (
            <iframe
              title={lesson.title}
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full flex flex-col justify-between">
              <img
                src={lesson.thumbnail}
                alt={lesson.title}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                  playing ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-slate-950/40"
              />

              {/* Center Play/Pause Preview Control */}
              <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (progress >= 100) setProgress(0);
                    setPlaying((p) => !p);
                  }}
                  aria-label={playing ? 'To‘xtatish' : 'Davom ettirish'}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-400/95 text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.6)] hover:bg-cyan-300 transition-transform active:scale-95"
                >
                  {progress >= 100 ? (
                    <RotateCcw className="w-7 h-7" />
                  ) : playing ? (
                    <Pause className="w-7 h-7 fill-current" />
                  ) : (
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  )}
                </button>
                <p className="mt-4 text-xs sm:text-sm font-medium text-slate-200 max-w-md">
                  {t.offlineNote}
                </p>
              </div>

              {/* Bottom Scrubber Bar */}
              <div className="relative z-10 px-5 pb-4 pt-2 space-y-2">
                <div
                  className="w-full h-1.5 bg-slate-700/80 rounded-full overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                    setProgress(pct);
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 font-mono tabular-nums">
                  <span>{displayChapters[activeChapter]?.time ?? '00:00'}</span>
                  <span>{lesson.duration}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Details & Chapters */}
        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7">
            <p className="text-sm text-slate-300 leading-relaxed">{displaySummary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-10 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span>{t.openYoutube}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono tabular-nums">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                {lesson.duration}
              </span>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs font-semibold text-slate-400 mb-2">{t.chaptersLabel}</p>
            <div className="space-y-1.5">
              {displayChapters.map((chapter, idx) => (
                <button
                  key={chapter.time}
                  type="button"
                  onClick={() => {
                    setActiveChapter(idx);
                    setProgress(idx === 0 ? 12 : idx === 1 ? 46 : 78);
                    setPlaying(true);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-xs sm:text-sm transition-colors ${
                    activeChapter === idx
                      ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/30'
                      : 'bg-slate-900/70 text-slate-300 border border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <span className="font-mono text-cyan-400 tabular-nums shrink-0">
                    {chapter.time}
                  </span>
                  <span className="truncate">{chapter.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function YouTubeSection({ lang }: { lang: Language }) {
  const t = translations[lang].youtube;
  const reveal = useReveal();
  const [activeCategory, setActiveCategory] = useState<LessonCategory>('Barchasi');
  const [activeLesson, setActiveLesson] = useState<VideoLesson | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const filteredLessons =
    activeCategory === 'Barchasi'
      ? videos
      : videos.filter((lesson) => lesson.category === activeCategory);

  const getTabLabel = (cat: LessonCategory) =>
    cat === 'Barchasi' ? t.tabs.all : cat === 'Robototexnika' ? t.tabs.robotics : t.tabs.programming;

  return (
    <section
      id="darsliklar"
      className="relative bg-slate-50 dark:bg-[#050811] py-20 sm:py-24 transition-colors duration-200 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-indigo-500/8 dark:bg-indigo-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading + Filter Tabs */}
        <div
          ref={reveal.ref}
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {t.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.subheading}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.heading}
            className="inline-flex w-fit items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900/90 border border-slate-300/60 dark:border-slate-800"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    selected
                      ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {getTabLabel(category)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {filteredLessons.map((lesson) => {
            const loc = t.lessons[lesson.id];
            const cardTitle = loc?.title ?? lesson.title;
            const cardSummary = loc?.summary ?? lesson.summary;
            const cardCategory =
              lesson.category === 'Robototexnika' ? t.tabs.robotics : t.tabs.programming;

            return (
              <TiltCard key={lesson.id} maxTilt={4} className="rounded-2xl flex">
                <button
                  type="button"
                  onClick={() => setActiveLesson(lesson)}
                  className="group flex flex-col w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/65 backdrop-blur-xl overflow-hidden transition-colors hover:border-cyan-500/60 dark:hover:border-cyan-400/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {/* Thumbnail with Play Overlay */}
                  <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                    {!failedThumbs[lesson.id] ? (
                      <img
                        src={lesson.thumbnail}
                        alt={cardTitle}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [lesson.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-indigo-950 text-cyan-400">
                        <Youtube className="w-12 h-12" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                    />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-slate-950/75 border border-cyan-400/60 text-cyan-300 backdrop-blur-md shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>

                    {/* Bottom Duration & Meta */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-white">
                      <span className="text-cyan-300">{cardCategory}</span>
                      <span className="font-mono px-2 py-0.5 rounded bg-slate-950/85 border border-slate-700/80 text-slate-100 tabular-nums">
                        {lesson.duration}
                      </span>
                    </div>
                  </div>

                  {/* Card Copy */}
                  <div className="flex-1 flex flex-col p-5 sm:p-6">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                      {cardTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                      {cardSummary}
                    </p>
                    <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <UserRound className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                        {t.instructorPrefix}: {lesson.instructor}
                      </span>
                      <span className="text-cyan-700 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                        {t.watchLabel}
                      </span>
                    </div>
                  </div>
                </button>
              </TiltCard>
            );
          })}
        </div>
      </div>

      {/* Sleek Video Modal Player */}
      <VideoModal lesson={activeLesson} lang={lang} onClose={() => setActiveLesson(null)} />
    </section>
  );
}
