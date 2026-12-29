import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Send,
  UserRound,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { getTelegramShareUrl, type AdviceRecord } from '../data/academy';
import { translations } from '../data/translations';
import type { Language, UserProfile } from '../data/types';

interface AdviceModalProps {
  open: boolean;
  lang: Language;
  profile: UserProfile | null;
  initialTopic?: string;
  onClose: () => void;
  onSubmitted: (record: AdviceRecord) => void;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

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

export function AdviceModal({
  open,
  lang,
  profile,
  initialTopic,
  onClose,
  onSubmitted,
}: AdviceModalProps) {
  const t = translations[lang].advice;
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState<string>(t.topics[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<AdviceRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmittedRecord(null);
      setTopic(initialTopic && t.topics.includes(initialTopic) ? initialTopic : t.topics[0]);
      if (profile) {
        setName(`${profile.firstName} ${profile.lastName}`.trim());
      }
      setErrors({});
      setCopied(false);
    }
  }, [open, initialTopic, profile, t.topics]);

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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = t.errors.name;
    if (contact.trim().length < 5) next.contact = t.errors.contact;
    if (message.trim().length < 10) next.message = t.errors.message;
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}.${String(
      now.getMonth() + 1
    ).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    const record: AdviceRecord = {
      id: `adv_${Date.now()}`,
      name: name.trim(),
      contact: contact.trim(),
      topic,
      message: message.trim(),
      createdAt: formattedDate,
    };

    setSubmittedRecord(record);
    onSubmitted(record);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    if (!profile) setName('');
    setContact('');
    setMessage('');
    setErrors({});
    setCopied(false);
  };

  const formatShare = (r: { name: string; contact: string; topic: string; message: string }) =>
    [
      t.shareHeader,
      `${t.shareTopic}: ${r.topic}`,
      `${t.shareSender}: ${r.name}`,
      `${t.shareContact}: ${r.contact}`,
      '',
      `${t.shareBody}:`,
      r.message,
    ].join('\n');

  const previewText = formatShare({
    name: name.trim() || t.notEntered,
    contact: contact.trim() || t.notEntered,
    topic,
    message: message.trim() || t.previewPlaceholder,
  });

  const shareText = submittedRecord ? formatShare(submittedRecord) : previewText;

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
      aria-labelledby="advice-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl my-auto rounded-2xl bg-white dark:bg-[#090f1d] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50 dark:bg-slate-900/70">
          <div>
            <h2
              id="advice-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              {t.modalTitle}
            </h2>
            <p className="mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-md text-xs sm:text-sm font-semibold text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30">
              {t.recipientBadge}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="advice-name"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="advice-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.namePlaceholder}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="advice-contact"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.contactLabel}
                  </label>
                  <input
                    id="advice-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder={t.contactPlaceholder}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.contact ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="advice-topic"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  {t.topicLabel}
                </label>
                <select
                  id="advice-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  {t.topics.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="advice-message"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="advice-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder={t.messagePlaceholder}
                  className={`w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 bg-white dark:bg-slate-900/90 border rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    errors.message ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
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
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all"
                >
                  <span>{t.submit}</span>
                </button>
              </div>
            </div>

            {/* Right Live Envelope Preview */}
            <div className="lg:col-span-5 bg-slate-950 text-white p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <p className="text-xs font-semibold text-cyan-400">{t.envelopeLabel}</p>

                <div className="mt-4 relative rounded-xl border border-slate-700/80 bg-gradient-to-b from-slate-900 to-[#060c1a] overflow-hidden shadow-xl">
                  <div
                    aria-hidden="true"
                    className="h-10 w-full bg-gradient-to-b from-cyan-500/20 to-indigo-500/10 border-b border-cyan-400/30 clip-envelope-flap"
                  />

                  <div className="px-5 pb-5 -mt-3">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                      <div className="w-10 h-10 rounded-lg bg-cyan-400/15 border border-cyan-400/50 flex items-center justify-center text-cyan-300 font-display font-bold shrink-0">
                        N
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">{t.recipientLine}</p>
                        <p className="text-xs text-slate-400">{t.staffLine}</p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-slate-400 shrink-0">{t.topicLabel}:</span>
                        <span className="text-cyan-300 font-medium text-right">{topic}</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-slate-400 shrink-0">{t.fromLabel}:</span>
                        <span className="text-slate-100 font-medium text-right truncate">
                          {name.trim() || t.notEntered}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-slate-400 shrink-0">{t.contactShort}:</span>
                        <span className="text-slate-100 font-mono text-xs text-right truncate">
                          {contact.trim() || t.notEntered}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-800">
                      <p className="text-[11px] font-medium text-slate-400 mb-1.5">
                        {t.textLabel}:
                      </p>
                      <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap break-words min-h-[58px]">
                        {message.trim() || t.previewPlaceholder}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3 py-2 text-xs font-semibold text-slate-100 bg-slate-800 border border-slate-700 rounded-lg hover:border-cyan-400/60 transition-colors whitespace-nowrap"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? t.copied : t.copy}</span>
                  </button>

                  <a
                    href={getTelegramShareUrl(previewText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t.telegram}</span>
                  </a>
                </div>

                <div className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
                  <UserRound className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <p>{t.footerNote}</p>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center mx-auto text-cyan-700 dark:text-cyan-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t.successTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {t.successText(submittedRecord.name)}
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
                {t.writeAnother}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
