import { CalendarDays, CheckCircle2, Clock, MinusCircle, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language, ScheduleId } from '../data/types';
import { useReveal } from '../hooks/useReveal';

type AttendanceStatus = 'present' | 'excused' | 'pending';

interface AttendanceStudent {
  id: string;
  name: string;
  track: string;
}

type AttendanceMap = Record<string, AttendanceStatus>;

const STORAGE_KEY = 'campus_ayti_attendance_demo_v1';

const DEMO_STUDENTS: Record<ScheduleId, AttendanceStudent[]> = {
  odd: [
    { id: 's1', name: 'Azizbek K.', track: 'Robototexnika' },
    { id: 's2', name: 'Madina T.', track: 'Dasturlash' },
    { id: 's3', name: 'Sardor M.', track: 'Robototexnika' },
    { id: 's4', name: 'Dilnoza R.', track: 'Dasturlash' },
    { id: 's5', name: 'Jasurbek A.', track: 'Robototexnika' },
  ],
  even: [
    { id: 'e1', name: 'Behruz N.', track: 'Dasturlash' },
    { id: 'e2', name: 'Rayhona S.', track: 'Robototexnika' },
    { id: 'e3', name: 'Diyorbek O.', track: 'Dasturlash' },
    { id: 'e4', name: 'Zarina U.', track: 'Robototexnika' },
    { id: 'e5', name: 'Umida H.', track: 'Dasturlash' },
  ],
};

const DEFAULT_STATES: Record<ScheduleId, AttendanceMap> = {
  odd: {
    's1-0': 'present', 's1-1': 'present', 's1-2': 'present', 's1-3': 'pending',
    's2-0': 'present', 's2-1': 'excused', 's2-2': 'present', 's2-3': 'present',
    's3-0': 'present', 's3-1': 'present', 's3-2': 'pending', 's3-3': 'pending',
    's4-0': 'present', 's4-1': 'present', 's4-2': 'present', 's4-3': 'present',
    's5-0': 'excused', 's5-1': 'present', 's5-2': 'present', 's5-3': 'pending',
  },
  even: {
    'e1-0': 'present', 'e1-1': 'present', 'e1-2': 'pending', 'e1-3': 'present',
    'e2-0': 'present', 'e2-1': 'present', 'e2-2': 'present', 'e2-3': 'pending',
    'e3-0': 'excused', 'e3-1': 'present', 'e3-2': 'present', 'e3-3': 'present',
    'e4-0': 'present', 'e4-1': 'pending', 'e4-2': 'present', 'e4-3': 'pending',
    'e5-0': 'present', 'e5-1': 'present', 'e5-2': 'excused', 'e5-3': 'present',
  },
};

const COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    subheading: string;
    oddTab: string;
    evenTab: string;
    days: Record<ScheduleId, string[]>;
    studentCol: string;
    reset: string;
    demoHint: string;
    statusLabels: Record<AttendanceStatus, string>;
    rateLabel: string;
  }
> = {
  uz: {
    kicker: 'Davomat nazorati (namuna)',
    heading: 'Ota-onalar uchun shaffof davomat oynasi',
    subheading:
      'Har bir dars kunining holatini bosib almashtiring: Keldi, Sababli yoki Kutilmoqda. Ma’lumotlar brauzeringizda demo sifatida saqlanadi.',
    oddTab: 'Toq kunlar (Du · Ch · Ju + Yak)',
    evenTab: 'Juft kunlar (Se · Pa · Sh + Yak)',
    days: {
      odd: ['Dushanba', 'Chorshanba', 'Juma', 'Yakshanba (Bonus)'],
      even: ['Seshanba', 'Payshanba', 'Shanba', 'Yakshanba (Bonus)'],
    },
    studentCol: 'O‘quvchi',
    reset: 'Namunani tiklash',
    demoHint: 'Statusni o‘zgartirish uchun katakchani bosing',
    statusLabels: {
      present: 'Keldi',
      excused: 'Sababli',
      pending: 'Kutilmoqda',
    },
    rateLabel: 'Ishtirok ko‘rsatkichi',
  },
  ru: {
    kicker: 'Контроль посещаемости (демо)',
    heading: 'Прозрачный трекер посещаемости',
    subheading:
      'Нажимайте на ячейки, чтобы переключать статус: Пришёл, Уважительно или Ожидается. Данные сохраняются локально в браузере.',
    oddTab: 'Нечётные (Пн · Ср · Пт + Вс)',
    evenTab: 'Чётные (Вт · Чт · Сб + Вс)',
    days: {
      odd: ['Понедельник', 'Среда', 'Пятница', 'Воскресенье (Бонус)'],
      even: ['Вторник', 'Четверг', 'Суббота', 'Воскресенье (Бонус)'],
    },
    studentCol: 'Ученик',
    reset: 'Сбросить демо',
    demoHint: 'Нажмите на статус, чтобы переключить его',
    statusLabels: {
      present: 'Пришёл',
      excused: 'Уважительно',
      pending: 'Ожидается',
    },
    rateLabel: 'Посещаемость',
  },
  en: {
    kicker: 'Attendance Preview (Demo)',
    heading: 'Interactive attendance tracker for parents',
    subheading:
      'Click any cell to toggle status between Present, Excused, and Pending. Demo changes are saved locally in your browser.',
    oddTab: 'Odd days (Mon · Wed · Fri + Sun)',
    evenTab: 'Even days (Tue · Thu · Sat + Sun)',
    days: {
      odd: ['Monday', 'Wednesday', 'Friday', 'Sunday (Bonus)'],
      even: ['Tuesday', 'Thursday', 'Saturday', 'Sunday (Bonus)'],
    },
    studentCol: 'Student',
    reset: 'Reset demo',
    demoHint: 'Click any status pill to cycle states',
    statusLabels: {
      present: 'Present',
      excused: 'Excused',
      pending: 'Pending',
    },
    rateLabel: 'Attendance rate',
  },
};

