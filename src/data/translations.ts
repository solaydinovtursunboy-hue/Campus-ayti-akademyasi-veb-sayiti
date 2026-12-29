import type { CourseId, Language, ScheduleId, SkillLevel } from './types';

export interface LocalizedCourseModule {
  month: string;
  title: string;
  summary: string;
  outcomes: string[];
}

export interface TranslationSchema {
  nav: {
    home: string;
    courses: string;
    youtube: string;
    team: string;
    advice: string;
    login: string;
    greetingPrefix: string;
    adviceCta: string;
    enrollCta: string;
    toLight: string;
    toDark: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    headlineBefore: string;
    headlineAfter: string;
    description: string;
    enrollCta: string;
    adviceCta: string;
    mediaKicker: string;
    mediaTitle: string;
    mediaCount: string;
    statPriceLabel: string;
    statPriceValue: string;
    statPriceDesc: string;
    statScheduleLabel: string;
    statScheduleValue: string;
    statScheduleDesc: string;
    statTracksLabel: string;
    statTracksValue: string;
    statTracksDesc: string;
  };
  courses: {
    kicker: string;
    heading: string;
    subheading: string;
    monthlyLabel: string;
    perMonth: string;
    enrollButton: string;
    scheduleKicker: string;
    scheduleHeading: string;
    schedulePerks: string[];
    chooseDays: string;
    oddShort: string;
    evenShort: string;
    oddTitle: string;
    evenTitle: string;
    oddDays: string[];
    evenDays: string[];
    mainDaysLabel: string;
    bonusDayLabel: string;
    bonusDayValue: string;
    shiftsLabel: string;
    shiftDuration: string;
    scheduleNote: string;
    scheduleCta: string;
    items: Record<
      CourseId,
      {
        title: string;
        subtitle: string;
        description: string;
        ageRange: string;
        formatLabel: string;
        modules: LocalizedCourseModule[];
      }
    >;
  };
  miniLab: {
    kicker: string;
    heading: string;
    subheading: string;
    roboticsTitle: string;
    radarTab: string;
    servoTab: string;
    ledTab: string;
    radarAlert: string;
    radarScanning: string;
    radarDistanceLabel: string;
    radarSliderLabel: string;
    servoAnglePrefix: string;
    servoStateLabel: string;
    servoDesc: string;
    ledStatus: string;
    ledCode: string;
    codingTitle: string;
    liveTag: string;
    greetingTab: string;
    counterTab: string;
    greetingPrefix: string;
    greetingSub: string;
    greetingPlaceholder: string;
    colorBtn: string;
    counterLabel: string;
    counterAdd: string;
  };
  matcher: {
    kicker: string;
    heading: string;
    reset: string;
    step1Prompt: string;
    step2Prompt: string;
    back: string;
    interestOptions: {
      hardware: { title: string; desc: string };
      software: { title: string; desc: string };
      both: { title: string; desc: string };
    };
    styleOptions: {
      hands: { title: string; desc: string };
      screen: { title: string; desc: string };
    };
    recKicker: string;
    recReasons: Record<CourseId, string>;
    recMeta: string;
    recCta: string;
  };
  youtube: {
    kicker: string;
    heading: string;
    subheading: string;
    tabs: { all: string; robotics: string; programming: string };
    instructorPrefix: string;
    watchLabel: string;
    openYoutube: string;
    chaptersLabel: string;
    offlineNote: string;
    closeAria: string;
    lessons: Record<
      string,
      {
        title: string;
        summary: string;
        chapters: { time: string; label: string }[];
      }
    >;
  };
  team: {
    kicker: string;
    heading: string;
    subheading: string;
    focusLabel: string;
    leadershipAria: string;
    members: {
      nursaid: { role: string; focus: string; bio: string };
      ruxshona: { role: string; focus: string; bio: string };
      javlonbek: { role: string; focus: string; bio: string };
    };
  };
  advice: {
    kicker: string;
    heading: string;
    subheading: string;
    recipientBadge: string;
    cta: string;
    topicsTitle: string;
    topicsSubtitle: string;
    recentTitle: string;
    topics: string[];
    modalTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    topicLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    cancel: string;
    submit: string;
    envelopeLabel: string;
    recipientLine: string;
    staffLine: string;
    fromLabel: string;
    contactShort: string;
    textLabel: string;
    notEntered: string;
    previewPlaceholder: string;
    copy: string;
    copied: string;
    telegram: string;
    footerNote: string;
    successTitle: string;
    successText: (name: string) => string;
    writeAnother: string;
    errors: {
      name: string;
      contact: string;
      message: string;
    };
    shareHeader: string;
    shareTopic: string;
    shareSender: string;
    shareContact: string;
    shareBody: string;
  };
  location: {
    kicker: string;
    heading: string;
    subheading: string;
    addressLabel: string;
    addressValue: string;
    landmarkValue: string;
    hoursLabel: string;
    hoursMain: string;
    hoursSunday: string;
    monthlyLabel: string;
    monthlyNote: string;
    cta: string;
    mapTitle: string;
    mapHint: string;
    landmarks: {
      campus: { btn: string; title: string; detail: string };
      post: { btn: string; title: string; detail: string };
      center: { btn: string; title: string; detail: string };
    };
    svgPost: string;
    svgStreet: string;
    svgSub: string;
  };
  profile: {
    title: string;
    subtitle: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    genderLabel: string;
    male: string;
    female: string;
    skip: string;
    save: string;
    logout: string;
    editTitle: string;
    errors: {
      firstName: string;
      lastName: string;
    };
  };
  enroll: {
    title: string;
    subtitle: string;
    selectCourseLabel: string;
    skillLabel: string;
    skills: Record<SkillLevel, { title: string; desc: string }>;
    scheduleLabel: string;
    durationLabel: string;
    monthsUnit: (m: number) => string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    genderLabel: string;
    ageLabel: string;
    contactLabel: string;
    contactPlaceholder: string;
    cancel: string;
    submit: string;
    summaryKicker: string;
    summaryTitle: string;
    summaryCourses: string;
    summarySkill: string;
    summarySchedule: string;
    summarySunday: string;
    summarySundayVal: string;
    summaryDuration: string;
    summaryMonthly: string;
    summaryTotal: (m: number) => string;
    summaryNote: string;
    successTitle: string;
    successBody: (name: string, fee: string) => string;
    copy: string;
    copied: string;
    telegram: string;
    newApplication: string;
    errors: {
      courses: string;
      firstName: string;
      lastName: string;
      age: string;
      contact: string;
    };
    shareHeader: string;
    shareStudent: string;
    shareGender: string;
    shareContact: string;
    shareCourses: string;
    shareSkill: string;
    shareSchedule: string;
    shareDuration: string;
    shareMonthly: string;
    shareTotal: string;
  };
  footer: {
    description: string;
    sectionsTitle: string;
    teamTitle: string;
    copyright: (year: number) => string;
    regionLine: string;
  };
}

export const LANGUAGE_META: { code: Language; short: string; label: string; flag: string }[] = [
  { code: 'uz', short: 'UZ', label: 'O‘zbekcha', flag: '🇺🇿' },
  { code: 'ru', short: 'RU', label: 'Русский', flag: '🇷🇺' },
  { code: 'en', short: 'EN', label: 'English', flag: '🇬🇧' },
];

