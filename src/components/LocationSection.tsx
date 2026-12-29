import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  PencilLine,
  Phone,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { MONTHLY_TUITION_UZS, formatUZS } from '../data/academy';
import {
  CONTACT_META,
  DEFAULT_CONTACTS,
  copyTextSafely,
  toTelHref,
  type ContactPhone,
} from '../data/contacts';
import type { Language } from '../data/types';
import { useReveal } from '../hooks/useReveal';

export { DEFAULT_CONTACTS };

interface LocationSectionProps {
  lang: Language;
  contacts: ContactPhone[];
  onOpenEnroll: () => void;
  onEditContacts: () => void;
}

type LandmarkId = 'campus' | 'post' | 'center';
type MapView = 'google' | 'schematic';

const LOCATION_COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    subheading: string;
    addressLabel: string;
    districtRegion: string;
    landmarkText: string;
    hoursLabel: string;
    hoursMain: string;
    hoursSunday: string;
    phonesLabel: string;
    phonesHint: string;
    editPhones: string;
    copy: string;
    copied: string;
    call: string;
    telegramLabel: string;
    tuitionLabel: string;
    tuitionNote: string;
    enrollCta: string;
    tabGoogle: string;
    tabSchematic: string;
    openMap: string;
    mapTitle: string;
    schematicHeader: string;
    schematicHint: string;
    landmarks: Record<LandmarkId, { title: string; detail: string; short: string }>;
  }
