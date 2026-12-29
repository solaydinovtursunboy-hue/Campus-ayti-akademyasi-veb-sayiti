import { Check, Copy, Phone, Settings } from 'lucide-react';
import { useState } from 'react';
import { TEAM_MEMBERS } from '../data/academy';
import { copyTextSafely, toTelHref, type ContactPhone } from '../data/contacts';
import type { Language } from '../data/types';

interface FooterProps {
  lang: Language;
  contacts: ContactPhone[];
  onOpenAdvice: () => void;
  onOpenEnroll: () => void;
  onEditContacts: () => void;
}

const FOOTER_COPY: Record<
  Language,
  {
    tagline: string;
    enroll: string;
    advice: string;
    sectionsTitle: string;
    links: { home: string; courses: string; youtube: string; team: string; advice: string };
    teamTitle: string;
    contactsTitle: string;
    editAria: string;
    editShort: string;
    copyAria: string;
    copied: string;
    rights: string;
    locationShort: string;
  }
> = {
  uz: {
    tagline:
      'Andijon viloyati, Oltinko‘l tumani. Markaziy pochta yaqinida. Robototexnika va boshlang‘ich dasturlash akademiyasi.',
    enroll: 'Kursga yozilish',
    advice: 'Maslahat berish',
    sectionsTitle: 'Bo‘limlar',
    links: {
      home: 'Bosh sahifa',
      courses: 'Kurslar',
      youtube: 'YouTube Darsliklar',
      team: 'Jamoa',
      advice: 'Maslahat',
    },
    teamTitle: 'Jamoa',
    contactsTitle: 'Aloqa',
    editAria: 'Aloqa raqamlarini tahrirlash',
    editShort: 'Raqamlarni tahrirlash',
    copyAria: 'Raqamdan nusxa olish',
    copied: 'Nusxalandi',
    rights: 'Barcha huquqlar himoyalangan.',
    locationShort: 'Andijon viloyati · Oltinko‘l tumani',
  },
  ru: {
    tagline:
      'Андижанская область, Алтынкульский район. Рядом с центральной почтой. Академия робототехники и программирования.',
    enroll: 'Записаться',
    advice: 'Дать совет',
    sectionsTitle: 'Разделы',
    links: {
      home: 'Главная',
      courses: 'Курсы',
      youtube: 'YouTube уроки',
      team: 'Команда',
      advice: 'Советы',
    },
    teamTitle: 'Команда',
    contactsTitle: 'Контакты',
    editAria: 'Редактировать номера телефонов',
    editShort: 'Изменить номера',
    copyAria: 'Скопировать номер',
    copied: 'Скопировано',
    rights: 'Все права защищены.',
    locationShort: 'Андижанская область · Алтынкульский район',
  },
  en: {
    tagline:
      'Andijon region, Oltinko‘l district. Near the central post office. Robotics and beginner programming academy.',
    enroll: 'Enroll now',
    advice: 'Share advice',
    sectionsTitle: 'Sections',
    links: {
      home: 'Home',
      courses: 'Courses',
      youtube: 'YouTube lessons',
      team: 'Team',
      advice: 'Advice',
    },
    teamTitle: 'Team',
    contactsTitle: 'Contacts',
    editAria: 'Edit phone numbers',
    editShort: 'Edit numbers',
    copyAria: 'Copy number',
    copied: 'Copied',
    rights: 'All rights reserved.',
    locationShort: 'Andijon region · Oltinko‘l district',
  },
};

export function Footer({
  lang,
  contacts,
  onOpenAdvice,
  onOpenEnroll,
  onEditContacts,
}: FooterProps) {
  const t = FOOTER_COPY[lang];
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (item: ContactPhone) => {
    const ok = await copyTextSafely(item.phone);
    if (ok) {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
    }
  };

  return (
    <footer className="bg-slate-900 dark:bg-[#040711] text-slate-300 border-t border-slate-800 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              CAMPUS AYTI
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
              {t.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
              <button
                type="button"
                onClick={onOpenEnroll}
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {t.enroll}
              </button>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <button
                type="button"
                onClick={onOpenAdvice}
                className="text-slate-200 hover:text-white transition-colors"
              >
                {t.advice}
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.sectionsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  {t.links.home}
                </a>
              </li>
              <li>
                <a href="#kurslar" className="hover:text-white transition-colors">
                  {t.links.courses}
                </a>
              </li>
              <li>
                <a href="#darsliklar" className="hover:text-white transition-colors">
                  {t.links.youtube}
                </a>
              </li>
              <li>
                <a href="#jamoa" className="hover:text-white transition-colors">
                  {t.links.team}
                </a>
              </li>
              <li>
                <a href="#maslahat" className="hover:text-white transition-colors">
                  {t.links.advice}
                </a>
              </li>
            </ul>
          </div>

          {/* Live Contacts */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-white">
                {t.contactsTitle}
              </h3>
              <button
                type="button"
                onClick={onEditContacts}
                aria-label={t.editAria}
                title={t.editAria}
                className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/50 transition-colors"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>

            <ul className="mt-4 space-y-2.5 text-sm">
              {contacts.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-cyan-400 truncate">
                        {item.label}
                      </p>
                      <a
                        href={toTelHref(item.phone)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-slate-100 hover:text-cyan-300 transition-colors tabular-nums"
                      >
                        <Phone className="w-3 h-3 text-slate-500 shrink-0" />
                        <span>{item.phone}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      aria-label={t.copyAria}
                      title={isCopied ? t.copied : t.copyAria}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-slate-600 transition-colors shrink-0"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Team Summary */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.teamTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TEAM_MEMBERS.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center justify-between gap-4 border-b border-slate-800 pb-2"
                >
                  <span className="font-medium text-slate-200">{member.name}</span>
                  <span className="text-slate-400">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CAMPUS AYTI. {t.rights}</p>
          <div className="flex flex-wrap items-center gap-4">
            <p>{t.locationShort}</p>
            <button
              type="button"
              onClick={onEditContacts}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{t.editShort}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