export const translations: Record<Language, TranslationSchema> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      courses: 'Kurslar',
      youtube: 'YouTube Darsliklar',
      team: 'Jamoa',
      advice: 'Maslahat',
      login: 'Kirish',
      greetingPrefix: 'Salom',
      adviceCta: 'Maslahat berish',
      enrollCta: 'Kursga yozilish',
      toLight: 'Yorug‘ rejimga o‘tish',
      toDark: 'Tungi rejimga o‘tish',
      openMenu: 'Menyuni ochish',
      closeMenu: 'Menyuni yopish',
      languageLabel: 'Tilni tanlash',
    },
    hero: {
      badge: 'Andijon viloyati · Oltinko‘l tumani · Markaziy pochta yaqinida',
      headlineBefore: 'Kelajak kasblarini ',
      headlineAfter: ' bilan egallang',
      description:
        'O‘quvchilar uchun amaliy robototexnika va boshlang‘ich dasturlash akademiyasi. Real sxemalar yig‘ing, zamonaviy algoritmlarni o‘rganing va o‘z loyihangizni yarating.',
      enrollCta: 'Kursga yozilish',
      adviceCta: 'Maslahat berish',
      mediaKicker: 'Zamonaviy amaliy muhit',
      mediaTitle: 'Oltinko‘l markaziy pochta yaqinida',
      mediaCount: '2 yo‘nalish',
      statPriceLabel: 'Oylik to‘lov',
      statPriceValue: "350 000 so'm / oy",
      statPriceDesc: 'Shaffof narx — barcha amaliy mashg‘ulotlar kiritilgan',
      statScheduleLabel: 'Haftalik jadval',
      statScheduleValue: 'Haftada 3 kun + Yakshanba qo‘shimcha dars',
      statScheduleDesc: 'Toq yoki juft kunlar va yakshanba laboratoriya kuni',
      statTracksLabel: 'Yo‘nalishlar',
      statTracksValue: 'Robototexnika & Dasturlash',
      statTracksDesc: 'Sensorlar, sxemalar, algoritmlar va ilk veb-loyihalar',
    },
    courses: {
      kicker: 'Ta’lim yo‘nalishlari',
      heading: 'Amaliy natijaga yo‘naltirilgan ikkita asosiy kurs',
      subheading:
        'Bento-grid formatidagi o‘quv dasturi: nazariyadan ko‘ra ko‘proq sxema yig‘ish, kod yozish va loyiha taqdimotlari.',
      monthlyLabel: 'Oylik to‘lov',
      perMonth: '/ oy',
      enrollButton: 'Yozilish',
      scheduleKicker: 'Narx va haftalik tartib',
      scheduleHeading: 'Har ikkala kurs uchun yagona narx',
      schedulePerks: [
        'Haftada 3 kun asosiy amaliy mashg‘ulotlar',
        'Yakshanba kuni qo‘shimcha bonus amaliyot va loyiha ishi',
        'Barcha o‘quv materiallari va taqdimotlar kiritilgan',
      ],
      chooseDays: 'Qulay guruh kunlarini tanlang',
      oddShort: 'Toq kunlar',
      evenShort: 'Juft kunlar',
      oddTitle: 'Toq kunlar guruhi',
      evenTitle: 'Juft kunlar guruhi',
      oddDays: ['Dushanba', 'Chorshanba', 'Juma'],
      evenDays: ['Seshanba', 'Payshanba', 'Shanba'],
      mainDaysLabel: 'Asosiy dars kunlari',
      bonusDayLabel: 'Bonus kun',
      bonusDayValue: 'Yakshanba — qo‘shimcha amaliyot kuni',
      shiftsLabel: 'Mavjud smenalar',
      shiftDuration: '2 soat',
      scheduleNote: 'Har yakshanba kuni qo‘shimcha bonus amaliyot va loyiha ishi mavjud.',
      scheduleCta: 'Shu jadvalga yozilish',
      items: {
        robotics: {
          title: 'Robototexnika',
          subtitle: 'Sensorlar, sxemalar va amaliy muhandislik',
          description:
            'O‘quvchilar elektron komponentlar bilan bevosita ishlab, mikrokontrollerlarni dasturlaydi va o‘z qo‘li bilan harakatlanuvchi qurilmalar yig‘adi.',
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
        programming: {
          title: 'Boshlang‘ich dasturlash',
          subtitle: 'Mantiq, algoritmlar va birinchi real loyihalar',
          description:
            'Noldan boshlovchilar uchun tuzilgan dastur: algoritmik fikrlash, vizual mantiq, veb-sahifa asoslari va shaxsiy loyihalar.',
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
      },
    },
    miniLab: {
      kicker: 'Interaktiv Mini Lab',
      heading: 'Dars jarayonini shu yerning o‘zida sinab ko‘ring',
      subheading: 'Robototexnika datchiklarini boshqaring yoki boshlang‘ich dasturlash kod natijasini jonli o‘zgartiring.',
      roboticsTitle: 'Robototexnika simulyatori',
      radarTab: 'Ultrasonik Radar',
      servoTab: 'Servo Sweep',
      ledTab: 'LED Alert',
      radarAlert: 'Yaqin to‘siq aniqlandi',
      radarScanning: 'Skanerlash faol',
      radarDistanceLabel: 'O‘lchangan masofa',
      radarSliderLabel: 'To‘siqni siljiting',
      servoAnglePrefix: 'Burchak',
      servoStateLabel: 'Servo motor holati',
      servoDesc: 'Avtomatik 0° — 180° oralig‘ida burilish silliq boshqarilmoqda.',
      ledStatus: '3 kanal signal faol',
      ledCode: 'digitalWrite(PIN, HIGH / LOW) · 360ms sikl',
      codingTitle: 'Dasturlash jonli oynasi',
      liveTag: 'Jonli',
      greetingTab: 'Greeting Card',
      counterTab: 'Counter',
      greetingPrefix: 'Salom',
      greetingSub: 'Sizning birinchi interaktiv veb-kardingiz tayyor.',
      greetingPlaceholder: 'Ismingizni yozing...',
      colorBtn: 'Rang',
      counterLabel: 'Hozirgi qiymat',
      counterAdd: 'Qo‘shish',
    },
    matcher: {
      kicker: '2-qadamli kurs tanlovchi',
      heading: 'Qaysi kurs sizga ko‘proq mos keladi?',
      reset: 'Qaytadan',
      step1Prompt: '1-qadam: O‘quvchini nima ko‘proq qiziqtiradi?',
      step2Prompt: '2-qadam: Qaysi mashg‘ulot uslubi qulayroq?',
      back: '← Oldingi savolga qaytish',
      interestOptions: {
        hardware: { title: 'Qurilmalar va sensorlar', desc: 'Sxema yig‘ish va robot boshqarish' },
        software: { title: 'Kod va veb-sahifalar', desc: 'Mantiq, o‘yinlar va birinchi dasturlar' },
        both: { title: 'Ikkalasini sinash', desc: 'Mos yo‘nalishni birga aniqlaymiz' },
      },
      styleOptions: {
        hands: { title: 'Qo‘lda yasash va sinash', desc: 'Haqiqiy detallar, simlar va harakatlanuvchi mexanizmlar bilan ishlash.' },
        screen: { title: 'Kompyuterda kod yozish', desc: 'Ekranda algoritm tuzish, sahifa dizayni va dasturlar yaratish.' },
      },
      recKicker: 'Sizga tavsiya etilgan kurs',
      recReasons: {
        robotics: 'Sensorlar, sxemalar va mikrokontrollerlar yordamida amaliy muhandislik loyihalarini yig‘ish aynan sizning tanlovingizga mos.',
        programming: 'Mantiqiy fikrlash, algoritmlar va birinchi real veb-loyihalarni yaratish orqali IT olamiga kuchli start olasiz.',
      },
      recMeta: "350 000 so'm / oy · Haftada 3 kun + Yakshanba qo‘shimcha dars",
      recCta: 'Shu kursga yozilish',
    },
    youtube: {
      kicker: 'Bepul video kutubxona',
      heading: 'YouTube darsliklar',
      subheading: 'Darslardan tashqari uyda ham mustaqil takrorlash uchun tanlangan qisqa va tushunarli video qo‘llanmalar.',
      tabs: { all: 'Barchasi', robotics: 'Robototexnika', programming: 'Dasturlash' },
      instructorPrefix: 'Ustoz',
      watchLabel: 'Ko‘rish →',
      openYoutube: 'YouTube’da ochish',
      chaptersLabel: 'Dars bo‘limlari',
      offlineNote: 'Dars ko‘rinishi (oflayn rejim). Haqiqiy YouTube havola kiritilganda video shu yerda to‘g‘ridan-to‘g‘ri ijro etiladi.',
      closeAria: 'Videoni yopish',
      lessons: {
        'lesson-led': {
          title: 'Arduino va LED chiroqlar bilan ilk sxema yig‘ish',
          summary: 'Maket platasi (breadboard), rezistor va LED ulanish qoidalarini noldan o‘rganib, birinchi miltillovchi elektron zanjirni ishga tushiramiz.',
          chapters: [
            { time: '00:00', label: 'Kerakli qismlar va xavfsizlik' },
            { time: '03:20', label: 'Breadboard va LED ulash tartibi' },
            { time: '07:45', label: 'Birinchi boshqaruv kodini yuklash' },
          ],
        },
        'lesson-logic': {
          title: 'Algoritmlar va blok-sxemalar: dasturlash mantig‘i',
          summary: 'Har qanday murakkab vazifani oddiy qadamlarga bo‘lish, shart va takrorlanish (sikl) tushunchalarini real misollarda tushuntiramiz.',
          chapters: [
            { time: '00:00', label: 'Algoritm nima?' },
            { time: '05:10', label: 'Blok-sxema belgilarini o‘qish' },
            { time: '10:30', label: 'Kichik mantiqiy masala yechimi' },
          ],
        },
        'lesson-ultrasonic': {
          title: 'Ultrasonik sensor yordamida to‘siqni sezuvchi robot',
          summary: 'Masofa datchigi qanday ishlashini amalda ko‘rsatamiz va kichik robot mashinani to‘siqqa yaqinlashganda buriladigan qilamiz.',
          chapters: [
            { time: '00:00', label: 'Ultrasonik sensor ishlash prinsipi' },
            { time: '06:25', label: 'Datchikni robot shassisiga ulash' },
            { time: '12:50', label: 'Test maydonchasida sinov' },
          ],
        },
        'lesson-web': {
          title: 'Birinchi zamonaviy veb-sahifani yaratish (HTML & CSS)',
          summary: 'Noldan chiroyli sahifa tuzilishini, ranglar muvozanatini va telefon ekranlariga moslashuvchan kartochkalar yasashni ko‘rib chiqamiz.',
          chapters: [
            { time: '00:00', label: 'Loyiha fayllarini tayyorlash' },
            { time: '08:00', label: 'Sarlavha va kartochka bloklari' },
            { time: '15:10', label: 'Rang, shrift va mobil moslashuv' },
          ],
        },
      },
    },
    team: {
      kicker: 'Bizning jamoa',
      heading: 'O‘quvchilar bilan birga ishlaydigan ustozlar',
      subheading: 'Har bir guruh kichik tarkibda yuritiladi, shuning uchun ustozlar har bir ishtirokchiga alohida e’tibor beradi.',
      focusLabel: 'Yo‘nalish',
      leadershipAria: 'Rahbariyat',
      members: {
        nursaid: {
          role: 'Direktor',
          focus: 'Boshqaruv va ta’lim sifati',
          bio: 'Akademiya strategiyasi, ta’lim sifati va o‘quvchilar natijalariga mas’ul. Ota-onalar hamda yoshlarning har bir taklifini shaxsan ko‘rib chiqadi.',
        },
        ruxshona: {
          role: 'Xodim / Ustoz',
          focus: 'Dasturlash va mantiq asoslari',
          bio: 'Boshlang‘ich dasturlash va mantiqiy fikrlash darslarini olib boradi. Murakkab mavzularni sodda misollar bilan tushuntirib, har bir o‘quvchiga individual yondashadi.',
        },
        javlonbek: {
          role: 'Xodim / Ustoz',
          focus: 'Robototexnika va amaliyot',
          bio: 'Robototexnika amaliyoti, sxemalar yig‘ish va muhandislik loyihalariga rahbarlik qiladi. Yakshanba kungi laboratoriya mashg‘ulotlarida jamoaviy loyihalarni yo‘naltiradi.',
        },
      },
    },
    advice: {
      kicker: 'Ochiq muloqot',
      heading: 'Akademiyani yaxshilash bo‘yicha maslahatingiz bormi?',
      subheading: 'Yangi kurs ochish, dars vaqtlarini qulaylashtirish, laboratoriya jihozlari yoki o‘quvchilar uchun musobaqalar haqidagi har bir g‘oyani qabul qilamiz.',
      recipientBadge: 'Direktor Nursaidga yuboriladi',
      cta: 'Maslahat yozish',
      topicsTitle: 'Mavzuni tanlab darhol boshlang',
      topicsSubtitle: 'Tanlangan mavzu maslahat oynasida avtomatik belgilanadi.',
      recentTitle: 'Shu brauzerda tayyorlangan so‘nggi maslahatlaringiz',
      topics: [
        'Yangi kurs g‘oyasi',
        'Dars jadvali va vaqtlar',
        'Jihozlar va laboratoriya',
        'Musobaqa va tadbirlar',
        'Boshqa taklif',
      ],
      modalTitle: 'Maslahat va taklif yuborish',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Azizbek',
      contactLabel: 'Telefon yoki Telegram',
      contactPlaceholder: '+998 90 123 45 67',
      topicLabel: 'Mavzu',
      messageLabel: 'Maslahat yoki taklifingiz',
      messagePlaceholder: 'Masalan: Yakshanba kunlari o‘quvchilar uchun kichik robototexnika bellashuvi tashkil qilsangiz...',
      cancel: 'Bekor qilish',
      submit: 'Taklifni tayyorlash',
      envelopeLabel: 'Jonli konvert ko‘rinishi',
      recipientLine: 'Nursaid — Direktor',
      staffLine: 'Jamoa: Ruxshona, Javlonbek',
      fromLabel: 'Kimdan',
      contactShort: 'Aloqa',
      textLabel: 'Taklif matni',
      notEntered: 'Kiritilmagan',
      previewPlaceholder: 'Chap tomonga yozganingiz sari direktor Nursaidga mo‘ljallangan konvert shu yerda jonli yangilanadi.',
      copy: 'Nusxalash',
      copied: 'Nusxalandi',
      telegram: 'Telegramda yuborish',
      footerNote: 'CAMPUS AYTI · Ruxshona va Javlonbek bilan hamkorlikda ko‘rib chiqiladi.',
      successTitle: 'Maslahatingiz tayyorlandi',
      successText: (name) => `Rahmat, ${name}! Xabar Direktor Nursaidga yuborish uchun shakllantirildi va shu brauzeringizda saqlandi.`,
      writeAnother: 'Yana taklif yozish',
      errors: {
        name: 'Ismingizni kamida 2 ta harf bilan kiriting.',
        contact: 'Telefon raqam yoki Telegram username kiriting.',
        message: 'Taklif yoki fikringizni batafsilroq yozing (kamida 10 ta belgi).',
      },
      shareHeader: 'CAMPUS AYTI — Direktor Nursaidga maslahat',
      shareTopic: 'Mavzu',
      shareSender: 'Yuboruvchi',
      shareContact: 'Aloqa',
      shareBody: 'Taklif',
    },
    location: {
      kicker: 'Manzil va qabul',
      heading: 'Oltinko‘l tumani, markaziy pochta yaqinida',
      subheading: 'Dars xonalarimizga tashrif buyurib, ustozlar bilan tanishishingiz va o‘zingizga mos guruhga yozilishingiz mumkin.',
      addressLabel: 'Joylashuv',
      addressValue: 'Oltinko‘l tumani, Andijon viloyati',
      landmarkValue: 'Markaziy pochta yaqinida',
      hoursLabel: 'Ish vaqti',
      hoursMain: 'Dushanba – Shanba: 09:00 – 19:00',
      hoursSunday: 'Yakshanba: Bonus amaliyot va laboratoriya kuni',
      monthlyLabel: 'Oylik o‘qish to‘lovi',
      monthlyNote: 'Haftada 3 kun asosiy darslar + Yakshanba qo‘shimcha amaliyot.',
      cta: 'Kursga yozilish va hisoblash',
      mapTitle: 'Mo‘ljal sxemasi — Oltinko‘l',
      mapHint: 'Nuqtalarni bosib ma’lumot oling',
      landmarks: {
        campus: {
          btn: 'Akademiya',
          title: 'CAMPUS AYTI akademiyasi',
          detail: 'Oltinko‘l tumani markaziy pochtasi yaqinida, asosiy yo‘ldan piyoda qisqa masofada.',
        },
        post: {
          btn: 'Pochta',
          title: 'Markaziy pochta binosi',
          detail: 'Asosiy mo‘ljal. Pochtadan ko‘chaga chiqqanda akademiyaga yo‘l qulay ko‘rinadi.',
        },
        center: {
          btn: 'Ko‘cha',
          title: 'Oltinko‘l markaziy ko‘chasi',
          detail: 'Jamoat transporti va avtomobillar uchun qulay yetib kelish va to‘xtash imkoniyati.',
        },
      },
      svgPost: 'Markaziy pochta',
      svgStreet: 'Asosiy ko‘cha',
      svgSub: 'Akademiya binosi',
    },
    profile: {
      title: 'Profilga kirish',
      subtitle: 'Ma’lumotlaringiz kursga yozilish va maslahat yuborishda avtomatik to‘ldiriladi.',
      firstNameLabel: 'Ism',
      firstNamePlaceholder: 'Masalan: Azizbek',
      lastNameLabel: 'Familiya',
      lastNamePlaceholder: 'Masalan: Karimov',
      genderLabel: 'Jinsi',
      male: 'Erkak',
      female: 'Ayol',
      skip: 'Keyinroq',
      save: 'Saqlash',
      logout: 'Chiqish',
      editTitle: 'Profilni tahrirlash',
      errors: {
        firstName: 'Ismingizni kiriting (kamida 2 ta harf).',
        lastName: 'Familiyangizni kiriting (kamida 2 ta harf).',
      },
    },
    enroll: {
      title: 'Kursga yozilish',
      subtitle: 'CAMPUS AYTI · Oltinko‘l markaziy pochta yaqinida',
      selectCourseLabel: 'Kursni tanlang (biri yoki ikkalasi)',
      skillLabel: 'Bilim darajasi',
      skills: {
        beginner: { title: 'Boshlang‘ich', desc: 'Noldan boshlayman' },
        intermediate: { title: 'O‘rta', desc: 'Asosiy tushunchalar bor' },
        advanced: { title: 'Tajribali', desc: 'Amaliy loyihalar qilganman' },
      },
      scheduleLabel: 'Guruh kunlari',
      durationLabel: 'Hisoblash davri',
      monthsUnit: (m) => `${m} oy`,
      firstNameLabel: 'Ism',
      firstNamePlaceholder: 'Jasurbek',
      lastNameLabel: 'Familiya',
      lastNamePlaceholder: 'Alimov',
      genderLabel: 'Jinsi',
      ageLabel: 'Yoshi',
      contactLabel: 'Telefon yoki Telegram',
      contactPlaceholder: '+998 90 123 45 67',
      cancel: 'Bekor qilish',
      submit: 'Arizani rasmiylashtirish',
      summaryKicker: 'Yakuniy xulosa',
      summaryTitle: 'Tanlangan reja',
      summaryCourses: 'Kurs',
      summarySkill: 'Bilim darajasi',
      summarySchedule: 'Jadval',
      summarySunday: 'Yakshanba bonus',
      summarySundayVal: 'Bepul kiritilgan',
      summaryDuration: 'Davomiylik',
      summaryMonthly: 'Oylik to‘lov',
      summaryTotal: (m) => `Jami (${m} oy)`,
      summaryNote: 'To‘lov akademiyada ro‘yxatdan o‘tish vaqtida tasdiqlanadi. Arizangizni nusxalab yoki Telegram orqali yuborishingiz mumkin.',
      successTitle: 'Ariza tayyorlandi',
      successBody: (name, fee) => `${name} uchun oylik to‘lov ${fee}. Quyidagi xabarni nusxalab yoki Telegram orqali ma’muriyatga yuboring.`,
      copy: 'Arizani nusxalash',
      copied: 'Nusxalandi',
      telegram: 'Telegramda yuborish',
      newApplication: 'Yangi ariza',
      errors: {
        courses: 'Kamida bitta kursni tanlang.',
        firstName: 'Ismni kiriting.',
        lastName: 'Familiyani kiriting.',
        age: 'Yoshni to‘g‘ri kiriting (6–60).',
        contact: 'Telefon raqam yoki Telegram username kiriting.',
      },
      shareHeader: 'CAMPUS AYTI — Kursga yozilish arizasi',
      shareStudent: 'O‘quvchi',
      shareGender: 'Jinsi',
      shareContact: 'Aloqa',
      shareCourses: 'Tanlangan kurs',
      shareSkill: 'Bilim darajasi',
      shareSchedule: 'Jadval',
      shareDuration: 'Davomiylik',
      shareMonthly: 'Oylik to‘lov',
      shareTotal: 'Jami hisob',
    },
    footer: {
      description: 'Andijon viloyati, Oltinko‘l tumani. Markaziy pochta yaqinida. Robototexnika va boshlang‘ich dasturlash akademiyasi.',
      sectionsTitle: 'Bo‘limlar',
      teamTitle: 'Jamoa',
      copyright: (year) => `© ${year} CAMPUS AYTI. Barcha huquqlar himoyalangan.`,
      regionLine: 'Andijon viloyati · Oltinko‘l tumani',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      courses: 'Курсы',
      youtube: 'YouTube Уроки',
      team: 'Команда',
      advice: 'Совет',
      login: 'Войти',
      greetingPrefix: 'Привет',
      adviceCta: 'Дать совет',
      enrollCta: 'Записаться',
      toLight: 'Светлая тема',
      toDark: 'Тёмная тема',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      languageLabel: 'Выбор языка',
    },
    hero: {
      badge: 'Андижанская область · Алтынкульский район · Возле центральной почты',
      headlineBefore: 'Освойте профессии будущего с ',
      headlineAfter: '',
      description:
        'Практическая академия робототехники и начального программирования для школьников и подростков. Собирайте схемы, изучайте алгоритмы и создавайте реальные проекты.',
      enrollCta: 'Записаться на курс',
      adviceCta: 'Дать совет',
      mediaKicker: 'Современная практика',
      mediaTitle: 'Возле центральной почты Алтынкуля',
      mediaCount: '2 направления',
      statPriceLabel: 'Оплата в месяц',
      statPriceValue: "350 000 сум / мес",
      statPriceDesc: 'Прозрачная цена — все практические занятия включены',
      statScheduleLabel: 'График занятий',
      statScheduleValue: '3 дня в неделю + Воскресенье (бонус)',
      statScheduleDesc: 'Чётные или нечётные дни и воскресная лаборатория',
      statTracksLabel: 'Направления',
      statTracksValue: 'Робототехника и Программирование',
      statTracksDesc: 'Сенсоры, схемы, алгоритмы и первые веб-проекты',
    },
    courses: {
      kicker: 'Направления обучения',
      heading: 'Два основных курса с фокусом на практику',
      subheading:
        'Учебная программа в формате бенто: максимум сборки схем, написания кода и защиты собственных проектов.',
      monthlyLabel: 'Оплата в месяц',
      perMonth: '/ мес',
      enrollButton: 'Записаться',
      scheduleKicker: 'Стоимость и расписание',
      scheduleHeading: 'Единая цена для обоих курсов',
      schedulePerks: [
        '3 основных практических занятия в неделю',
        'Воскресный бонусный день для практики и проектов',
        'Все учебные материалы и презентации включены',
      ],
      chooseDays: 'Выберите удобные дни',
      oddShort: 'Нечётные',
      evenShort: 'Чётные',
      oddTitle: 'Группа нечётных дней',
      evenTitle: 'Группа чётных дней',
      oddDays: ['Понедельник', 'Среда', 'Пятница'],
      evenDays: ['Вторник', 'Четверг', 'Суббота'],
      mainDaysLabel: 'Основные дни',
      bonusDayLabel: 'Бонусный день',
      bonusDayValue: 'Воскресенье — дополнительная практика',
      shiftsLabel: 'Доступные смены',
      shiftDuration: '2 часа',
      scheduleNote: 'Каждое воскресенье проходит бесплатный бонусный практикум.',
      scheduleCta: 'Записаться на этот график',
      items: {
        robotics: {
          title: 'Робототехника',
          subtitle: 'Сенсоры, схемы и практическая инженерия',
          description:
            'Ученики работают с электронными компонентами, программируют микроконтроллеры и собирают движущиеся устройства своими руками.',
          ageRange: '9–17 лет',
          formatLabel: 'Практическая лаборатория',
          modules: [
            {
              month: '1 мес',
              title: 'Основы электроники и схем',
              summary: 'Электрические цепи, техника безопасности и первые схемы на макетной плате.',
              outcomes: ['Работа со светодиодами и резисторами', 'Правильная сборка на breadboard', 'Основы измерительных приборов'],
            },
            {
              month: '2 мес',
              title: 'Сенсоры и микроконтроллеры',
              summary: 'Подключение датчиков расстояния, света и движения к микроконтроллеру.',
              outcomes: ['Ультразвуковой дальномер', 'Управление сервоприводами', 'Автоматическое освещение и сигналы'],
            },
            {
              month: '3 мес',
              title: 'Автономный робот и защита проекта',
              summary: 'Создание робота, объезжающего препятствия, и презентация перед родителями.',
              outcomes: ['Сборка шасси и драйвера моторов', 'Автономное движение по алгоритму', 'Финальная защита проекта'],
            },
          ],
        },
        programming: {
          title: 'Начальное программирование',
          subtitle: 'Логика, алгоритмы и первые реальные проекты',
          description:
            'Пошаговая программа с нуля: алгоритмическое мышление, визуальная логика, основы веб-страниц и личные проекты.',
          ageRange: '8–17 лет',
          formatLabel: 'Компьютерная практика',
          modules: [
            {
              month: '1 мес',
              title: 'Логика и алгоритмы',
              summary: 'Разделение задач на шаги, блок-схемы и основы алгоритмического мышления.',
              outcomes: ['Условия, циклы и последовательности', 'Решение задач через блок-схемы', 'Простые логические мини-игры'],
            },
            {
              month: '2 мес',
              title: 'Визуальное и веб-программирование',
              summary: 'Создание современных страниц в браузере и добавление интерактива.',
              outcomes: ['Структура HTML и стили CSS', 'Цвета, шрифты и адаптивная вёрстка', 'Интерактивные кнопки и формы'],
            },
            {
              month: '3 мес',
              title: 'Первый реальный проект',
              summary: 'Завершение мини-сайта или интерактивного приложения по собственной идее.',
              outcomes: ['От идеи до готового продукта', 'Поиск и исправление ошибок', 'Презентация итоговой работы'],
            },
          ],
        },
      },
    },
    miniLab: {
      kicker: 'Интерактивная Мини-Лаборатория',
      heading: 'Попробуйте процесс обучения прямо сейчас',
      subheading: 'Управляйте датчиками робототехники или меняйте результат кода в реальном времени.',
      roboticsTitle: 'Симулятор робототехники',
      radarTab: 'Ультразвук Радар',
      servoTab: 'Сервопривод',
      ledTab: 'LED Сигнал',
      radarAlert: 'Близкое препятствие',
      radarScanning: 'Сканирование активно',
      radarDistanceLabel: 'Измеренная дистанция',
      radarSliderLabel: 'Двигайте препятствие',
      servoAnglePrefix: 'Угол',
      servoStateLabel: 'Положение сервопривода',
      servoDesc: 'Плавный автоматический поворот в диапазоне 0° — 180°.',
      ledStatus: '3 канала активны',
      ledCode: 'digitalWrite(PIN, HIGH / LOW) · цикл 360мс',
      codingTitle: 'Живой редактор кода',
      liveTag: 'Онлайн',
      greetingTab: 'Визитка',
      counterTab: 'Счётчик',
      greetingPrefix: 'Привет',
      greetingSub: 'Ваша первая интерактивная веб-карточка готова.',
      greetingPlaceholder: 'Введите имя...',
      colorBtn: 'Цвет',
      counterLabel: 'Текущее значение',
      counterAdd: 'Добавить',
    },
    matcher: {
      kicker: 'Подбор курса за 2 шага',
      heading: 'Какой курс подойдёт вам лучше всего?',
      reset: 'Сначала',
      step1Prompt: 'Шаг 1: Что больше всего интересует ученика?',
      step2Prompt: 'Шаг 2: Какой формат занятий удобнее?',
      back: '← Назад к первому вопросу',
      interestOptions: {
        hardware: { title: 'Устройства и сенсоры', desc: 'Сборка схем и управление роботами' },
        software: { title: 'Код и веб-страницы', desc: 'Логика, игры и первые программы' },
        both: { title: 'Попробовать оба', desc: 'Поможем выбрать оптимальное направление' },
      },
      styleOptions: {
        hands: { title: 'Собирать руками и тестировать', desc: 'Работа с реальными деталями, проводами и механизмами.' },
        screen: { title: 'Писать код на компьютере', desc: 'Алгоритмы, дизайн интерфейсов и создание программ.' },
      },
      recKicker: 'Рекомендуемый курс',
      recReasons: {
        robotics: 'Работа с датчиками, схемами и микроконтроллерами идеально соответствует вашему выбору.',
        programming: 'Логическое мышление, алгоритмы и создание первых веб-проектов дадут сильный старт в IT.',
      },
      recMeta: '350 000 сум / мес · 3 дня в неделю + Воскресенье (бонус)',
      recCta: 'Записаться на этот курс',
    },
    youtube: {
      kicker: 'Бесплатная видеотека',
      heading: 'YouTube уроки',
      subheading: 'Короткие и понятные видеоинструкции для самостоятельного повторения дома.',
      tabs: { all: 'Все', robotics: 'Робототехника', programming: 'Программирование' },
      instructorPrefix: 'Преподаватель',
      watchLabel: 'Смотреть →',
      openYoutube: 'Открыть на YouTube',
      chaptersLabel: 'Разделы урока',
      offlineNote: 'Предпросмотр урока (офлайн). При добавлении ссылки YouTube видео запустится прямо здесь.',
      closeAria: 'Закрыть видео',
      lessons: {
        'lesson-led': {
          title: 'Первая схема с Arduino и светодиодами LED',
          summary: 'Разберём правила подключения макетной платы, резистора и LED, и запустим первую мигающую цепь.',
          chapters: [
            { time: '00:00', label: 'Детали и безопасность' },
            { time: '03:20', label: 'Сборка на breadboard' },
            { time: '07:45', label: 'Загрузка первого кода' },
          ],
        },
        'lesson-logic': {
          title: 'Алгоритмы и блок-схемы: логика программирования',
          summary: 'Научимся разбивать сложные задачи на простые шаги, разберём условия и циклы на примерах.',
          chapters: [
            { time: '00:00', label: 'Что такое алгоритм?' },
            { time: '05:10', label: 'Чтение блок-схем' },
            { time: '10:30', label: 'Решение логической задачи' },
          ],
        },
        'lesson-ultrasonic': {
          title: 'Робот с ультразвуковым датчиком препятствий',
          summary: 'Покажем принцип работы датчика расстояния и научим робота объезжать препятствия.',
          chapters: [
            { time: '00:00', label: 'Принцип работы датчика' },
            { time: '06:25', label: 'Крепление к шасси робота' },
            { time: '12:50', label: 'Испытания на полигоне' },
          ],
        },
        'lesson-web': {
          title: 'Создание первой веб-страницы (HTML и CSS)',
          summary: 'Создадим структуру страницы, подберём цвета и сделаем адаптивные карточки для смартфонов.',
          chapters: [
            { time: '00:00', label: 'Подготовка файлов проекта' },
            { time: '08:00', label: 'Заголовок и карточки' },
            { time: '15:10', label: 'Стили и мобильная версия' },
          ],
        },
      },
    },
    team: {
      kicker: 'Наша команда',
      heading: 'Преподаватели, которые работают с каждым учеником',
      subheading: 'Занятия проходят в небольших группах, чтобы каждому уделить максимум внимания.',
      focusLabel: 'Специализация',
      leadershipAria: 'Руководство',
      members: {
        nursaid: {
          role: 'Директор',
          focus: 'Управление и качество обучения',
          bio: 'Отвечает за стратегию академии, качество занятий и результаты учеников. Лично рассматривает каждое предложение родителей и молодёжи.',
        },
        ruxshona: {
          role: 'Сотрудник / Преподаватель',
          focus: 'Программирование и логика',
          bio: 'Ведёт уроки начального программирования и алгоритмического мышления, просто объясняя сложные темы.',
        },
        javlonbek: {
          role: 'Сотрудник / Преподаватель',
          focus: 'Робототехника и практика',
          bio: 'Руководит практическими занятиями по робототехнике, сборке схем и воскресными командными проектами.',
        },
      },
    },
    advice: {
      kicker: 'Открытый диалог',
      heading: 'Есть совет или идея для улучшения академии?',
      subheading: 'Принимаем любые предложения по новым курсам, расписанию, оборудованию и соревнованиям.',
      recipientBadge: 'Отправляется директору Нурсаиду',
      cta: 'Написать совет',
      topicsTitle: 'Выберите тему и начните',
      topicsSubtitle: 'Выбранная тема автоматически подставится в форму.',
      recentTitle: 'Ваши последние советы в этом браузере',
      topics: [
        'Идея нового курса',
        'Расписание и время уроков',
        'Оборудование и лаборатория',
        'Соревнования и события',
        'Другое предложение',
      ],
      modalTitle: 'Отправить совет или предложение',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Азизбек',
      contactLabel: 'Телефон или Telegram',
      contactPlaceholder: '+998 90 123 45 67',
      topicLabel: 'Тема',
      messageLabel: 'Ваш совет или идея',
      messagePlaceholder: 'Например: Было бы здорово проводить мини-турнир по робототехнике по воскресеньям...',
      cancel: 'Отмена',
      submit: 'Подготовить сообщение',
      envelopeLabel: 'Живой предпросмотр конверта',
      recipientLine: 'Нурсаид — Директор',
      staffLine: 'Команда: Рухшона, Жавлонбек',
      fromLabel: 'От кого',
      contactShort: 'Контакт',
      textLabel: 'Текст совета',
      notEntered: 'Не указано',
      previewPlaceholder: 'По мере ввода текста конверт для директора Нурсаида обновляется здесь в реальном времени.',
      copy: 'Копировать',
      copied: 'Скопировано',
      telegram: 'Отправить в Telegram',
      footerNote: 'CAMPUS AYTI · Рассматривается совместно с Рухшоной и Жавлонбеком.',
      successTitle: 'Ваш совет подготовлен',
      successText: (name) => `Спасибо, ${name}! Сообщение для директора Нурсаида готово и сохранено в браузере.`,
      writeAnother: 'Написать ещё',
      errors: {
        name: 'Введите имя (минимум 2 символа).',
        contact: 'Укажите номер телефона или Telegram.',
        message: 'Опишите предложение подробнее (минимум 10 символов).',
      },
      shareHeader: 'CAMPUS AYTI — Совет директору Нурсаиду',
      shareTopic: 'Тема',
      shareSender: 'Отправитель',
      shareContact: 'Контакт',
      shareBody: 'Предложение',
    },
    location: {
      kicker: 'Адрес и приём',
      heading: 'Алтынкульский район, возле центральной почты',
      subheading: 'Приходите на ознакомительный визит, познакомьтесь с преподавателями и выберите удобную группу.',
      addressLabel: 'Расположение',
      addressValue: 'Алтынкульский район, Андижанская область',
      landmarkValue: 'Возле центральной почты',
      hoursLabel: 'Часы работы',
      hoursMain: 'Понедельник – Суббота: 09:00 – 19:00',
      hoursSunday: 'Воскресенье: Бонусный день практики',
      monthlyLabel: 'Оплата в месяц',
      monthlyNote: '3 основных занятия в неделю + воскресная практика.',
      cta: 'Записаться и рассчитать',
      mapTitle: 'Схема ориентира — Алтынкуль',
      mapHint: 'Нажимайте на точки для деталей',
      landmarks: {
        campus: {
          btn: 'Академия',
          title: 'Академия CAMPUS AYTI',
          detail: 'Рядом с центральной почтой Алтынкуля, в нескольких минутах ходьбы от главной дороги.',
        },
        post: {
          btn: 'Почта',
          title: 'Центральная почта',
          detail: 'Главный ориентир на маршруте к академии.',
        },
        center: {
          btn: 'Улица',
          title: 'Центральная улица Алтынкуля',
          detail: 'Удобный подъезд на общественном транспорте и личном авто.',
        },
      },
      svgPost: 'Центр. почта',
      svgStreet: 'Главная улица',
      svgSub: 'Здание академии',
    },
    profile: {
      title: 'Вход в профиль',
      subtitle: 'Данные будут автоматически подставляться при записи на курс и отправке советов.',
      firstNameLabel: 'Имя',
      firstNamePlaceholder: 'Например: Азизбек',
      lastNameLabel: 'Фамилия',
      lastNamePlaceholder: 'Например: Каримов',
      genderLabel: 'Пол',
      male: 'Мужской',
      female: 'Женский',
      skip: 'Позже',
      save: 'Сохранить',
      logout: 'Выйти',
      editTitle: 'Редактировать профиль',
      errors: {
        firstName: 'Введите имя (минимум 2 символа).',
        lastName: 'Введите фамилию (минимум 2 символа).',
      },
    },
    enroll: {
      title: 'Запись на курс',
      subtitle: 'CAMPUS AYTI · Возле центральной почты Алтынкуля',
      selectCourseLabel: 'Выберите курс (один или оба)',
      skillLabel: 'Уровень подготовки',
      skills: {
        beginner: { title: 'Начальный', desc: 'Начинаю с нуля' },
        intermediate: { title: 'Средний', desc: 'Есть базовые знания' },
        advanced: { title: 'Продвинутый', desc: 'Уже делал проекты' },
      },
      scheduleLabel: 'Дни занятий',
      durationLabel: 'Период расчёта',
      monthsUnit: (m) => `${m} мес`,
      firstNameLabel: 'Имя',
      firstNamePlaceholder: 'Жасурбек',
      lastNameLabel: 'Фамилия',
      lastNamePlaceholder: 'Алимов',
      genderLabel: 'Пол',
      ageLabel: 'Возраст',
      contactLabel: 'Телефон или Telegram',
      contactPlaceholder: '+998 90 123 45 67',
      cancel: 'Отмена',
      submit: 'Оформить заявку',
      summaryKicker: 'Итоговая сводка',
      summaryTitle: 'Выбранный план',
      summaryCourses: 'Курс',
      summarySkill: 'Уровень',
      summarySchedule: 'График',
      summarySunday: 'Воскресенье',
      summarySundayVal: 'Бесплатный бонус',
      summaryDuration: 'Срок',
      summaryMonthly: 'В месяц',
      summaryTotal: (m) => `Итого (${m} мес)`,
      summaryNote: 'Оплата подтверждается при регистрации в академии. Заявку можно скопировать или отправить в Telegram.',
      successTitle: 'Заявка подготовлена',
      successBody: (name, fee) => `Ежемесячная оплата для ${name}: ${fee}. Скопируйте текст или отправьте его в Telegram.`,
      copy: 'Копировать заявку',
      copied: 'Скопировано',
      telegram: 'Отправить в Telegram',
      newApplication: 'Новая заявка',
      errors: {
        courses: 'Выберите хотя бы один курс.',
        firstName: 'Введите имя.',
        lastName: 'Введите фамилию.',
        age: 'Введите корректный возраст (6–60).',
        contact: 'Укажите телефон или Telegram.',
      },
      shareHeader: 'CAMPUS AYTI — Заявка на курс',
      shareStudent: 'Ученик',
      shareGender: 'Пол',
      shareContact: 'Контакт',
      shareCourses: 'Выбранный курс',
      shareSkill: 'Уровень',
      shareSchedule: 'График',
      shareDuration: 'Срок',
      shareMonthly: 'Оплата в месяц',
      shareTotal: 'Итоговая сумма',
    },
    footer: {
      description: 'Андижанская область, Алтынкульский район. Возле центральной почты. Академия робототехники и программирования.',
      sectionsTitle: 'Разделы',
      teamTitle: 'Команда',
      copyright: (year) => `© ${year} CAMPUS AYTI. Все права защищены.`,
      regionLine: 'Андижанская область · Алтынкульский район',
    },
  },
  en: {
    nav: {
      home: 'Home',
      courses: 'Courses',
      youtube: 'YouTube Lessons',
      team: 'Team',
      advice: 'Advice',
      login: 'Sign in',
      greetingPrefix: 'Hi',
      adviceCta: 'Give Advice',
      enrollCta: 'Enroll Now',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Select language',
    },
    hero: {
      badge: "Andijon Region · Oltinko'l District · Near the Central Post Office",
      headlineBefore: 'Master future careers with ',
      headlineAfter: '',
      description:
        'A hands-on robotics and beginner coding academy for youth. Build real circuits, learn modern algorithms, and launch your first working projects.',
      enrollCta: 'Enroll Now',
      adviceCta: 'Give Advice',
      mediaKicker: 'Modern Hands-On Lab',
      mediaTitle: "Near Oltinko'l Central Post Office",
      mediaCount: '2 tracks',
      statPriceLabel: 'Monthly Tuition',
      statPriceValue: "350 000 so'm / mo",
      statPriceDesc: 'Transparent pricing — all lab practice included',
      statScheduleLabel: 'Weekly Schedule',
      statScheduleValue: '3 days / week + Sunday bonus class',
      statScheduleDesc: 'Odd or even weekday groups plus Sunday lab day',
      statTracksLabel: 'Core Tracks',
      statTracksValue: 'Robotics & Coding',
      statTracksDesc: 'Sensors, circuits, algorithms, and first web projects',
    },
    courses: {
      kicker: 'Learning Tracks',
      heading: 'Two focused tracks built around real projects',
      subheading:
        'A bento-style curriculum focused on hands-on wiring, live coding, and presenting finished student projects.',
      monthlyLabel: 'Monthly tuition',
      perMonth: '/ mo',
      enrollButton: 'Enroll',
      scheduleKicker: 'Tuition & Schedule',
      scheduleHeading: 'One clear price for both courses',
      schedulePerks: [
        '3 main hands-on sessions every week',
        'Free Sunday bonus practice and project workshop',
        'All learning materials and project showcases included',
      ],
      chooseDays: 'Choose your preferred group days',
      oddShort: 'Odd days',
      evenShort: 'Even days',
      oddTitle: 'Odd Days Group',
      evenTitle: 'Even Days Group',
      oddDays: ['Monday', 'Wednesday', 'Friday'],
      evenDays: ['Tuesday', 'Thursday', 'Saturday'],
      mainDaysLabel: 'Main class days',
      bonusDayLabel: 'Bonus day',
      bonusDayValue: 'Sunday — extra practice session',
      shiftsLabel: 'Available shifts',
      shiftDuration: '2 hrs',
      scheduleNote: 'Includes a free Sunday bonus lab and mentorship session every week.',
      scheduleCta: 'Join this schedule',
      items: {
        robotics: {
          title: 'Robotics',
          subtitle: 'Sensors, circuits, and hands-on engineering',
          description:
            'Students work directly with real electronic components, program microcontrollers, and build moving, sensor-driven prototypes.',
          ageRange: 'Ages 9–17',
          formatLabel: 'Hands-on Lab',
          modules: [
            {
              month: 'Month 1',
              title: 'Electronics & Circuit Basics',
              summary: 'Electric circuits, lab safety, and building first prototypes on a breadboard.',
              outcomes: ['Working with LEDs, resistors, and buttons', 'Clean breadboard wiring', 'Using basic measurement tools'],
            },
            {
              month: 'Month 2',
              title: 'Sensors & Microcontrollers',
              summary: 'Connecting distance, light, and motion sensors to microcontrollers with logic.',
              outcomes: ['Ultrasonic distance sensor', 'Controlling servo motors', 'Automated light & alert systems'],
            },
            {
              month: 'Month 3',
              title: 'Autonomous Robot & Demo',
              summary: 'Building an obstacle-avoiding mini robot and pitching it live to families.',
              outcomes: ['Chassis and motor driver assembly', 'Algorithm-driven navigation', 'Final project defense'],
            },
          ],
        },
        programming: {
          title: 'Beginner Coding',
          subtitle: 'Logic, algorithms, and first real web projects',
          description:
            'A step-by-step path from zero: algorithmic thinking, visual logic, web fundamentals, and portfolio-ready student projects.',
          ageRange: 'Ages 8–17',
          formatLabel: 'Computer Lab',
          modules: [
            {
              month: 'Month 1',
              title: 'Logic & Algorithms',
              summary: 'Breaking problems into steps, building flowcharts, and conditional reasoning.',
              outcomes: ['Sequences, conditions, and loops', 'Flowchart problem solving', 'Small logic games'],
            },
            {
              month: 'Month 2',
              title: 'Visual & Web Fundamentals',
              summary: 'Creating clean browser-based pages with interactive layouts and components.',
              outcomes: ['HTML structure & CSS design', 'Color, type, and responsive grids', 'Interactive buttons & forms'],
            },
            {
              month: 'Month 3',
              title: 'First Real Project & Showcase',
              summary: 'Shipping a personal mini-site or interactive app from idea to demo.',
              outcomes: ['Idea to finished product', 'Debugging & testing habits', 'Final showcase presentation'],
            },
          ],
        },
      },
    },
    miniLab: {
      kicker: 'Interactive Mini Lab',
      heading: 'Test drive our classroom simulations right here',
      subheading: 'Toggle live robotics hardware modes or edit beginner coding presets in real time.',
      roboticsTitle: 'Robotics Simulator',
      radarTab: 'Ultrasonic Radar',
      servoTab: 'Servo Sweep',
      ledTab: 'LED Alert',
      radarAlert: 'Obstacle detected nearby',
      radarScanning: 'Scanning active',
      radarDistanceLabel: 'Measured distance',
      radarSliderLabel: 'Move obstacle',
      servoAnglePrefix: 'Angle',
      servoStateLabel: 'Servo motor position',
      servoDesc: 'Smooth automated oscillation sweeping from 0° to 180°.',
      ledStatus: '3 channels active',
      ledCode: 'digitalWrite(PIN, HIGH / LOW) · 360ms cycle',
      codingTitle: 'Live Coding Sandbox',
      liveTag: 'Live',
      greetingTab: 'Greeting Card',
      counterTab: 'Counter',
      greetingPrefix: 'Hello',
      greetingSub: 'Your first interactive web card is live.',
      greetingPlaceholder: 'Type your name...',
      colorBtn: 'Accent',
      counterLabel: 'Current value',
      counterAdd: 'Add',
    },
    matcher: {
      kicker: '2-Step Course Matcher',
      heading: 'Which track fits you best?',
      reset: 'Restart',
      step1Prompt: 'Step 1: What excites the student most?',
      step2Prompt: 'Step 2: Which learning style feels more natural?',
      back: '← Back to previous step',
      interestOptions: {
        hardware: { title: 'Devices & sensors', desc: 'Wiring circuits and controlling robots' },
        software: { title: 'Code & web pages', desc: 'Logic, games, and first apps' },
        both: { title: 'Explore both', desc: 'We will match the best starting track' },
      },
      styleOptions: {
        hands: { title: 'Building hands-on', desc: 'Working with real components, wires, and moving parts.' },
        screen: { title: 'Coding on screen', desc: 'Designing algorithms, interfaces, and software.' },
      },
      recKicker: 'Recommended Track',
      recReasons: {
        robotics: 'Hands-on engineering with sensors, circuits, and microcontrollers matches your curiosity best.',
        programming: 'Logical thinking, algorithms, and shipping first web projects will give you a strong IT start.',
      },
      recMeta: "350 000 so'm / mo · 3 days / week + Sunday bonus class",
      recCta: 'Enroll in this track',
    },
    youtube: {
      kicker: 'Free Video Library',
      heading: 'YouTube Lessons',
      subheading: 'Short, focused video walkthroughs for practicing at home between studio classes.',
      tabs: { all: 'All', robotics: 'Robotics', programming: 'Programming' },
      instructorPrefix: 'Instructor',
      watchLabel: 'Watch →',
      openYoutube: 'Open on YouTube',
      chaptersLabel: 'Lesson chapters',
      offlineNote: 'Interactive offline preview. Paste a real YouTube link into the videos array to play it directly here.',
      closeAria: 'Close video',
      lessons: {
        'lesson-led': {
          title: 'First Circuit with Arduino & LEDs',
          summary: 'Learn breadboard basics, resistors, and LED polarity to light up your first controlled circuit.',
          chapters: [
            { time: '00:00', label: 'Parts overview & safety' },
            { time: '03:20', label: 'Breadboard & LED wiring' },
            { time: '07:45', label: 'Uploading first control sketch' },
          ],
        },
        'lesson-logic': {
          title: 'Algorithms & Flowcharts: Coding Logic',
          summary: 'Break complex problems into clear steps using conditions, loops, and visual flowcharts.',
          chapters: [
            { time: '00:00', label: 'What is an algorithm?' },
            { time: '05:10', label: 'Reading flowchart symbols' },
            { time: '10:30', label: 'Solving a logic puzzle' },
          ],
        },
        'lesson-ultrasonic': {
          title: 'Obstacle-Avoiding Robot with Ultrasonic Sensor',
          summary: 'Explore how distance sensing works and program a mini rover to turn away from obstacles.',
          chapters: [
            { time: '00:00', label: 'How ultrasonic sensing works' },
            { time: '06:25', label: 'Mounting sensor to chassis' },
            { time: '12:50', label: 'Live track test' },
          ],
        },
        'lesson-web': {
          title: 'Build Your First Modern Web Page (HTML & CSS)',
          summary: 'Structure a page from scratch, balance color contrast, and make responsive mobile cards.',
          chapters: [
            { time: '00:00', label: 'Setting up project files' },
            { time: '08:00', label: 'Header and card blocks' },
            { time: '15:10', label: 'Colors, type & mobile layout' },
          ],
        },
      },
    },
    team: {
      kicker: 'Our Team',
      heading: 'Mentors who guide every student personally',
      subheading: 'Small group sizes ensure every learner gets direct feedback during every session.',
      focusLabel: 'Focus',
      leadershipAria: 'Leadership',
      members: {
        nursaid: {
          role: 'Director',
          focus: 'Leadership & teaching quality',
          bio: 'Leads academy strategy, teaching standards, and student outcomes. Personally reviews every suggestion from families and learners.',
        },
        ruxshona: {
          role: 'Staff / Instructor',
          focus: 'Coding & logic foundations',
          bio: 'Teaches beginner coding and logical problem-solving with clear, relatable examples tailored to each student.',
        },
        javlonbek: {
          role: 'Staff / Instructor',
          focus: 'Robotics & lab engineering',
          bio: 'Leads robotics practice, circuit wiring, and engineering prototypes including Sunday team lab workshops.',
        },
      },
    },
    advice: {
      kicker: 'Open Feedback',
      heading: 'Have advice or an idea for the academy?',
      subheading: 'Share suggestions for new courses, schedules, lab equipment, or student competitions.',
      recipientBadge: 'Sent directly to Director Nursaid',
      cta: 'Write Advice',
      topicsTitle: 'Pick a topic to jump right in',
      topicsSubtitle: 'Your chosen topic will pre-select inside the advice modal.',
      recentTitle: 'Your recent advice drafts in this browser',
      topics: [
        'New course idea',
        'Schedule & timing',
        'Lab & equipment',
        'Competitions & events',
        'Other suggestion',
      ],
      modalTitle: 'Send advice or suggestion',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Azizbek',
      contactLabel: 'Phone or Telegram',
      contactPlaceholder: '+998 90 123 45 67',
      topicLabel: 'Topic',
      messageLabel: 'Your Suggestion',
      messagePlaceholder: 'e.g. A weekend mini robotics challenge for students would be awesome...',
      cancel: 'Cancel',
      submit: 'Prepare Message',
      envelopeLabel: 'Live envelope preview',
      recipientLine: 'Nursaid — Director',
      staffLine: 'Team: Ruxshona, Javlonbek',
      fromLabel: 'From',
      contactShort: 'Contact',
      textLabel: 'Message',
      notEntered: 'Not entered',
      previewPlaceholder: 'As you type on the left, the live envelope addressed to Director Nursaid updates right here.',
      copy: 'Copy',
      copied: 'Copied',
      telegram: 'Send via Telegram',
      footerNote: 'CAMPUS AYTI · Reviewed together with Ruxshona and Javlonbek.',
      successTitle: 'Your advice is ready',
      successText: (name) => `Thank you, ${name}! Your message for Director Nursaid is formatted and saved locally in this browser.`,
      writeAnother: 'Write another',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        contact: 'Please enter a phone number or Telegram handle.',
        message: 'Please share a bit more detail (at least 10 characters).',
      },
      shareHeader: 'CAMPUS AYTI — Advice for Director Nursaid',
      shareTopic: 'Topic',
      shareSender: 'Sender',
      shareContact: 'Contact',
      shareBody: 'Suggestion',
    },
    location: {
      kicker: 'Location & Admissions',
      heading: "Oltinko'l district, near the central post office",
      subheading: 'Visit our classrooms, meet the instructors, and pick the group schedule that works best for you.',
      addressLabel: 'Location',
      addressValue: "Oltinko'l district, Andijon region",
      landmarkValue: 'Near the central post office',
      hoursLabel: 'Opening Hours',
      hoursMain: 'Monday – Saturday: 09:00 – 19:00',
      hoursSunday: 'Sunday: Bonus lab & practice day',
      monthlyLabel: 'Monthly Tuition',
      monthlyNote: '3 main sessions / week + free Sunday bonus lab.',
      cta: 'Enroll & calculate tuition',
      mapTitle: "Landmark map — Oltinko'l",
      mapHint: 'Click pins for details',
      landmarks: {
        campus: {
          btn: 'Academy',
          title: 'CAMPUS AYTI Academy',
          detail: "Right next to Oltinko'l central post office, a short walk from the main road.",
        },
        post: {
          btn: 'Post Office',
          title: 'Central Post Office',
          detail: 'Primary landmark right beside the route to our academy.',
        },
        center: {
          btn: 'Main Road',
          title: "Oltinko'l Central Street",
          detail: 'Easy access by public transit and convenient parking nearby.',
        },
      },
      svgPost: 'Central Post',
      svgStreet: 'Main Street',
      svgSub: 'Academy Building',
    },
    profile: {
      title: 'Profile Sign In',
      subtitle: 'Your info auto-fills course enrollment and advice forms across the site.',
      firstNameLabel: 'First Name',
      firstNamePlaceholder: 'e.g. Azizbek',
      lastNameLabel: 'Last Name',
      lastNamePlaceholder: 'e.g. Karimov',
      genderLabel: 'Gender',
      male: 'Male',
      female: 'Female',
      skip: 'Skip / Later',
      save: 'Save Profile',
      logout: 'Log out',
      editTitle: 'Edit Profile',
      errors: {
        firstName: 'Enter your first name (at least 2 characters).',
        lastName: 'Enter your last name (at least 2 characters).',
      },
    },
    enroll: {
      title: 'Course Enrollment',
      subtitle: "CAMPUS AYTI · Near Oltinko'l Central Post Office",
      selectCourseLabel: 'Select course (one or both)',
      skillLabel: 'Skill Level',
      skills: {
        beginner: { title: 'Beginner', desc: 'Starting from zero' },
        intermediate: { title: 'Intermediate', desc: 'Know the basics' },
        advanced: { title: 'Advanced', desc: 'Built projects before' },
      },
      scheduleLabel: 'Group days',
      durationLabel: 'Duration',
      monthsUnit: (m) => `${m} mo`,
      firstNameLabel: 'First Name',
      firstNamePlaceholder: 'Jasurbek',
      lastNameLabel: 'Last Name',
      lastNamePlaceholder: 'Alimov',
      genderLabel: 'Gender',
      ageLabel: 'Age',
      contactLabel: 'Phone or Telegram',
      contactPlaceholder: '+998 90 123 45 67',
      cancel: 'Cancel',
      submit: 'Complete Enrollment',
      summaryKicker: 'Final Summary',
      summaryTitle: 'Selected Plan',
      summaryCourses: 'Course',
      summarySkill: 'Skill Level',
      summarySchedule: 'Schedule',
      summarySunday: 'Sunday bonus',
      summarySundayVal: 'Included free',
      summaryDuration: 'Duration',
      summaryMonthly: 'Monthly fee',
      summaryTotal: (m) => `Total (${m} mo)`,
      summaryNote: 'Tuition is finalized upon check-in at the academy. Copy or send your summary via Telegram.',
      successTitle: 'Application Ready',
      successBody: (name, fee) => `Monthly tuition for ${name}: ${fee}. Copy this summary or send it to our team on Telegram.`,
      copy: 'Copy application',
      copied: 'Copied',
      telegram: 'Send via Telegram',
      newApplication: 'New application',
      errors: {
        courses: 'Select at least one course.',
        firstName: 'Enter first name.',
        lastName: 'Enter last name.',
        age: 'Enter a valid age (6–60).',
        contact: 'Enter phone number or Telegram handle.',
      },
      shareHeader: 'CAMPUS AYTI — Course Enrollment',
      shareStudent: 'Student',
      shareGender: 'Gender',
      shareContact: 'Contact',
      shareCourses: 'Selected course',
      shareSkill: 'Skill level',
      shareSchedule: 'Schedule',
      shareDuration: 'Duration',
      shareMonthly: 'Monthly fee',
      shareTotal: 'Total amount',
    },
    footer: {
      description: "Andijon region, Oltinko'l district. Near the central post office. Robotics and beginner coding academy.",
      sectionsTitle: 'Sections',
      teamTitle: 'Team',
      copyright: (year) => `© ${year} CAMPUS AYTI. All rights reserved.`,
      regionLine: "Andijon region · Oltinko'l district",
    },
  },
};

export function getSkillLabel(lang: Language, skill: SkillLevel): string {
  return translations[lang].enroll.skills[skill].title;
}

export function getScheduleLabel(lang: Language, schedule: ScheduleId): string {
  return schedule === 'odd'
    ? translations[lang].courses.oddTitle
    : translations[lang].courses.evenTitle;
}

export function getScheduleShort(lang: Language, schedule: ScheduleId): string {
  return schedule === 'odd'
    ? translations[lang].courses.oddShort
    : translations[lang].courses.evenShort;
}
