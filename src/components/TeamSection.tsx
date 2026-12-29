import { ShieldCheck } from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/academy';
import { translations } from '../data/translations';
import type { Language } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

function MonogramAvatar({ member, large = false }: { member: TeamMember; large?: boolean }) {
  const paletteClass =
    member.accentVariant === 'cyan'
      ? 'bg-gradient-to-br from-cyan-400/25 via-slate-900 to-indigo-500/30 text-cyan-700 dark:text-cyan-300 border-cyan-500/60'
      : member.accentVariant === 'slate'
        ? 'bg-slate-900 text-white dark:bg-slate-800 border-slate-700'
        : 'bg-gradient-to-br from-indigo-900 to-cyan-950 text-cyan-200 border-indigo-700/70';

  return (
    <div
      aria-hidden="true"
      className={`relative rounded-2xl border flex items-center justify-center overflow-hidden shrink-0 ${
        large ? 'w-20 h-20' : 'w-16 h-16'
      } ${paletteClass}`}
    >
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 w-full h-full opacity-25"
        fill="none"
      >
        <path
          d="M0 16 H20 L28 24 H64 M0 48 H36 L44 40 H64"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle cx="20" cy="16" r="2" fill="currentColor" />
        <circle cx="44" cy="40" r="2" fill="currentColor" />
      </svg>
      <span
        className={`relative font-display font-extrabold tracking-tight ${
          large ? 'text-3xl' : 'text-2xl'
        }`}
      >
        {member.initials}
      </span>
    </div>
  );
}

export function TeamSection({ lang }: { lang: Language }) {
  const t = translations[lang].team;
  const reveal = useReveal();
  const director = TEAM_MEMBERS.find((m) => m.id === 'nursaid') ?? TEAM_MEMBERS[0];
  const teachers = TEAM_MEMBERS.filter((m) => m.id !== 'nursaid');
  const getMemberCopy = (member: TeamMember) => {
    const map = t.members as Record<string, { role: string; focus: string; bio: string }>;
    return (
      map[member.id] ?? {
        role: member.role,
        focus: member.focus,
        bio: member.bio,
      }
    );
  };
  const directorCopy = getMemberCopy(director);

  return (
    <section
      id="jamoa"
      className="bg-slate-50 dark:bg-[#050811] border-y border-slate-200 dark:border-slate-900 py-20 sm:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">
              {t.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-sm">
            {t.subheading}
          </p>
        </div>

        {/* Asymmetric Bento Team Grid: Highlighted Director Card + 2 Staff Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Highlighted Leadership Card: Nursaid */}
          <TiltCard maxTilt={3.5} className="md:col-span-12 rounded-2xl">
            <article className="relative overflow-hidden rounded-2xl p-7 sm:p-8 border border-cyan-400/60 dark:border-cyan-500/45 bg-gradient-to-br from-white via-cyan-50/45 to-indigo-50/40 dark:from-slate-900/95 dark:via-[#0a1326] dark:to-indigo-950/35 backdrop-blur-xl shadow-lg shadow-cyan-500/5 dark:shadow-cyan-950/25">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 flex items-center gap-5">
                  <MonogramAvatar member={director} large />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        {director.name}
                      </h3>
                      <ShieldCheck
                        className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0"
                        aria-label={t.leadershipAria}
                      />
                    </div>
                    <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                      {directorCopy.role}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {directorCopy.focus}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 md:border-l md:border-slate-200/80 dark:md:border-slate-800 md:pl-8">
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {directorCopy.bio}
                  </p>
                </div>
              </div>
            </article>
          </TiltCard>

          {/* Team Members: Ruxshona & Javlonbek */}
          {teachers.map((member) => {
            const memberCopy = getMemberCopy(member);
            return (
              <TiltCard
                key={member.id}
                maxTilt={5}
                className="md:col-span-6 rounded-2xl flex"
              >
                <article className="flex flex-col w-full rounded-2xl p-7 border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/65 backdrop-blur-xl hover:border-indigo-400/60 dark:hover:border-cyan-400/45 transition-colors">
                  <div className="flex items-center gap-4">
                    <MonogramAvatar member={member} />
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-slate-600 dark:text-cyan-300">
                        {memberCopy.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {memberCopy.bio}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.focusLabel}{' '}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-slate-700">·</span>{' '}
                    <span className="text-slate-900 dark:text-slate-200">{memberCopy.focus}</span>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