> = {
  uz: {
    kicker: 'Manzil va aloqa',
    heading: 'Oltinko‘l tumani, markaziy pochta yaqinida',
    subheading:
      'Dars xonalarimizga tashrif buyurib, ustozlar bilan tanishishingiz va o‘zingizga mos guruhga yozilishingiz mumkin.',
    addressLabel: 'Joylashuv',
    districtRegion: 'Oltinko‘l tumani, Andijon viloyati',
    landmarkText: 'Markaziy pochta yaqinida',
    hoursLabel: 'Ish vaqti',
    hoursMain: 'Dushanba – Shanba: 09:00 – 19:00',
    hoursSunday: 'Yakshanba: Bonus amaliyot va laboratoriya kuni',
    phonesLabel: 'Aloqa raqamlari',
    phonesHint: 'Raqamlarni shu yerdan tahrirlashingiz mumkin (brauzerda saqlanadi).',
    editPhones: 'Aloqa raqamlarini tahrirlash',
    copy: 'Nusxa',
    copied: 'Nusxalandi',
    call: 'Qo‘ng‘iroq',
    telegramLabel: 'Telegram orqali yozish',
    tuitionLabel: 'Oylik o‘qish to‘lovi',
    tuitionNote: 'Haftada 3 kun asosiy darslar + Yakshanba qo‘shimcha amaliyot.',
    enrollCta: 'Kursga yozilish va hisoblash',
    tabGoogle: 'Google Xarita',
    tabSchematic: 'Mo‘ljal sxemasi',
    openMap: 'Xaritada ochish',
    mapTitle: 'CAMPUS AYTI — Oltinko‘l tumani, Andijon viloyati xaritasi',
    schematicHeader: 'Mo‘ljal sxemasi — Oltinko‘l',
    schematicHint: 'Nuqtalarni bosib ma’lumot oling',
    landmarks: {
      campus: {
        short: 'Akademiya',
        title: 'CAMPUS AYTI akademiyasi',
        detail: 'Oltinko‘l tumani markaziy pochtasi yaqinida, asosiy yo‘ldan piyoda qisqa masofada.',
      },
      post: {
        short: 'Pochta',
        title: 'Markaziy pochta binosi',
        detail: 'Asosiy mo‘ljal. Pochtadan ko‘chaga chiqqanda akademiyaga yo‘l qulay ko‘rinadi.',
      },
      center: {
        short: 'Ko‘cha',
        title: 'Oltinko‘l markaziy ko‘chasi',
        detail: 'Jamoat transporti va avtomobillar uchun qulay yetib kelish va to‘xtash imkoniyati.',
      },
    },
  },
  ru: {
    kicker: 'Адрес и контакты',
    heading: 'Алтынкульский район, рядом с центральной почтой',
    subheading:
      'Приходите познакомиться с учебными классами, пообщаться с преподавателями и выбрать удобную группу.',
    addressLabel: 'Адрес',
    districtRegion: 'Алтынкульский район, Андижанская область',
    landmarkText: 'Рядом с центральной почтой',
    hoursLabel: 'График работы',
    hoursMain: 'Понедельник – Суббота: 09:00 – 19:00',
    hoursSunday: 'Воскресенье: Бонусная практика и лаборатория',
    phonesLabel: 'Телефоны для связи',
    phonesHint: 'Номера можно изменить прямо здесь (сохраняются в браузере).',
    editPhones: 'Редактировать номера',
    copy: 'Копия',
    copied: 'Скопировано',
    call: 'Позвонить',
    telegramLabel: 'Написать в Telegram',
    tuitionLabel: 'Ежемесячная оплата',
    tuitionNote: '3 дня в неделю основных занятий + бонусная практика в воскресенье.',
    enrollCta: 'Записаться и рассчитать',
    tabGoogle: 'Google Карта',
    tabSchematic: 'Схема ориентира',
    openMap: 'Открыть карту',
    mapTitle: 'CAMPUS AYTI — карта Алтынкульского района, Андижан',
    schematicHeader: 'Схема ориентира — Алтынкуль',
    schematicHint: 'Нажимайте на точки для деталей',
    landmarks: {
      campus: {
        short: 'Академия',
        title: 'Академия CAMPUS AYTI',
        detail: 'Рядом с центральной почтой Алтынкуля, в пешей доступности от главной улицы.',
      },
      post: {
        short: 'Почта',
        title: 'Здание центральной почты',
        detail: 'Главный ориентир. От почты до входа в академию всего пара минут.',
      },
      center: {
        short: 'Улица',
        title: 'Центральная улица Алтынкуля',
        detail: 'Удобный подъезд на общественном транспорте и автомобиле.',
      },
    },
  },
  en: {
    kicker: 'Location & contact',
    heading: 'Oltinko‘l district, near the central post office',
    subheading:
      'Visit our classrooms, meet the instructors, and pick the group schedule that fits best.',
    addressLabel: 'Location',
    districtRegion: 'Oltinko‘l district, Andijon region',
    landmarkText: 'Near the central post office',
    hoursLabel: 'Opening hours',
    hoursMain: 'Monday – Saturday: 09:00 – 19:00',
    hoursSunday: 'Sunday: Bonus practice & lab session',
    phonesLabel: 'Contact numbers',
    phonesHint: 'Edit numbers directly from the site (saved in your browser).',
    editPhones: 'Edit phone numbers',
    copy: 'Copy',
    copied: 'Copied',
    call: 'Call',
    telegramLabel: 'Message on Telegram',
    tuitionLabel: 'Monthly tuition',
    tuitionNote: '3 main class days per week + Sunday bonus practice session.',
    enrollCta: 'Enroll & calculate tuition',
    tabGoogle: 'Google Maps',
    tabSchematic: 'Landmark map',
    openMap: 'Open in Maps',
    mapTitle: 'CAMPUS AYTI — Oltinko‘l district, Andijon region map',
    schematicHeader: 'Landmark diagram — Oltinko‘l',
    schematicHint: 'Tap points for details',
    landmarks: {
      campus: {
        short: 'Academy',
        title: 'CAMPUS AYTI Academy',
        detail: 'Located near the central post office in Oltinko‘l, a short walk from the main road.',
      },
      post: {
        short: 'Post office',
        title: 'Central Post Office',
        detail: 'Primary landmark. Exit toward the main street to reach the academy easily.',
      },
      center: {
        short: 'Main road',
        title: 'Oltinko‘l Main Street',
        detail: 'Convenient access by public transit or car with nearby parking.',
      },
    },
  },
};

