import { Award, Check, Copy, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CourseId, Language, UserProfile } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

interface CertificateSectionProps {
  lang: Language;
  profile: UserProfile | null;
}

const COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    subheading: string;
    steps: { title: string; desc: string }[];
    nameLabel: string;
    namePlaceholder: string;
    trackLabel: string;
    robotics: string;
    programming: string;
    certTitle: string;
    certSub: string;
    issuedTo: string;
    trackLine: string;
    verifyLabel: string;
    verifiedMsg: string;
    copyBtn: string;
    copiedBtn: string;
    verifyBtn: string;
    directorLabel: string;
  }
> = {
  uz: {
    kicker: '1-Oylik AI Imtihon & Sertifikat',
    heading: 'Har oy natija sinovi va rasmiy sertifikat',
    subheading:
      'O‘quvchilar bilim darajasi AI-yordamli oylik test hamda amaliy mini-loyiha himoyasi orqali baholanadi.',
    steps: [
      {
        title: '1. Oylik bilim tekshiruvi',
        desc: 'Mantiq, elektronika va kod bo‘yicha bosqichma-bosqich diagnostika.',
      },
      {
        title: '2. Amaliy mini-loyiha',
        desc: 'Sensorli qurilma yoki ishlaydigan veb-sahifani ustozlar oldida himoya qilish.',
      },
      {
        title: '3. Tasdiqlanadigan sertifikat',
        desc: 'Har bir bitiruvchi uchun unikal ID kodli raqamli va bosma sertifikat.',
      },
    ],
    nameLabel: 'Sertifikatdagi ism (sinab ko‘rish)',
    namePlaceholder: 'Ism Familiya',
    trackLabel: 'Yo‘nalishni tanlang',
    robotics: 'Robototexnika',
    programming: 'Boshlang‘ich dasturlash',
    certTitle: 'MUVAFFAQIYAT SERTIFIKATI',
    certSub: 'CAMPUS AYTI ACADEMY · OLTINKO‘L',
    issuedTo: 'Ushbu sertifikat egasi',
    trackLine: '1-oylik AI imtihon va amaliy loyihani muvaffaqiyatli yakunladi',
    verifyLabel: 'Tasdiqlash kodi',
    verifiedMsg: 'Kod namunasi tasdiqlandi · Haqiqiy reestrga tayyor format',
    copyBtn: 'Kodni nusxalash',
    copiedBtn: 'Nusxalandi',
    verifyBtn: 'Kodni tekshirish',
    directorLabel: 'Nursaid — Direktor',
  },
  ru: {
    kicker: '1-Месячный AI Экзамен и Сертификат',
    heading: 'Ежемесячная проверка знаний и сертификат',
    subheading:
      'Прогресс учеников оценивается через AI-диагностику и защиту практического мини-проекта.',
    steps: [
      {
        title: '1. Ежемесячный тест знаний',
        desc: 'Пошаговая диагностика по логике, электронике и основам кода.',
      },
      {
        title: '2. Практический мини-проект',
        desc: 'Защита собранного устройства или готовой веб-страницы перед наставниками.',
      },
      {
        title: '3. Проверяемый сертификат',
        desc: 'Цифровой и печатный сертификат с уникальным ID-кодом.',
      },
    ],
    nameLabel: 'Имя на сертификате (тест)',
    namePlaceholder: 'Имя Фамилия',
    trackLabel: 'Выберите направление',
    robotics: 'Робототехника',
    programming: 'Начальное программирование',
    certTitle: 'СЕРТИФИКАТ ДОСТИЖЕНИЙ',
    certSub: 'CAMPUS AYTI ACADEMY · АЛТЫНКУЛЬ',
    issuedTo: 'Настоящим подтверждается, что',
    trackLine: 'успешно прошёл(а) 1-месячный AI экзамен и защитил(а) проект',
    verifyLabel: 'Код проверки',
    verifiedMsg: 'Формат кода подтверждён · Готов к реестру',
    copyBtn: 'Копировать код',
    copiedBtn: 'Скопировано',
    verifyBtn: 'Проверить код',
    directorLabel: 'Нурсаид — Директор',
  },
  en: {
    kicker: '1-Month AI Exam & Certificate',
    heading: 'Monthly skill check and verified-style certificate',
    subheading:
      'Students are evaluated through an AI-assisted monthly skill check and a hands-on mini-project defense.',
    steps: [
      {
        title: '1. Monthly skill check',
        desc: 'Structured diagnostic covering logic, circuits, and core coding fundamentals.',
      },
      {
        title: '2. Practical mini-project',
        desc: 'Present a working sensor build or live webpage in front of mentors.',
      },
      {
        title: '3. Verifiable-style certificate',
        desc: 'Issued with a unique serial ID ready for digital portfolio sharing.',
      },
    ],
    nameLabel: 'Preview name on certificate',
    namePlaceholder: 'Full Name',
    trackLabel: 'Select track',
    robotics: 'Robotics',
    programming: 'Beginner Coding',
    certTitle: 'CERTIFICATE OF ACHIEVEMENT',
    certSub: 'CAMPUS AYTI ACADEMY · OLTINKO‘L',
    issuedTo: 'Awarded to',
    trackLine: 'successfully completed the 1-month AI exam and mini-project',
    verifyLabel: 'Verification code',
    verifiedMsg: 'Sample code verified · Ready for registry format',
    copyBtn: 'Copy code',
    copiedBtn: 'Copied',
    verifyBtn: 'Verify code',
    directorLabel: 'Nursaid — Director',
  },
};