const NEXT_STATUS: Record<AttendanceStatus, AttendanceStatus> = {
  present: 'excused',
  excused: 'pending',
  pending: 'present',
};

interface AttendanceSectionProps {
  lang: Language;
}

export function AttendanceSection({ lang }: AttendanceSectionProps) {
  const t = COPY[lang];
  const reveal = useReveal();
  const [group, setGroup] = useState<ScheduleId>('odd');
  const [records, setRecords] = useState<Record<ScheduleId, AttendanceMap>>(DEFAULT_STATES);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<Record<ScheduleId, AttendanceMap>>;
      if (parsed.odd && parsed.even) {
        setRecords({ odd: parsed.odd, even: parsed.even });
      }
    } catch {
      // Keep default demo data
    }
  }, []);

  const persist = (next: Record<ScheduleId, AttendanceMap>) => {
    setRecords(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleCell = (studentId: string, dayIndex: number) => {
    const key = `${studentId}-${dayIndex}`;
    const current = records[group][key] ?? 'pending';
    const nextGroup: AttendanceMap = {
      ...records[group],
      [key]: NEXT_STATUS[current],
    };
    persist({ ...records, [group]: nextGroup });
  };

  const resetDemo = () => {
    persist(DEFAULT_STATES);
  };

  const students = DEMO_STUDENTS[group];
  const days = t.days[group];

  let presentCount = 0;
  let excusedCount = 0;
  let pendingCount = 0;
  for (const s of students) {
    for (let d = 0; d < days.length; d++) {
      const status = records[group][`${s.id}-${d}`] ?? 'pending';
      if (status === 'present') presentCount++;
      else if (status === 'excused') excusedCount++;
      else pendingCount++;
    }
  }
  const totalMarked = presentCount + excusedCount;
  const rate = totalMarked > 0 ? Math.round((presentCount / totalMarked) * 100) : 0;

  return (
    <section
      id="davomat"
      className="bg-slate-50 dark:bg-[#050811] py-20 sm:py-24 border-b border-slate-200 dark:border-slate-900 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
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

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-300/60 dark:border-slate-800 w-fit">
            {(['odd', 'even'] as ScheduleId[]).map((id) => {
              const active = group === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setGroup(id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {id === 'odd' ? t.oddTab : t.evenTab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary Counters */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.rateLabel}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-cyan-700 dark:text-cyan-400 tabular-nums">
              {rate}%
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.statusLabels.present}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {presentCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.statusLabels.excused}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
              {excusedCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.statusLabels.pending}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-700 dark:text-slate-300 tabular-nums">
              {pendingCount}
            </p>
          </div>
        </div>

        {/* Interactive Table */}
        <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 backdrop-blur-xl overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
              <CalendarDays className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>{t.demoHint}</span>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <th className="py-3.5 px-5">{t.studentCol}</th>
                  {days.map((day, idx) => (
                    <th
                      key={day}
                      className={`py-3.5 px-4 text-center ${
                        idx === 3 ? 'text-cyan-700 dark:text-cyan-300' : ''
                      }`}
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-sm text-slate-900 dark:text-white">
                        {student.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{student.track}</p>
                    </td>
                    {days.map((day, dayIdx) => {
                      const status = records[group][`${student.id}-${dayIdx}`] ?? 'pending';
                      const styles =
                        status === 'present'
                          ? 'bg-emerald-50 dark:bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30 hover:border-emerald-400'
                          : status === 'excused'
                            ? 'bg-amber-50 dark:bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30 hover:border-amber-400'
                            : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400';

                      const Icon =
                        status === 'present'
                          ? CheckCircle2
                          : status === 'excused'
                            ? Clock
                            : MinusCircle;

                      return (
                        <td key={`${student.id}-${day}`} className="py-3 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => toggleCell(student.id, dayIdx)}
                            className={`inline-flex items-center justify-center gap-1.5 min-w-[110px] px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${styles}`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{t.statusLabels[status]}</span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