export function LocationSection({
  lang,
  contacts,
  onOpenEnroll,
  onEditContacts,
}: LocationSectionProps) {
  const t = LOCATION_COPY[lang];
  const reveal = useReveal();
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkId>('campus');
  const [mapView, setMapView] = useState<MapView>('google');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPhone = async (item: ContactPhone) => {
    const ok = await copyTextSafely(item.phone);
    if (ok) {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2200);
    }
  };

  return (
    <section
      id="manzil"
      className="bg-slate-50 dark:bg-[#050811] py-20 sm:py-24 cyber-grid transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          {/* Left: Address, Contact Numbers & Enrollment Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <div>
              <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">
                {t.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                {t.heading}
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.subheading}
              </p>

              <dl className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t.addressLabel}
                    </dt>
                    <dd className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white mt-0.5">
                      {t.districtRegion}
                    </dd>
                    <dd className="text-sm text-slate-600 dark:text-slate-400">
                      {t.landmarkText}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t.hoursLabel}
                    </dt>
                    <dd className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {t.hoursMain}
                    </dd>
                    <dd className="text-sm text-slate-600 dark:text-slate-400">
                      {t.hoursSunday}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {t.phonesLabel}
                      </dt>
                      <button
                        type="button"
                        onClick={onEditContacts}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-md border border-cyan-500/40 bg-cyan-50/70 dark:bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 hover:border-cyan-500 hover:bg-cyan-100/70 dark:hover:bg-cyan-500/20 transition-colors whitespace-nowrap"
                      >
                        <PencilLine className="w-3 h-3" />
                        <span>{t.editPhones}</span>
                      </button>
                    </div>
                    <dd className="mt-2.5 space-y-2">
                      {contacts.map((item) => {
                        const isCopied = copiedId === item.id;
                        const telHref = toTelHref(item.phone);
                        return (
                          <div
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/75 px-3 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-400 truncate">
                                {item.label}
                              </p>
                              <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                                {item.phone}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleCopyPhone(item)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 transition-colors whitespace-nowrap"
                              >
                                {isCopied ? (
                                  <Check className="w-3 h-3 text-cyan-500" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                                <span>{isCopied ? t.copied : t.copy}</span>
                              </button>
                              <a
                                href={telHref}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors whitespace-nowrap"
                              >
                                <Phone className="w-3 h-3" />
                                <span>{t.call}</span>
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </dd>
                    <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {t.phonesHint}
                    </p>
                  </div>
                </div>
              </dl>

              <a
                href={CONTACT_META.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300 hover:text-cyan-900 dark:hover:text-cyan-200 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>
                  {t.telegramLabel}: {CONTACT_META.telegramHandle}
                </span>
              </a>
            </div>

            <div className="rounded-2xl bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {t.tuitionLabel}
                </span>
                <span className="font-mono text-xl font-bold text-slate-900 dark:text-cyan-400 tabular-nums">
                  {formatUZS(MONTHLY_TUITION_UZS)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {t.tuitionNote}
              </p>
              <button
                type="button"
                onClick={onOpenEnroll}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)] hover:brightness-105 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
              >
                <span>{t.enrollCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Google Maps Embed + Landmark Schematic Toggle */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden shadow-xl shadow-slate-900/10 dark:shadow-black/40">
            <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Navigation className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  {mapView === 'google' ? 'Oltinko‘l, Andijon' : t.schematicHeader}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setMapView('google')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      mapView === 'google'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {t.tabGoogle}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapView('schematic')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      mapView === 'schematic'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {t.tabSchematic}
                  </button>
                </div>

                <a
                  href={CONTACT_META.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 rounded-lg hover:border-cyan-400/60 transition-colors whitespace-nowrap"
                >
                  <span>{t.openMap}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              </div>
            </div>

            {mapView === 'google' ? (
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] bg-slate-900">
                <iframe
                  title={t.mapTitle}
                  src={CONTACT_META.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                />
              </div>
            ) : (
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] bg-[#040711] p-4 sm:p-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-full max-h-[360px]"
                  role="img"
                  aria-label={t.mapTitle}
                >
                  <rect x="0" y="0" width="600" height="320" fill="#040711" />
                  <g fill="#0c1425" stroke="#1e293b" strokeWidth="1">
                    <rect x="28" y="28" width="160" height="90" rx="10" />
                    <rect x="236" y="28" width="150" height="90" rx="10" />
                    <rect x="424" y="28" width="148" height="90" rx="10" />
                    <rect x="28" y="196" width="160" height="96" rx="10" />
                    <rect x="236" y="196" width="336" height="96" rx="10" />
                  </g>

                  <path
                    d="M0 156 H600 M212 0 V320 M405 0 V156"
                    stroke="#334155"
                    strokeWidth="22"
                  />
                  <path
                    d="M0 156 H600 M212 0 V320 M405 0 V156"
                    stroke="#64748b"
                    strokeWidth="1.5"
                    strokeDasharray="10 10"
                  />

                  <path
                    d="M148 118 V156 H320 V222"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />

                  <g
                    onClick={() => setSelectedLandmark('post')}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedLandmark('post');
                    }}
                  >
                    <circle
                      cx="148"
                      cy="88"
                      r="20"
                      fill={selectedLandmark === 'post' ? '#0e7490' : '#1e293b'}
                      stroke={selectedLandmark === 'post' ? '#22d3ee' : '#64748b'}
                      strokeWidth="2"
                    />
                    <rect x="139" y="81" width="18" height="14" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
                    <path d="M139 82 L148 89 L157 82" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
                    <text
                      x="148"
                      y="58"
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="12"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="600"
                    >
                      Markaziy pochta
                    </text>
                  </g>

                  <g
                    onClick={() => setSelectedLandmark('center')}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedLandmark('center');
                    }}
                  >
                    <rect
                      x="430"
                      y="141"
                      width="126"
                      height="30"
                      rx="6"
                      fill={selectedLandmark === 'center' ? '#0e7490' : '#0f172a'}
                      stroke={selectedLandmark === 'center' ? '#22d3ee' : '#475569'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="493"
                      y="160"
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="11.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="600"
                    >
                      Asosiy ko‘cha
                    </text>
                  </g>

                  <g
                    onClick={() => setSelectedLandmark('campus')}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedLandmark('campus');
                    }}
                  >
                    <rect
                      x="252"
                      y="222"
                      width="136"
                      height="48"
                      rx="10"
                      fill={selectedLandmark === 'campus' ? '#22d3ee' : '#0891b2'}
                      stroke="#ecfeff"
                      strokeWidth={selectedLandmark === 'campus' ? '2.5' : '1.5'}
                    />
                    <text
                      x="320"
                      y="245"
                      textAnchor="middle"
                      fill="#020617"
                      fontSize="13.5"
                      fontFamily="Outfit, sans-serif"
                      fontWeight="700"
                    >
                      CAMPUS AYTI
                    </text>
                    <text
                      x="320"
                      y="260"
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="600"
                    >
                      Akademiya binosi
                    </text>
                  </g>
                </svg>
              </div>
            )}

            <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-display text-sm font-semibold text-cyan-300">
                  {mapView === 'google'
                    ? `${t.districtRegion} · ${t.landmarkText}`
                    : t.landmarks[selectedLandmark].title}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {mapView === 'google'
                    ? t.schematicHint
                    : t.landmarks[selectedLandmark].detail}
                </p>
              </div>

              {mapView === 'schematic' ? (
                <div className="flex items-center gap-1.5 shrink-0">
                  {(['campus', 'post', 'center'] as LandmarkId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedLandmark(id)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        selectedLandmark === id
                          ? 'bg-cyan-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {t.landmarks[id].short}
                    </button>
                  ))}
                </div>
              ) : (
                <a
                  href={CONTACT_META.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300"
                >
                  <span>{t.openMap}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
