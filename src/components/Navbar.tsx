import { ChevronDown, Globe, Menu, Moon, Sun, UserRound, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_META, translations } from '../data/translations';
import type { Language, UserProfile } from '../data/types';

interface NavbarProps {
  isDark: boolean;
  lang: Language;
  profile: UserProfile | null;
  onToggleTheme: () => void;
  onChangeLang: (lang: Language) => void;
  onOpenProfile: () => void;
  onOpenAdvice: () => void;
  onOpenEnroll: () => void;
}

export function Navbar({
  isDark,
  lang,
  profile,
  onToggleTheme,
  onChangeLang,
  onOpenProfile,
  onOpenAdvice,
  onOpenEnroll,
}: NavbarProps) {
  const t = translations[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  const navLinks = [
    { href: '#top', label: t.home },
    { href: '#kurslar', label: t.courses },
    { href: '#darsliklar', label: t.youtube },
    { href: '#jamoa', label: t.team },
    { href: '#maslahat', label: t.advice },
  ];

  const activeLang = LANGUAGE_META.find((item) => item.code === lang) ?? LANGUAGE_META[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-5 pt-3">
      <div
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-200 border ${
          scrolled
            ? 'bg-white/88 dark:bg-slate-950/85 backdrop-blur-xl border-slate-200/90 dark:border-slate-800/90 shadow-lg shadow-slate-900/5 dark:shadow-black/40'
            : 'bg-white/75 dark:bg-slate-950/65 backdrop-blur-lg border-slate-200/70 dark:border-slate-800/70'
        }`}
      >
        <div className="px-4 sm:px-5 h-14 flex items-center justify-between gap-3 xl:gap-6">
          {/* Brand wordmark */}
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            CAMPUS AYTI
          </a>

          {/* Navigation links */}
          <nav
            aria-label="Asosiy menyu"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-slate-600 dark:text-slate-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-indigo-400 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls: Language, Theme, Profile ("Kirish" / "Salom, [Ism]"), Advice CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                aria-label={t.languageLabel}
                className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>{activeLang.short}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xl py-1.5 z-50">
                  {LANGUAGE_META.map((item) => {
                    const isActive = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          onChangeLang(item.code);
                          setLangOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'bg-cyan-50 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span aria-hidden="true">{item.flag}</span>
                          <span>{item.label}</span>
                        </span>
                        <span className="font-mono text-[11px] opacity-70">{item.short}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? t.toLight : t.toDark}
              title={isDark ? t.toLight : t.toDark}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-cyan-300 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 transition-colors shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Profile / Kirish Button */}
            <button
              type="button"
              onClick={onOpenProfile}
              className={`hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 max-w-[160px] ${
                profile
                  ? 'border-cyan-400/60 dark:border-cyan-500/50 bg-cyan-50 dark:bg-cyan-500/12 text-cyan-800 dark:text-cyan-300 hover:border-cyan-400'
                  : 'border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 hover:border-cyan-500/60'
              }`}
            >
              <UserRound className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {profile ? `${t.greetingPrefix}, ${profile.firstName}` : t.login}
              </span>
            </button>

            {/* Glowing Maslahat CTA */}
            <button
              type="button"
              onClick={onOpenAdvice}
              className="hidden md:inline-flex items-center justify-center px-3.5 h-9 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)] hover:shadow-[0_0_26px_-2px_rgba(34,211,238,0.85)] hover:brightness-105 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
            >
              {t.adviceCta}
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors shrink-0"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 border-b border-slate-100 dark:border-slate-800/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenProfile();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 min-h-10 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100"
              >
                <UserRound className="w-4 h-4 text-cyan-500" />
                <span>
                  {profile ? `${t.greetingPrefix}, ${profile.firstName}` : t.login}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAdvice();
                  }}
                  className="min-h-11 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg hover:border-cyan-400 transition-colors whitespace-nowrap"
                >
                  {t.adviceCta}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenEnroll();
                  }}
                  className="min-h-11 px-3 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap"
                >
                  {t.enrollCta}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
