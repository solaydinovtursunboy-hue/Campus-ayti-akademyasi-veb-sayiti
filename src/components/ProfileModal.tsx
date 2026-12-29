import { AlertCircle, LogOut, UserRound, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { translations } from '../data/translations';
import type { Gender, Language, UserProfile } from '../data/types';

interface ProfileModalProps {
  open: boolean;
  lang: Language;
  profile: UserProfile | null;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
  onLogout: () => void;
}

export function ProfileModal({
  open,
  lang,
  profile,
  onClose,
  onSave,
  onLogout,
}: ProfileModalProps) {
  const t = translations[lang].profile;
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [errors, setErrors] = useState<{ firstName?: string; lastName?: string }>({});

  useEffect(() => {
    if (open) {
      setFirstName(profile?.firstName ?? '');
      setLastName(profile?.lastName ?? '');
      setGender(profile?.gender ?? 'male');
      setErrors({});
    }
  }, [open, profile]);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { firstName?: string; lastName?: string } = {};
    if (firstName.trim().length < 2) {
      nextErrors.firstName = t.errors.firstName;
    }
    if (lastName.trim().length < 2) {
      nextErrors.lastName = t.errors.lastName;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      gender,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md my-auto rounded-2xl bg-white dark:bg-[#090f1d] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50 dark:bg-slate-900/70">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0">
              <UserRound className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="profile-modal-title"
                className="font-display text-xl font-bold text-slate-900 dark:text-white"
              >
                {profile ? t.editTitle : t.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {t.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div>
            <label
              htmlFor="profile-first-name"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
            >
              {t.firstNameLabel}
            </label>
            <input
              id="profile-first-name"
              type="text"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
              }}
              placeholder={t.firstNamePlaceholder}
              className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                errors.firstName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {errors.firstName && (
              <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{errors.firstName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="profile-last-name"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
            >
              {t.lastNameLabel}
            </label>
            <input
              id="profile-last-name"
              type="text"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                if (errors.lastName) setErrors((p) => ({ ...p, lastName: undefined }));
              }}
              placeholder={t.lastNamePlaceholder}
              className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                errors.lastName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {errors.lastName && (
              <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{errors.lastName}</span>
              </p>
            )}
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              {t.genderLabel}
            </p>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              {(['male', 'female'] as Gender[]).map((g) => {
                const active = gender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-2 px-3 text-sm font-semibold rounded-md transition-colors ${
                      active
                        ? 'bg-white dark:bg-cyan-400 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {g === 'male' ? t.male : t.female}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
            {profile ? (
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.logout}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t.skip}
              </button>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all"
            >
              {t.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
