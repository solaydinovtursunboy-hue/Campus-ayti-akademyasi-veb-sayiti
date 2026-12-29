import { Box, Cpu, DoorOpen, Monitor } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/academy';
import type { Language } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

type ZoneId = 'entrance' | 'lab' | 'classroom';

const ZONE_MEDIA: Record<ZoneId, { image: string; angle: string }> = {
  entrance: {
    image: HERO_IMAGE,
    angle: 'rotateY(-4deg) rotateX(2deg) scale(1.03)',
  },
  lab: {
    image: '/src/assets/images/course_robotics_1798549876743.jpg',
    angle: 'rotateY(5deg) rotateX(3deg) scale(1.06)',
  },
  classroom: {
    image: '/src/assets/images/course_programming_1798549877417.jpg',
    angle: 'rotateY(-3deg) rotateX(5deg) scale(1.05)',
  },
};

const COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    subheading: string;
    zones: Record<ZoneId, { btn: string; title: string; desc: string; specs: string[] }>;
  }
> = {
  uz: {
    kicker: '3D Akademiya Ko‘rinishi',
    heading: 'O‘quv hududlari bilan interaktiv tanishuv',
    subheading:
      'Kirish qismi, robototexnika laboratoriyasi va dasturlash auditoriyasini 3D-tilt ko‘rinishida ko‘zdan kechiring.',
    zones: {
      entrance: {
        btn: 'Kirish',
        title: 'Kirish va kutish hududi',
        desc: 'Ota-onalar va mehmonlar uchun qulay kutib olish maskani, dars jadvali stendi va ma’muriyat zonasi.',
        specs: ['Oltinko‘l markaziy pochta yaqinida', 'Qulay kutish va maslahat burchagi', 'Yorug‘ zamonaviy interyer'],
      },
      lab: {
        btn: 'Lab',
        title: 'Robototexnika laboratoriyasi',
        desc: 'Mikrokontrollerlar, sensorlar, servo motorlar va sinov yo‘lakchasi bilan jihozlangan amaliy ish stollari.',
        specs: ['Arduino va sensor to‘plamlari', 'Xavfsiz maket platalari', 'Yakshanba loyiha maydonchasi'],
      },
      classroom: {
        btn: 'Auditoriya',
        title: 'Dasturlash auditoriyasi',
        desc: 'Kichik guruhlar uchun moslangan sokin va yorug‘ o‘quv xonasi — har bir o‘quvchiga alohida e’tibor.',
        specs: ['Algoritm va veb-amaliyot muhiti', 'Kichik guruhlarda mashg‘ulot', 'Kattta taqdimot ekrani'],
      },
    },
  },
  ru: {
    kicker: '3D Обзор Академии',
    heading: 'Интерактивное знакомство с кампусом',
    subheading:
      'Переключайтесь между входом, лабораторией робототехники и учебной аудиторией с 3D-эффектом наклона.',
    zones: {
      entrance: {
        btn: 'Вход',
        title: 'Входная зона и ресепшн',
        desc: 'Удобная зона встречи для родителей и гостей, стенд расписания и консультаций.',
        specs: ['Возле центральной почты Алтынкуля', 'Уютная зона ожидания', 'Светлый современный интерьер'],
      },
      lab: {
        btn: 'Лаборатория',
        title: 'Лаборатория робототехники',
        desc: 'Практические столы с микроконтроллерами, датчиками, сервоприводами и тестовой трассой.',
        specs: ['Наборы Arduino и сенсоров', 'Безопасные макетные платы', 'Воскресная проектная зона'],
      },
      classroom: {
        btn: 'Аудитория',
        title: 'Аудитория программирования',
        desc: 'Тихий светлый класс для небольших групп с индивидуальным подходом к каждому ученику.',
        specs: ['Практика алгоритмов и веба', 'Мини-группы для фокуса', 'Экран для презентаций'],
      },
    },
  },
  en: {
    kicker: '3D Campus Showcase',
    heading: 'Interactive virtual tour of academy zones',
    subheading:
      'Switch camera angles between the entrance, robotics lab, and coding classroom with smooth 3D-tilt perspective.',
    zones: {
      entrance: {
        btn: 'Entrance',
        title: 'Entrance & Reception Zone',
        desc: 'Welcoming space for parents and guests with schedule board and direct consultation desk.',
        specs: ['Near Oltinko‘l central post office', 'Comfortable parent lounge', 'Bright modern interior'],
      },
      lab: {
        btn: 'Lab',
        title: 'Robotics Hardware Lab',
        desc: 'Hands-on benches equipped with microcontrollers, sensors, servos, and testing tracks.',
        specs: ['Arduino & sensor kits', 'Safe prototyping breadboards', 'Sunday project test area'],
      },
      classroom: {
        btn: 'Classroom',
        title: 'Coding Classroom',
        desc: 'Focused small-group classroom designed for algorithms, web builds, and project demos.',
        specs: ['Hands-on coding stations', 'Small-group mentorship', 'Presentation display'],
      },
    },
  },
};

interface Campus3DShowcaseProps {
  lang: Language;
}

export function Campus3DShowcase({ lang }: Campus3DShowcaseProps) {
  const t = COPY[lang];
  const reveal = useReveal();
  const [zone, setZone] = useState<ZoneId>('entrance');
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const activeZone = t.zones[zone];
  const media = ZONE_MEDIA[zone];

  const zoneButtons: { id: ZoneId; icon: typeof DoorOpen }[] = [
    { id: 'entrance', icon: DoorOpen },
    { id: 'lab', icon: Cpu },
    { id: 'classroom', icon: Monitor },
  ];

  return (
    <section
      id="campus-3d"
      className="bg-slate-50 dark:bg-[#050811] py-20 sm:py-24 border-b border-slate-200 dark:border-slate-900 transition-colors duration-200 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">{t.kicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.subheading}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-300/60 dark:border-slate-800">
            {zoneButtons.map(({ id, icon: Icon }) => {
              const active = zone === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setZone(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t.zones[id].btn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Perspective Viewport */}
          <div className="lg:col-span-8 flex" style={{ perspective: '1200px' }}>
            <TiltCard maxTilt={5} className="w-full flex rounded-2xl">
              <div className="relative w-full aspect-[16/10] lg:min-h-[380px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
                {!failed[zone] ? (
                  <img
                    src={media.image}
                    alt={activeZone.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailed((p) => ({ ...p, [zone]: true }))}
                    style={{ transform: media.angle }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-950 text-cyan-400">
                    <Box className="w-12 h-12" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"
                />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-cyan-200">
                  <span className="px-2.5 py-1 rounded bg-slate-950/75 border border-cyan-500/35 backdrop-blur-md">
                    3D · {activeZone.btn}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeZone.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 max-w-xl">{activeZone.desc}</p>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Zone Specifications Card */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                CAMPUS AYTI · {activeZone.btn}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                {activeZone.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeZone.desc}
              </p>
            </div>

            <ul className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              {activeZone.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
