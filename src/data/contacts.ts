export interface ContactPhone {
  id: string;
  label: string;
  phone: string;
}

/**
 * Default phone numbers for CAMPUS AYTI.
 * Edit these defaults anytime before deploying, or update them live via the website UI
 * (changes made in the UI are saved in browser localStorage).
 */
export const DEFAULT_CONTACTS: ContactPhone[] = [
  {
    id: 'director',
    label: 'Direktor',
    phone: '+998 90 000 00 00',
  },
  {
    id: 'admissions',
    label: 'Qabul',
    phone: '+998 91 000 00 00',
  },
];

export const CONTACT_META = {
  telegramHandle: '@campus_ayti',
  telegramUrl: 'https://t.me/campus_ayti',
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Oltinko'l+tumani,+Andijon,+Uzbekistan&output=embed",
  mapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=Oltinko'l+tumani,+Andijon,+Uzbekistan",
};

export const CONTACTS_STORAGE_KEY = 'campus_ayti_contacts_v1';

export function cloneDefaultContacts(): ContactPhone[] {
  return DEFAULT_CONTACTS.map((item) => ({ ...item }));
}

export function loadContacts(): ContactPhone[] {
  try {
    const raw = window.localStorage.getItem(CONTACTS_STORAGE_KEY);
    if (!raw) return cloneDefaultContacts();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return cloneDefaultContacts();

    const valid = parsed.filter(
      (item): item is ContactPhone =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.label === 'string' &&
        typeof item.phone === 'string' &&
        item.phone.trim().length > 0
    );

    return valid.length > 0 ? valid : cloneDefaultContacts();
  } catch {
    return cloneDefaultContacts();
  }
}

export function saveContacts(contacts: ContactPhone[]): void {
  try {
    window.localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(contacts));
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

export function clearStoredContacts(): void {
  try {
    window.localStorage.removeItem(CONTACTS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function toTelHref(phone: string): string {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return `tel:${cleaned}`;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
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
