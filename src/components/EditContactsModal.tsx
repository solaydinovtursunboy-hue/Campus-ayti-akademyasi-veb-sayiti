import {
  AlertCircle,
  Check,
  Phone,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { cloneDefaultContacts, type ContactPhone } from '../data/contacts';
import type { Language } from '../data/types';

interface EditContactsModalProps {
  open: boolean;
  lang: Language;
  contacts: ContactPhone[];
  onClose: () => void;
  onSave: (contacts: ContactPhone[]) => void;
  onReset: () => void;
}

const MODAL_COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    labelField: string;
    labelPlaceholder: string;
    phoneField: string;
    phonePlaceholder: string;
    addBtn: string;
    deleteAria: string;
    resetBtn: string;
    resetNotice: string;
    cancelBtn: string;
    saveBtn: string;
    closeAria: string;
    storageNote: string;
    errors: {
      emptyList: string;
      missingLabel: string;
      invalidPhone: string;
    };
  }
> = {
  uz: {
    title: 'Aloqa raqamlarini tahrirlash',
    subtitle:
      'Direktor, Qabul yoki boshqa mas’ul raqamlarni qo‘shing, o‘zgartiring yoki o‘chiring. Saytdagi barcha tugmalar darhol yangilanadi.',
    labelField: 'Nomi / lavozimi',
    labelPlaceholder: 'Masalan: Direktor, Qabul',
    phoneField: 'Telefon raqami',
    phonePlaceholder: '+998 90 123 45 67',
    addBtn: 'Raqam qo‘shish',
    deleteAria: 'Raqamni o‘chirish',
    resetBtn: 'Standart holatga qaytarish',
    resetNotice: 'Standart raqamlar tiklandi va saqlandi.',
    cancelBtn: 'Bekor qilish',
    saveBtn: 'Saqlash',
    closeAria: 'Oynani yopish',
    storageNote: 'O‘zgarishlar brauzer xotirasida (localStorage) saqlanadi.',
    errors: {
      emptyList: 'Kamida bitta aloqa raqami bo‘lishi kerak.',
      missingLabel: 'Har bir raqam uchun nom kiriting (masalan: Qabul).',
      invalidPhone: 'To‘g‘ri telefon raqamini kiriting (kamida 5 ta raqam).',
    },
  },
  ru: {
    title: 'Редактировать телефоны',
    subtitle:
      'Добавляйте, изменяйте или удаляйте номера (Директор, Приём и др.). Все кнопки звонка и копирования обновятся сразу.',
    labelField: 'Название / роль',
    labelPlaceholder: 'Например: Директор, Приём',
    phoneField: 'Номер телефона',
    phonePlaceholder: '+998 90 123 45 67',
    addBtn: 'Добавить номер',
    deleteAria: 'Удалить номер',
    resetBtn: 'Сбросить по умолчанию',
    resetNotice: 'Номера по умолчанию восстановлены и сохранены.',
    cancelBtn: 'Отмена',
    saveBtn: 'Сохранить',
    closeAria: 'Закрыть окно',
    storageNote: 'Изменения сохраняются в памяти браузера (localStorage).',
    errors: {
      emptyList: 'Необходимо указать хотя бы один номер телефона.',
      missingLabel: 'Введите название для каждого номера (например: Приём).',
      invalidPhone: 'Введите корректный номер телефона (минимум 5 цифр).',
    },
  },
  en: {
    title: 'Edit phone numbers',
    subtitle:
      'Add, update, or remove contact numbers (e.g. Director, Admissions). All call links and copy buttons update immediately.',
    labelField: 'Label / role',
    labelPlaceholder: 'e.g. Director, Admissions',
    phoneField: 'Phone number',
    phonePlaceholder: '+998 90 123 45 67',
    addBtn: 'Add number',
    deleteAria: 'Delete number',
    resetBtn: 'Reset to default',
    resetNotice: 'Default numbers restored and saved.',
    cancelBtn: 'Cancel',
    saveBtn: 'Save',
    closeAria: 'Close modal',
    storageNote: 'Changes persist in your browser (localStorage).',
    errors: {
      emptyList: 'Please keep at least one contact phone number.',
      missingLabel: 'Enter a label for each number (e.g. Admissions).',
      invalidPhone: 'Enter a valid phone number (at least 5 digits).',
    },
  },
};

