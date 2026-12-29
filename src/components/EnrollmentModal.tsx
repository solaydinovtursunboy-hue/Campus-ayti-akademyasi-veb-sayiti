import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  COURSES,
  MONTHLY_TUITION_UZS,
  formatUZS,
  getTelegramShareUrl,
  type EnrollmentRecord,
} from '../data/academy';
import {
  getScheduleLabel,
  getSkillLabel,
  translations,
} from '../data/translations';
import type {
  CourseId,
  Gender,
  Language,
  ScheduleId,
  SkillLevel,
  UserProfile,
} from '../data/types';

interface EnrollmentModalProps {
  open: boolean;
  lang: Language;
  profile: UserProfile | null;
  initialCourse?: CourseId;
  initialSchedule?: ScheduleId;
  onClose: () => void;
  onSubmitted: (record: EnrollmentRecord) => void;
}

interface EnrollmentErrors {
  firstName?: string;
  lastName?: string;
  age?: string;
  contact?: string;
  courses?: string;
}

const DURATION_OPTIONS = [1, 3, 6] as const;
const SKILL_LEVELS: SkillLevel[] = ['beginner', 'intermediate', 'advanced'];

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function EnrollmentModal({
  open,
  lang,
  profile,
  initialCourse,
  initialSchedule,
  onClose,
  onSubmitted,
}: EnrollmentModalProps) {
  const t = translations[lang].enroll;
  const tc = translations[lang].courses;
  const tp = translations[lang].profile;

  const [selectedCourses, setSelectedCourses] = useState<CourseId[]>(['robotics']);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('beginner');
  const [schedule, setSchedule] = useState<ScheduleId>('odd');
  const [months, setMonths] = useState<number>(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<EnrollmentErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<EnrollmentRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmittedRecord(null);
      if (initialCourse) setSelectedCourses([initialCourse]);
      if (initialSchedule) setSchedule(initialSchedule);
      if (profile) {
        setFirstName(profile.firstName);
        setLastName(profile.lastName);
        setGender(profile.gender);
      }
      setErrors({});
      setCopied(false);
    }
  }, [open, initialCourse, initialSchedule, profile]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const monthlyTotal = selectedCourses.length * MONTHLY_TUITION_UZS;
  const grandTotal = monthlyTotal * months;

  const selectedCourseNames = selectedCourses
    .map((id) => tc.items[id].title)
    .join(', ');

  const toggleCourse = (courseId: CourseId) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
    if (errors.courses) setErrors((prev) => ({ ...prev, courses: undefined }));
  };

  const validate = (): EnrollmentErrors => {
    const next: EnrollmentErrors = {};
    if (selectedCourses.length === 0) next.courses = t.errors.courses;
    if (firstName.trim().length < 2) next.firstName = t.errors.firstName;
    if (lastName.trim().length < 2) next.lastName = t.errors.lastName;
    const numericAge = Number(age);
    if (!age.trim() || Number.isNaN(numericAge) || numericAge < 6 || numericAge > 60) {
      next.age = t.errors.age;
    }
    if (contact.trim().length < 5) next.contact = t.errors.contact;
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const fullName = `${firstName.trim()} ${lastName.trim()}`;
    const record: EnrollmentRecord = {
      id: `enr_${Date.now()}`,
      studentName: fullName,
      age: age.trim(),
      contact: contact.trim(),
      courses: [...selectedCourses],
      schedule,
      months,
      monthlyTotal,
      grandTotal,
      createdAt: new Date().toLocaleDateString(),
    };

    setSubmittedRecord(record);
    onSubmitted(record);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    if (!profile) {
      setFirstName('');
      setLastName('');
    }
    setAge('');
    setContact('');
    setErrors({});
    setCopied(false);
  };

  const shareText = submittedRecord
    ? [
        t.shareHeader,
        `${t.shareStudent}: ${submittedRecord.studentName} (${submittedRecord.age})`,
        `${t.shareGender}: ${gender === 'male' ? tp.male : tp.female}`,
        `${t.shareContact}: ${submittedRecord.contact}`,
        `${t.shareCourses}: ${submittedRecord.courses.map((id) => tc.items[id].title).join(', ')}`,
        `${t.shareSkill}: ${getSkillLabel(lang, skillLevel)}`,
        `${t.shareSchedule}: ${getScheduleLabel(lang, submittedRecord.schedule)} (+ ${tc.bonusDayValue})`,
        `${t.shareDuration}: ${t.monthsUnit(submittedRecord.months)}`,
        `${t.shareMonthly}: ${formatUZS(submittedRecord.monthlyTotal)}`,
        `${t.shareTotal}: ${formatUZS(submittedRecord.grandTotal)}`,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    const ok = await copyTextSafely(shareText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl my-auto rounded-2xl bg-white dark:bg-[#090f1d] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50 dark:bg-slate-900/70">
          <div>
            <h2
              id="enroll-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              {t.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submittedRecord ? (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Form */}
            <div className="lg:col-span-7 p-6 sm:p-7 space-y-5">
              {/* Courses */}
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  {t.selectCourseLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COURSES.map((course) => {
                    const checked = selectedCourses.includes(course.id);
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => toggleCourse(course.id)}
                        aria-pressed={checked}
                        className={`text-left p-4 rounded-xl border transition-colors ${
                          checked
                            ? 'bg-cyan-50/80 dark:bg-cyan-500/12 border-cyan-500 text-slate-900 dark:text-white'
                            : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display font-semibold text-base text-slate-900 dark:text-white">
                            {tc.items[course.id].title}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                              checked
                                ? 'bg-cyan-500 border-cyan-500 text-slate-950'
                                : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-slate-600 dark:text-cyan-300 tabular-nums">
                          {formatUZS(MONTHLY_TUITION_UZS)} {tc.perMonth}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {errors.courses && (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{errors.courses}</span>
                  </p>
                )}
              </div>

              {/* Skill Level Selector (3 choices) */}
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  {t.skillLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SKILL_LEVELS.map((level) => {
                    const active = skillLevel === level;
                    const info = t.skills[level];
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSkillLevel(level)}
                        aria-pressed={active}
                        className={`text-left p-3 rounded-xl border transition-all ${
                          active
                            ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-500 dark:border-indigo-400 text-slate-900 dark:text-white'
                            : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {info.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                          {info.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Schedule + Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                    {t.scheduleLabel}
                  </p>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                    {(['odd', 'even'] as ScheduleId[]).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSchedule(id)}
                        className={`flex-1 py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                          schedule === id
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {id === 'odd' ? tc.oddShort : tc.evenShort}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                    {t.durationLabel}
                  </p>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                    {DURATION_OPTIONS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`flex-1 py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums ${
                          months === m
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {t.monthsUnit(m)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pre-filled First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enroll-first-name"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.firstNameLabel}
                  </label>
                  <input
                    id="enroll-first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
                    }}
                    placeholder={t.firstNamePlaceholder}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.firstName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.firstName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enroll-last-name"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.lastNameLabel}
                  </label>
                  <input
                    id="enroll-last-name"
                    type="text"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (errors.lastName) setErrors((p) => ({ ...p, lastName: undefined }));
                    }}
                    placeholder={t.lastNamePlaceholder}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.lastName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.lastName}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Gender, Age, Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    {t.genderLabel}
                  </p>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 h-11">
                    {(['male', 'female'] as Gender[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`flex-1 h-full text-xs font-semibold rounded-md transition-colors ${
                          gender === g
                            ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {g === 'male' ? tp.male : tp.female}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="enroll-age"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.ageLabel}
                  </label>
                  <input
                    id="enroll-age"
                    type="number"
                    min={6}
                    max={60}
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      if (errors.age) setErrors((p) => ({ ...p, age: undefined }));
                    }}
                    placeholder="13"
                    className={`w-full min-h-11 px-3 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900/90 border rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.age ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.age && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.age}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="enroll-contact"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.contactLabel}
                  </label>
                  <input
                    id="enroll-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                    }}
                    placeholder={t.contactPlaceholder}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.contact ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all"
                >
                  {t.submit}
                </button>
              </div>
            </div>

            {/* Right: Final Summary Card */}
            <div className="lg:col-span-5 bg-slate-950 text-white p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <p className="text-xs font-semibold text-cyan-400">{t.summaryKicker}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {t.summaryTitle}
                </h3>

                <div className="mt-5 space-y-3 text-sm border-b border-slate-800 pb-5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400 shrink-0">{t.summaryCourses}</span>
                    <span className="text-white font-semibold text-right">
                      {selectedCourseNames || '—'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400 shrink-0">{t.summarySkill}</span>
                    <span className="text-indigo-300 font-semibold text-right">
                      {getSkillLabel(lang, skillLevel)}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400 shrink-0">{t.summarySchedule}</span>
                    <span className="text-white text-right">
                      {(schedule === 'odd' ? tc.oddDays : tc.evenDays)
                        .map((d) => d.slice(0, 2))
                        .join(' · ')}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400 shrink-0">{t.summarySunday}</span>
                    <span className="text-cyan-300 font-medium text-right">
                      {t.summarySundayVal}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400 shrink-0">{t.summaryDuration}</span>
                    <span className="font-mono text-white tabular-nums">
                      {t.monthsUnit(months)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-slate-400">{t.summaryMonthly}</span>
                    <span className="font-mono text-lg font-semibold text-white tabular-nums">
                      {formatUZS(monthlyTotal)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-slate-200">
                      {t.summaryTotal(months)}
                    </span>
                    <span className="font-mono text-2xl font-bold text-cyan-400 tabular-nums">
                      {formatUZS(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-slate-400 leading-relaxed">{t.summaryNote}</p>
            </div>
          </form>
        ) : (
          /* Confirmation State */
          <div className="p-6 sm:p-8">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center mx-auto text-cyan-700 dark:text-cyan-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t.successTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {t.successBody(submittedRecord.studentName, formatUZS(submittedRecord.monthlyTotal))}
              </p>
            </div>

            <div className="mt-6 max-w-2xl mx-auto rounded-xl bg-slate-950 text-slate-100 p-5 border border-slate-800">
              <pre className="font-mono text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed text-slate-200">
                {shareText}
              </pre>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-cyan-500" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? t.copied : t.copy}</span>
              </button>

              <a
                href={getTelegramShareUrl(shareText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>{t.telegram}</span>
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t.newApplication}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
