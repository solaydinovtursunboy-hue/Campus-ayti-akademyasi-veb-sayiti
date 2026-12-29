import { useEffect, useState } from 'react';
import { AdviceModal } from './components/AdviceModal';
import { AdviceSection } from './components/AdviceSection';
import { AttendanceSection } from './components/AttendanceSection';
import { Campus3DShowcase } from './components/Campus3DShowcase';
import { CertificateSection } from './components/CertificateSection';
import { CourseMatcher } from './components/CourseMatcher';
import { CoursesAndSchedule } from './components/CoursesAndSchedule';
import { EditContactsModal } from './components/EditContactsModal';
import { EnrollmentModal } from './components/EnrollmentModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MiniLabSection } from './components/MiniLabSection';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SplashLoader } from './components/SplashLoader';
import { TeamSection } from './components/TeamSection';
import { YouTubeSection } from './components/YouTubeSection';
import type { AdviceRecord, EnrollmentRecord } from './data/academy';
import {
  clearStoredContacts,
  cloneDefaultContacts,
  loadContacts,
  saveContacts,
  type ContactPhone,
} from './data/contacts';
import type { CourseId, Language, ScheduleId, UserProfile } from './data/types';

const THEME_STORAGE_KEY = 'campus_ayti_theme';
const LANG_STORAGE_KEY = 'campus_ayti_lang';
const PROFILE_STORAGE_KEY = 'campus_ayti_profile_v1';
const ADVICE_STORAGE_KEY = 'campus_ayti_recent_advice_v1';
const ENROLL_STORAGE_KEY = 'campus_ayti_recent_enrollments_v1';

function loadStoredArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredLang(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'uz' || raw === 'ru' || raw === 'en') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'uz';
}

function loadStoredProfile(): UserProfile | null {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    if (
      typeof parsed?.firstName === 'string' &&
      typeof parsed?.lastName === 'string' &&
      (parsed.gender === 'male' || parsed.gender === 'female')
    ) {
      return {
        firstName: parsed.firstName,
        lastName: parsed.lastName,
        gender: parsed.gender,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  const [lang, setLang] = useState<Language>(() => loadStoredLang());
  const [profile, setProfile] = useState<UserProfile | null>(() => loadStoredProfile());
  const [profileOpen, setProfileOpen] = useState(false);

  const [adviceOpen, setAdviceOpen] = useState(false);
  const [adviceTopic, setAdviceTopic] = useState<string | undefined>(undefined);
  const [recentAdvice, setRecentAdvice] = useState<AdviceRecord[]>([]);

  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState<CourseId | undefined>(undefined);
  const [enrollSchedule, setEnrollSchedule] = useState<ScheduleId | undefined>(undefined);

  const [contacts, setContacts] = useState<ContactPhone[]>(() => loadContacts());
  const [editContactsOpen, setEditContactsOpen] = useState(false);

  useEffect(() => {
    setRecentAdvice(loadStoredArray<AdviceRecord>(ADVICE_STORAGE_KEY));
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleChangeLang = (next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveProfile = (next: UserProfile) => {
    setProfile(next);
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleLogoutProfile = () => {
    setProfile(null);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const openAdviceModal = (topic?: string) => {
    setAdviceTopic(topic);
    setAdviceOpen(true);
  };

  const openEnrollModal = (course?: CourseId, schedule?: ScheduleId) => {
    setEnrollCourse(course);
    setEnrollSchedule(schedule);
    setEnrollOpen(true);
  };

  const handleAdviceSubmitted = (record: AdviceRecord) => {
    setRecentAdvice((prev) => {
      const next = [record, ...prev].slice(0, 5);
      try {
        window.localStorage.setItem(ADVICE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleEnrollmentSubmitted = (record: EnrollmentRecord) => {
    try {
      const prev = loadStoredArray<EnrollmentRecord>(ENROLL_STORAGE_KEY);
      const next = [record, ...prev].slice(0, 5);
      window.localStorage.setItem(ENROLL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveContacts = (next: ContactPhone[]) => {
    setContacts(next);
    saveContacts(next);
  };

  const handleResetContacts = () => {
    const defaults = cloneDefaultContacts();
    setContacts(defaults);
    clearStoredContacts();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-200">
      <SplashLoader />
      <ScrollProgressBar />

      <Navbar
        isDark={isDark}
        lang={lang}
        profile={profile}
        onToggleTheme={toggleTheme}
        onChangeLang={handleChangeLang}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenAdvice={() => openAdviceModal()}
        onOpenEnroll={() => openEnrollModal()}
      />

      <main className="flex-1">
        <Hero
          isDark={isDark}
          lang={lang}
          onOpenEnroll={() => openEnrollModal()}
          onOpenAdvice={() => openAdviceModal()}
        />

        <CoursesAndSchedule
          lang={lang}
          onEnrollWithPreset={(courseId, scheduleId) =>
            openEnrollModal(courseId, scheduleId)
          }
          onSuggestCourse={(topic) => openAdviceModal(topic)}
        />

        <MiniLabSection lang={lang} profile={profile} />

        <CourseMatcher
          lang={lang}
          onSelectCourse={(courseId) => openEnrollModal(courseId, 'odd')}
        />

        <AttendanceSection lang={lang} />

        <CertificateSection lang={lang} profile={profile} />

        <Campus3DShowcase lang={lang} />

        <YouTubeSection lang={lang} />

        <TeamSection lang={lang} />

        <AdviceSection
          lang={lang}
          onOpenAdvice={(topic) => openAdviceModal(topic)}
          recentAdvice={recentAdvice}
        />

        <LocationSection
          lang={lang}
          contacts={contacts}
          onOpenEnroll={() => openEnrollModal()}
          onEditContacts={() => setEditContactsOpen(true)}
        />
      </main>

      <Footer
        lang={lang}
        contacts={contacts}
        onOpenAdvice={() => openAdviceModal()}
        onOpenEnroll={() => openEnrollModal()}
        onEditContacts={() => setEditContactsOpen(true)}
      />

      <EditContactsModal
        open={editContactsOpen}
        lang={lang}
        contacts={contacts}
        onClose={() => setEditContactsOpen(false)}
        onSave={handleSaveContacts}
        onReset={handleResetContacts}
      />

      <ProfileModal
        open={profileOpen}
        lang={lang}
        profile={profile}
        onClose={() => setProfileOpen(false)}
        onSave={handleSaveProfile}
        onLogout={handleLogoutProfile}
      />

      <AdviceModal
        open={adviceOpen}
        lang={lang}
        profile={profile}
        initialTopic={adviceTopic}
        onClose={() => setAdviceOpen(false)}
        onSubmitted={handleAdviceSubmitted}
      />

      <EnrollmentModal
        open={enrollOpen}
        lang={lang}
        profile={profile}
        initialCourse={enrollCourse}
        initialSchedule={enrollSchedule}
        onClose={() => setEnrollOpen(false)}
        onSubmitted={handleEnrollmentSubmitted}
      />
    </div>
  );
}