export function EditContactsModal({
  open,
  lang,
  contacts,
  onClose,
  onSave,
  onReset,
}: EditContactsModalProps) {
  const t = MODAL_COPY[lang];
  const [draft, setDraft] = useState<ContactPhone[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(contacts.map((item) => ({ ...item })));
      setError(null);
      setResetDone(false);
    }
  }, [open, contacts]);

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

  const handleFieldChange = (id: string, field: 'label' | 'phone', value: string) => {
    setDraft((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
    if (error) setError(null);
    if (resetDone) setResetDone(false);
  };

  const handleAdd = () => {
    setDraft((prev) => [
      ...prev,
      {
        id: `cnt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        label: '',
        phone: '+998 ',
      },
    ]);
    if (error) setError(null);
    if (resetDone) setResetDone(false);
  };

  const handleDelete = (id: string) => {
    setDraft((prev) => prev.filter((item) => item.id !== id));
    if (error) setError(null);
    if (resetDone) setResetDone(false);
  };

  const handleReset = () => {
    const defaults = cloneDefaultContacts();
    setDraft(defaults);
    setError(null);
    setResetDone(true);
    onReset();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (draft.length === 0) {
      setError(t.errors.emptyList);
      return;
    }

    const cleaned: ContactPhone[] = [];
    for (const item of draft) {
      const label = item.label.trim();
      const phone = item.phone.trim();
      const digitCount = phone.replace(/\D/g, '').length;
      if (!label) {
        setError(t.errors.missingLabel);
        return;
      }
      if (digitCount < 5) {
        setError(t.errors.invalidPhone);
        return;
      }
      cleaned.push({ id: item.id, label, phone });
    }

    onSave(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-contacts-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl my-auto rounded-2xl bg-white dark:bg-[#090f1d] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50 dark:bg-slate-900/70">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="edit-contacts-title"
                className="font-display text-xl font-bold text-slate-900 dark:text-white"
              >
                {t.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {t.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
            {draft.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800"
              >
                <div className="sm:col-span-5">
                  <label
                    htmlFor={`contact-label-${item.id}`}
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t.labelField}
                  </label>
                  <input
                    id={`contact-label-${item.id}`}
                    type="text"
                    value={item.label}
                    onChange={(e) => handleFieldChange(item.id, 'label', e.target.value)}
                    placeholder={t.labelPlaceholder}
                    className="w-full min-h-10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>

                <div className="sm:col-span-6">
                  <label
                    htmlFor={`contact-phone-${item.id}`}
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t.phoneField}
                  </label>
                  <input
                    id={`contact-phone-${item.id}`}
                    type="tel"
                    value={item.phone}
                    onChange={(e) => handleFieldChange(item.id, 'phone', e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className="w-full min-h-10 px-3 py-2 font-mono text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>

                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={t.deleteAria}
                    title={t.deleteAria}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-500/50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-dashed border-cyan-500/60 dark:border-cyan-400/50 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addBtn}</span>
          </button>

          {error && (
            <p className="flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </p>
          )}

          {resetDone && !error && (
            <p className="flex items-center gap-2 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30 px-3.5 py-2.5 text-xs font-medium text-cyan-800 dark:text-cyan-300">
              <Check className="w-4 h-4 shrink-0" />
              <span>{t.resetNotice}</span>
            </p>
          )}

          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.storageNote}</p>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetBtn}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-10 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
              >
                {t.cancelBtn}
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center min-h-10 px-6 py-2 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all"
              >
                {t.saveBtn}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