export function CertificateSection({ lang, profile }: CertificateSectionProps) {
  const t = COPY[lang];
  const reveal = useReveal();
  const [track, setTrack] = useState<CourseId>('robotics');
  const [previewName, setPreviewName] = useState('Azizbek Karimov');
  const [verified, setVerified] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (profile?.firstName) {
      setPreviewName(`${profile.firstName} ${profile.lastName}`.trim());
    }
  }, [profile]);

  const certCode = track === 'robotics' ? 'CA-2026-ROB-8492' : 'CA-2026-PRG-4107';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(certCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="sertifikat"
      className="bg-white dark:bg-[#070b17] py-20 sm:py-24 border-b border-slate-200 dark:border-slate-900 transition-colors duration-200 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          {/* Left: Exam Roadmap + Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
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

            <div className="space-y-3">
              {t.steps.map((step) => (
                <div
                  key={step.title}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60"
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label
                  htmlFor="cert-name-input"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="cert-name-input"
                  type="text"
                  value={previewName}
                  onChange={(e) => setPreviewName(e.target.value.slice(0, 32))}
                  placeholder={t.namePlaceholder}
                  className="w-full min-h-10 px-3 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.trackLabel}
                </p>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setTrack('robotics');
                      setVerified(false);
                    }}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors truncate ${
                      track === 'robotics'
                        ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t.robotics}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTrack('programming');
                      setVerified(false);
                    }}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors truncate ${
                      track === 'programming'
                        ? 'bg-white dark:bg-indigo-400 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Coding
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Certificate Preview Card */}
          <div className="lg:col-span-7">
            <TiltCard maxTilt={4} className="rounded-2xl">
              <div className="relative rounded-2xl p-7 sm:p-10 bg-slate-950 text-white border border-cyan-500/40 shadow-2xl overflow-hidden clip-chamfer">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-500/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl"
                />

                <div className="relative z-10 flex items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <p className="font-mono text-xs text-cyan-400 tracking-wider">{t.certSub}</p>
                    <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                      {t.certTitle}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                </div>

                <div className="relative z-10 py-8 sm:py-10">
                  <p className="text-xs text-slate-400">{t.issuedTo}</p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white break-words">
                    {previewName.trim() || t.namePlaceholder}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                    <strong className="text-cyan-300">
                      {track === 'robotics' ? t.robotics : t.programming}
                    </strong>{' '}
                    — {t.trackLine}.
                  </p>
                </div>

                <div className="relative z-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div>
                    <p className="text-xs text-slate-400">{t.verifyLabel}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="font-mono text-sm sm:text-base font-semibold text-cyan-300 tabular-nums">
                        {certCode}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded bg-slate-800 border border-slate-700 text-slate-200 hover:border-cyan-400 transition-colors"
                      >
                        {copied ? <Check className="w-3 h-3 text-cyan-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-display text-sm font-bold text-white">{t.directorLabel}</p>
                    <p className="text-xs text-slate-400">Oltinko‘l · Andijon</p>
                  </div>
                </div>

                {/* Verify Demo Action Bar */}
                <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setVerified(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t.verifyBtn}</span>
                  </button>

                  {verified && (
                    <span className="text-xs font-medium text-emerald-300 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" />
                      {t.verifiedMsg}
                    </span>
                  )}
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
