import { Activity, Code2, Cpu, Minus, Plus, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { translations } from '../data/translations';
import type { Language, UserProfile } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

type RoboticsMode = 'radar' | 'servo' | 'led';
type CodingPreset = 'greeting' | 'counter';

interface MiniLabSectionProps {
  lang: Language;
  profile: UserProfile | null;
}

export function MiniLabSection({ lang, profile }: MiniLabSectionProps) {
  const t = translations[lang].miniLab;
  const reveal = useReveal();

  const [robotMode, setRobotMode] = useState<RoboticsMode>('radar');
  const [obstacleDistance, setObstacleDistance] = useState(32);
  const [servoAngle, setServoAngle] = useState(90);

  const [codingPreset, setCodingPreset] = useState<CodingPreset>('greeting');
  const [learnerName, setLearnerName] = useState('Azizbek');
  const [cardTheme, setCardTheme] = useState<'cyan' | 'indigo'>('cyan');
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (profile?.firstName) {
      setLearnerName(profile.firstName);
    }
  }, [profile]);

  useEffect(() => {
    if (robotMode !== 'servo') return;
    let tick = 0;
    const timer = window.setInterval(() => {
      tick += 0.14;
      setServoAngle(Math.round(90 + Math.sin(tick) * 68));
    }, 100);
    return () => window.clearInterval(timer);
  }, [robotMode]);

  const robotStatusLabel =
    robotMode === 'radar'
      ? obstacleDistance < 25
        ? t.radarAlert
        : t.radarScanning
      : robotMode === 'servo'
        ? `${t.servoAnglePrefix}: ${servoAngle}°`
        : t.ledStatus;

  return (
    <section
      id="laboratoriya"
      className="relative bg-slate-50 dark:bg-[#050811] py-20 sm:py-24 transition-colors duration-200 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 w-[420px] h-[300px] rounded-full bg-cyan-500/8 dark:bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`max-w-2xl reveal-base ${reveal.visible ? 'reveal-visible' : ''}`}
        >
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">{t.kicker}</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        <div className="mt-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          <TiltCard maxTilt={3} className="lg:col-span-7 rounded-2xl flex">
            <div className="w-full flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-7 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.roboticsTitle}
                  </h3>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-cyan-800 dark:text-cyan-300 tabular-nums">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
                  </span>
                  <span>{robotStatusLabel}</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                {[
                  { id: 'radar' as const, label: t.radarTab },
                  { id: 'servo' as const, label: t.servoTab },
                  { id: 'led' as const, label: t.ledTab },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRobotMode(tab.id)}
                    className={`py-2 px-2 text-xs sm:text-[13px] font-semibold rounded-lg transition-all whitespace-nowrap truncate ${
                      robotMode === tab.id
                        ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex-1 min-h-[235px] rounded-xl bg-slate-950 border border-slate-800 p-5 flex flex-col items-center justify-center relative overflow-hidden clip-corner-cut">
                {robotMode === 'radar' && (
                  <div className="w-full flex flex-col sm:flex-row items-center justify-around gap-6">
                    <div className="relative w-40 h-40 shrink-0">
                      <svg viewBox="0 0 160 160" className="w-full h-full">
                        <circle cx="80" cy="80" r="72" fill="#040814" stroke="#1e293b" strokeWidth="1.5" />
                        <circle cx="80" cy="80" r="50" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
                        <circle cx="80" cy="80" r="28" fill="none" stroke="#1e293b" strokeWidth="1" />
                        <path d="M80 8 V152 M8 80 H152" stroke="#1e293b" strokeWidth="1" />
                        <g className="animate-radar-spin">
                          <path d="M80 80 L80 8 A72 72 0 0 1 131 29 Z" fill="url(#radarCone)" />
                          <line x1="80" y1="80" x2="80" y2="8" stroke="#22d3ee" strokeWidth="2" />
                        </g>
                        <circle
                          cx={80 + Math.round((obstacleDistance / 100) * 56)}
                          cy={80 - Math.round((obstacleDistance / 100) * 32)}
                          r="6"
                          fill={obstacleDistance < 25 ? '#f59e0b' : '#22d3ee'}
                        />
                        <circle cx="80" cy="80" r="4" fill="#e2e8f0" />
                        <defs>
                          <linearGradient id="radarCone" x1="80" y1="8" x2="120" y2="60" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    <div className="w-full max-w-[230px] text-center sm:text-left">
                      <p className="text-xs font-medium text-slate-400">{t.radarDistanceLabel}</p>
                      <p
                        className={`mt-1 font-mono text-4xl font-bold tabular-nums ${
                          obstacleDistance < 25 ? 'text-amber-400' : 'text-cyan-400'
                        }`}
                      >
                        {obstacleDistance} <span className="text-lg font-normal text-slate-400">cm</span>
                      </p>
                      <label htmlFor="radar-slider" className="block mt-4 text-xs text-slate-400">
                        {t.radarSliderLabel}
                      </label>
                      <input
                        id="radar-slider"
                        type="range"
                        min={10}
                        max={95}
                        value={obstacleDistance}
                        onChange={(e) => setObstacleDistance(Number(e.target.value))}
                        className="w-full mt-1.5 accent-cyan-400"
                      />
                    </div>
                  </div>
                )}

                {robotMode === 'servo' && (
                  <div className="w-full flex flex-col sm:flex-row items-center justify-around gap-6">
                    <svg viewBox="0 0 220 140" className="w-52 h-36 shrink-0">
                      <path
                        d="M30 112 A80 80 0 0 1 190 112"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="3"
                        strokeDasharray="6 6"
                      />
                      <text x="20" y="128" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono, monospace">0°</text>
                      <text x="100" y="20" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono, monospace">90°</text>
                      <text x="186" y="128" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono, monospace">180°</text>
                      <g className="animate-servo-sweep">
                        <rect x="102" y="34" width="16" height="84" rx="8" fill="#22d3ee" />
                        <circle cx="110" cy="46" r="3.5" fill="#020617" />
                      </g>
                      <rect x="86" y="98" width="48" height="30" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                      <circle cx="110" cy="112" r="8" fill="#818cf8" />
                    </svg>

                    <div className="text-center sm:text-left">
                      <p className="text-xs font-medium text-slate-400">{t.servoStateLabel}</p>
                      <p className="mt-1 font-mono text-4xl font-bold text-indigo-300 tabular-nums">
                        {servoAngle}°
                      </p>
                      <p className="mt-2 text-xs text-slate-400 max-w-[200px]">{t.servoDesc}</p>
                    </div>
                  </div>
                )}

                {robotMode === 'led' && (
                  <div className="w-full flex flex-col items-center gap-6">
                    <div className="flex items-center justify-center gap-8 sm:gap-12">
                      {[
                        { label: 'D1 · Cyan', cls: 'bg-cyan-400 shadow-[0_0_28px_rgba(34,211,238,0.85)] animate-led-a' },
                        { label: 'D2 · Indigo', cls: 'bg-indigo-400 shadow-[0_0_28px_rgba(129,140,248,0.85)] animate-led-b' },
                        { label: 'D3 · Signal', cls: 'bg-amber-400 shadow-[0_0_28px_rgba(251,191,36,0.85)] animate-led-c' },
                      ].map((led) => (
                        <div key={led.label} className="flex flex-col items-center gap-3">
                          <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center">
                            <span className={`w-7 h-7 rounded-full ${led.cls}`} />
                          </div>
                          <span className="font-mono text-xs text-slate-300">{led.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Activity className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{t.ledCode}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TiltCard>

          <TiltCard maxTilt={3} className="lg:col-span-5 rounded-2xl flex">
            <div className="w-full flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.codingTitle}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-700 dark:text-indigo-300">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  {t.liveTag}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                {[
                  { id: 'greeting' as const, label: t.greetingTab },
                  { id: 'counter' as const, label: t.counterTab },
                ].map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setCodingPreset(preset.id)}
                    className={`py-2 px-3 text-xs sm:text-[13px] font-semibold rounded-lg transition-all whitespace-nowrap ${
                      codingPreset === preset.id
                        ? 'bg-white dark:bg-indigo-400 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex-1 flex flex-col justify-between gap-4">
                {codingPreset === 'greeting' ? (
                  <>
                    <div
                      className={`rounded-xl p-5 border text-white transition-colors ${
                        cardTheme === 'cyan'
                          ? 'bg-gradient-to-br from-slate-950 via-cyan-950/90 to-slate-900 border-cyan-500/40'
                          : 'bg-gradient-to-br from-slate-950 via-indigo-950/90 to-slate-900 border-indigo-500/40'
                      }`}
                    >
                      <p className="text-xs font-mono text-cyan-300">CAMPUS AYTI</p>
                      <p className="mt-2 font-display text-2xl font-bold leading-snug break-words">
                        {t.greetingPrefix}, {learnerName.trim() || 'CAMPUS'}!
                      </p>
                      <p className="mt-1.5 text-xs text-slate-300">{t.greetingSub}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={learnerName}
                          onChange={(e) => setLearnerName(e.target.value.slice(0, 22))}
                          placeholder={t.greetingPlaceholder}
                          className="flex-1 min-h-10 px-3 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setCardTheme((prev) => (prev === 'cyan' ? 'indigo' : 'cyan'))
                          }
                          className="min-h-10 px-3 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-cyan-400 transition-colors whitespace-nowrap"
                        >
                          {t.colorBtn}
                        </button>
                      </div>
                      <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-x-auto">
                        {`<h2>${t.greetingPrefix}, ${learnerName.trim() || 'CAMPUS'}!</h2>`}
                      </pre>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-center text-center">
                      <p className="text-xs font-medium text-slate-400">{t.counterLabel}</p>
                      <p className="mt-1 font-mono text-5xl font-bold text-cyan-400 tabular-nums">
                        {count}
                      </p>
                      <div className="mt-5 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setCount((c) => c - 1)}
                          aria-label="-1"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-white hover:border-cyan-400 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setCount((c) => c + 1)}
                          className="inline-flex items-center justify-center px-5 h-10 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-colors gap-1"
                        >
                          <Plus className="w-4 h-4" />
                          <span>{t.counterAdd}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCount(0)}
                          aria-label="Reset"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-indigo-300 overflow-x-auto">
                      {`let count = ${count}; // onClick -> setCount(${count + 1})`}
                    </pre>
                  </>
                )}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
