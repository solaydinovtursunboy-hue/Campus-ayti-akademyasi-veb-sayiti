export type CourseId = 'robotics' | 'programming';
export type ScheduleId = 'odd' | 'even';

export interface CourseModule {
  month: string;
  title: string;
  summary: string;
  outcomes: string[];
}

export interface CourseInfo {
  id: CourseId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  ageRange: string;
  formatLabel: string;
  modules: CourseModule[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  accentVariant: 'cyan' | 'slate' | 'deep';
  bio: string;
  focus: string;
}

export interface ScheduleOption {
  id: ScheduleId;
  title: string;
  days: string[];
  slots: string[];
  note: string;
}

export interface AdviceRecord {
  id: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface EnrollmentRecord {
  id: string;
  studentName: string;
  age: string;
  contact: string;
  courses: CourseId[];
  schedule: ScheduleId;
  months: number;
  monthlyTotal: number;
  grandTotal: number;
  createdAt: string;
}

export const MONTHLY_TUITION_UZS = 350000;

export const HERO_IMAGE = '/src/assets/images/hero_campus_ayti_1798549876459.jpg';

export const COURSES: CourseInfo[] = [
  {
    id: 'robotics',
    index: '01',
    title: 'Robototexnika',
    subtitle: 'Sensorlar, sxemalar va amaliy muhandislik',
    description:
      'O‘quvchilar elektron komponentlar bilan bevosita ishlab, mikrokontrollerlarni dasturlaydi va o‘z qo‘li bilan harakatlanuvchi hamda atrof-muhitni sezadigan qurilmalar yig‘adi.',
    image: '/src/assets/images/course_robotics_1798549876743.jpg',
    imageAlt: 'Robototexnika laboratoriya stolidagi mikrokontroller, sensor va servo motorlar',
    ageRange: '9–17 yosh',
    formatLabel: 'Amaliy laboratoriya',
    modules: [
      {
        month: '1-oy',
        title: 'Elektronika va sxemalar asoslari',
        summary: 'Elektr zanjir, xavfsizlik qoidalari va maket platasida birinchi sxemalarni yig‘ish.',
        outcomes: ['LED, rezistor va tugmalar bilan ishlash', 'Maket platasida to‘g‘ri ulash', 'O‘lchash asboblaridan foydalanish'],
      },
      {
        month: '2-oy',
        title: 'Sensorlar va mikrokontrollerlar',
        summary: 'Masofa, yorug‘lik va harakat datchiklarini mikrokontrollerga ulash hamda mantiq yozish.',
        outcomes: ['Ultrasonik masofa o‘lchagich', 'Servo motorlarni boshqarish', 'Avtomatik yoritish va signal tizimlari'],
      },
      {
        month: '3-oy',
        title: 'Avtonom robot va himoya loyihasi',
        summary: 'To‘siqlarni chetlab o‘tuvchi kichik robot yasash va ota-onalar oldida taqdimot.',
        outcomes: ['Shassi va motor drayver yig‘ish', 'Algoritm asosida mustaqil harakat', 'Tayyor loyiha himoyasi'],
      },
    ],
  },
  {
    id: 'programming',
    index: '02',
    title: 'Boshlang‘ich dasturlash',
    subtitle: 'Mantiq, algoritmlar va birinchi real loyihalar',
    description:
      'Noldan boshlovchilar uchun tuzilgan bosqichma-bosqich dastur: algoritmik fikrlash, vizual mantiq, veb-sahifa asoslari va portfolioga qo‘yiladigan shaxsiy loyihalar.',
    image: '/src/assets/images/course_programming_1798549877417.jpg',
    imageAlt: 'Dasturlash mashg‘ulot stolidagi noutbuk va blok-sxema daftar',
    ageRange: '8–17 yosh',
    formatLabel: 'Kompyuter amaliyoti',
    modules: [
      {
        month: '1-oy',
        title: 'Mantiq va algoritmlar',
        summary: 'Muammoni qismlarga bo‘lish, blok-sxemalar tuzish va shartli fikrlash ko‘nikmalari.',
        outcomes: ['Ketma-ketlik, shart va sikllar', 'Blok-sxema orqali yechim qurish', 'Kichik mantiqiy o‘yinlar'],
      },
      {
        month: '2-oy',
        title: 'Vizual va veb-dasturlash asoslari',
        summary: 'Brauzerda ishlaydigan zamonaviy sahifalar yaratish va interaktiv elementlar qo‘shish.',
        outcomes: ['HTML tuzilishi va CSS dizayn', 'Rang, shrift va moslashuvchan joylashuv', 'Interaktiv tugmalar va formalar'],
      },
      {
        month: '3-oy',
        title: 'Birinchi real loyiha va taqdimot',
        summary: 'O‘quvchining o‘z g‘oyasiga asoslangan mini-sayt yoki interaktiv dasturni yakunlash.',
        outcomes: ['G‘oyadan tayyor mahsulotgacha', 'Xatolarni topish va tuzatish', 'Yakuniy loyiha namoyishi'],
      },
    ],
  },
];

export const SCHEDULE_OPTIONS: ScheduleOption[] = [
  {
    id: 'odd',
    title: 'Toq kunlar guruhi',
    days: ['Dushanba', 'Chorshanba', 'Juma'],
    slots: ['09:30 – 11:30', '14:00 – 16:00', '16:30 – 18:30'],
    note: 'Har yakshanba kuni qo‘shimcha bonus amaliyot va loyiha ishi mavjud.',
  },
  {
    id: 'even',
    title: 'Juft kunlar guruhi',
    days: ['Seshanba', 'Payshanba', 'Shanba'],
    slots: ['09:30 – 11:30', '14:00 – 16:00', '16:30 – 18:30'],
    note: 'Har yakshanba kuni qo‘shimcha bonus amaliyot va loyiha ishi mavjud.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'nursaid',
    name: 'Nursaid',
    role: 'Direktor',
    initials: 'N',
    accentVariant: 'cyan',
    bio: 'Akademiya strategiyasi, ta’lim sifati va o‘quvchilar natijalariga mas’ul. Ota-onalar hamda yoshlarning har bir taklifini shaxsan ko‘rib chiqadi.',
    focus: 'Boshqaruv va ta’lim sifati',
  },
  {
    id: 'ruxshona',
    name: 'Ruxshona',
    role: 'Xodim / Ustoz',
    initials: 'R',
    accentVariant: 'slate',
    bio: 'Boshlang‘ich dasturlash va mantiqiy fikrlash darslarini olib boradi. Murakkab mavzularni sodda misollar bilan tushuntirib, har bir o‘quvchiga individual yondashadi.',
    focus: 'Dasturlash va mantiq asoslari',
  },
  {
    id: 'javlonbek',
    name: 'Javlonbek',
    role: 'Xodim / Ustoz',
    initials: 'J',
    accentVariant: 'deep',
    bio: 'Robototexnika amaliyoti, sxemalar yig‘ish va muhandislik loyihalariga rahbarlik qiladi. Yakshanba kungi laboratoriya mashg‘ulotlarida jamoaviy loyihalarni yo‘naltiradi.',
    focus: 'Robototexnika va amaliyot',
  },
];

export const ADVICE_TOPICS = [
  'Yangi kurs g‘oyasi',
  'Dars jadvali va vaqtlar',
  'Jihozlar va laboratoriya',
  'Musobaqa va tadbirlar',
  'Boshqa taklif',
] as const;

export const ACADEMY_LOCATION = {
  region: 'Andijon viloyati',
  district: 'Oltinko‘l tumani',
  landmark: 'Markaziy pochta yaqinida',
  hoursMain: 'Dushanba – Shanba: 09:00 – 19:00',
  hoursSunday: 'Yakshanba: Bonus amaliyot va laboratoriya kuni',
};

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

export function buildAdviceShareText(record: {
  name: string;
  contact: string;
  topic: string;
  message: string;
}): string {
  return [
    'CAMPUS AYTI — Direktor Nursaidga maslahat',
    `Mavzu: ${record.topic}`,
    `Yuboruvchi: ${record.name}`,
    `Aloqa: ${record.contact}`,
    '',
    'Taklif:',
    record.message,
  ].join('\n');
}

export function buildEnrollmentShareText(record: {
  studentName: string;
  age: string;
  contact: string;
  courses: CourseId[];
  schedule: ScheduleId;
  months: number;
  monthlyTotal: number;
  grandTotal: number;
}): string {
  const courseNames = record.courses
    .map((id) => COURSES.find((c) => c.id === id)?.title ?? id)
    .join(', ');
  const scheduleTitle =
    SCHEDULE_OPTIONS.find((s) => s.id === record.schedule)?.title ?? record.schedule;

  return [
    'CAMPUS AYTI — Kursga yozilish arizasi',
    `O‘quvchi: ${record.studentName} (${record.age} yosh)`,
    `Aloqa: ${record.contact}`,
    `Tanlangan kurs: ${courseNames}`,
    `Jadval: ${scheduleTitle} (+ Yakshanba bonus)`,
    `Davomiylik: ${record.months} oy`,
    `Oylik to‘lov: ${formatUZS(record.monthlyTotal)}`,
    `Jami hisob: ${formatUZS(record.grandTotal)}`,
  ].join('\n');
}

export function getTelegramShareUrl(text: string): string {
  return `https://t.me/share/url?text=${encodeURIComponent(text)}`;
}
