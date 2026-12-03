export type Language = 'en' | 'ur';

export interface SchoolProfile {
  name: string;
  shortName: string;
  category: string;
  address: string;
  street: string;
  landmark: string;
  area: string;
  city: string;
  district: string;
  province: string;
  postalCode: string;
  country: string;
  plusCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  phoneDisplay: string;
  phoneRaw: string;
  whatsappDigits: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  mapsDescription: string;
  weeklyHours: { day: string; dayUr: string; hours: string; isOpen: boolean }[];
}

export const SCHOOL_PROFILE: SchoolProfile = {
  name: 'The Digital Education School System Burewala',
  shortName: 'The Digital Education',
  category: 'General Education & Primary School',
  address: '90 Arabia Islamia Rd, near Allied Bank, D Block, Burewala, 61010, Pakistan',
  street: '90 Arabia Islamia Rd',
  landmark: 'Near Allied Bank',
  area: 'D Block',
  city: 'Burewala',
  district: 'Vehari',
  province: 'Punjab',
  postalCode: '61010',
  country: 'Pakistan',
  plusCode: '5M5H+QG Burewala',
  coordinates: {
    lat: 30.1594704,
    lng: 72.6788158,
  },
  phoneDisplay: '+92 329 1414837',
  phoneRaw: '0329 1414837',
  whatsappDigits: '923291414837',
  googleMapsUrl: 'https://maps.app.goo.gl/2NJVX4Hrr57USRxS8',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=30.1594704,72.6788158+(The+Digital+Education+School+System+Burewala)&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsDescription:
    'The Digital Education School System Burewala provides a comprehensive and modern learning experience for our students in the D Block area of Burewala, Pakistan.',
  weeklyHours: [
    { day: 'Monday', dayUr: 'پیر', hours: '8:00 AM – 7:00 PM', isOpen: true },
    { day: 'Tuesday', dayUr: 'منگل', hours: '8:00 AM – 7:00 PM', isOpen: true },
    { day: 'Wednesday', dayUr: 'بدھ', hours: '8:00 AM – 7:00 PM', isOpen: true },
    { day: 'Thursday', dayUr: 'جمعرات', hours: '8:00 AM – 7:00 PM', isOpen: true },
    { day: 'Friday', dayUr: 'جمعہ', hours: '8:00 AM – 7:00 PM', isOpen: true },
    { day: 'Saturday', dayUr: 'ہفتہ', hours: '8:00 AM – 7:00 PM', isOpen: true },
    { day: 'Sunday', dayUr: 'اتوار', hours: 'Closed', isOpen: false },
  ],
};

export interface AcademicWing {
  id: string;
  category: 'early' | 'primary' | 'middle' | 'secondary';
  gradeRange: string;
  ageGroup: string;
  title: string;
  titleUr: string;
  defaultClassOption: string;
  summary: string;
  summaryUr: string;
  subjects: string[];
  image?: string;
  imageAlt?: string;
  svgVariant?: 'middle-stem';
}

export const ACADEMIC_WINGS: AcademicWing[] = [
  {
    id: 'montessori',
    category: 'early',
    gradeRange: 'Playgroup – Prep',
    ageGroup: 'Ages 3.5 – 6 Years',
    title: 'Montessori & Early Years',
    titleUr: 'مونٹیسوری اور ابتدائی تعلیم',
    defaultClassOption: 'Playgroup / Nursery / Prep',
    summary:
      'Activity-based learning focused on synthetic phonics, tactile numeracy, motor skill development, and joyful early socialization in climate-controlled rooms.',
    summaryUr:
      'فونکس، ابتدائی حساب، عملی سرگرمیوں اور محفوظ ماحول کے ساتھ بچوں کی بنیادی تربیت اور ذہنی نشوونما۔',
    subjects: ['Jolly Phonics', 'Montessori Numeracy', 'Islamiat & Etiquette', 'Creative Arts'],
    image: '/src/assets/images/wing_montessori_years_1796292863849.jpg',
    imageAlt: 'Montessori and early years classroom at The Digital Education School System Burewala',
  },
  {
    id: 'primary',
    category: 'primary',
    gradeRange: 'Grade 1 – Grade 5',
    ageGroup: 'Ages 6 – 11 Years',
    title: 'Primary Wing',
    titleUr: 'پرائمری ونگ (جماعت اول تا پنجم)',
    defaultClassOption: 'Grade 1 – Grade 5',
    summary:
      'Strong academic foundations in English composition, conceptual Mathematics, General Science, introductory Computer Literacy, and Nazra Quran with Urdu fluency.',
    summaryUr:
      'انگریزی، ریاضی، جنرل سائنس، کمپیوٹر کی بنیادی تعلیم اور اسلامیات و اردو کی مضبوط بنیاد۔',
    subjects: ['Oxford English', 'Conceptual Maths', 'General Science', 'Computer Basics & Urdu'],
    image: '/src/assets/images/wing_primary_stem_1796292864975.jpg',
    imageAlt: 'Primary school students learning in a sunlit classroom in Burewala',
  },
  {
    id: 'middle',
    category: 'middle',
    gradeRange: 'Grade 6 – Grade 8',
    ageGroup: 'Ages 11 – 14 Years',
    title: 'Middle School Wing',
    titleUr: 'مڈل اسکول ونگ (جماعت ششم تا ہشتم)',
    defaultClassOption: 'Grade 6 – Grade 8',
    summary:
      'Transition to analytical STEM reasoning, structured English speaking clubs, weekly diagnostic testing, and practical computer programming foundations.',
    summaryUr:
      'جدید سائنسی تصورات، اسپاکن انگلش، تنقیدی سوچ اور ہفتہ وار امتحانی تیاری کا جامع نظام۔',
    subjects: ['Integrated Science', 'Algebra & Geometry', 'ICT & Coding Basics', 'English & Urdu'],
    svgVariant: 'middle-stem',
  },
  {
    id: 'secondary',
    category: 'secondary',
    gradeRange: 'Grade 9 – Grade 10',
    ageGroup: 'Ages 14 – 16 Years',
    title: 'Secondary / Matric & O-Levels Track',
    titleUr: 'میٹرک اور او لیولز تیاری (نہم و دہم)',
    defaultClassOption: 'Grade 9 – Grade 10 (Matric / O-Levels)',
    summary:
      'Focused BISE Multan Board and Cambridge O-Level track preparation in Science (Biology & Computer Science) and Humanities, backed by full-length mock series.',
    summaryUr:
      'میٹرک (بائیولوجی و کمپیوٹر سائنس) اور او لیولز کے لیے ماہر اساتذہ کی نگرانی میں بورڈ امتحانات کی خصوصی تیاری۔',
    subjects: ['Physics & Chemistry', 'Biology / Computer Science', 'Mathematics', 'Board Test Series'],
    image: '/src/assets/images/wing_secondary_matric_1796292864666.jpg',
    imageAlt: 'Senior secondary students preparing for board exams at The Digital Education School System Burewala',
  },
];

export interface CampusFacility {
  id: string;
  title: string;
  titleUr: string;
  metric: string;
  description: string;
  image?: string;
  imageAlt?: string;
  iconKey: 'it' | 'science' | 'library' | 'transport' | 'sports' | 'security';
  featured?: boolean;
}

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'it-lab',
    title: 'Smart Computer & Digital Literacy Lab',
    titleUr: 'اسمارٹ کمپیوٹر اور آئی ٹی لیب',
    metric: '1:1 Workstation Ratio',
    description:
      'Dedicated workstations with high-speed fiber internet, digital curriculum software, typing fluency drills, and guided coding modules from Primary through Matric.',
    image: '/src/assets/images/facility_computer_lab_1796292864080.jpg',
    imageAlt: 'Smart computer and digital literacy lab with modern desktop computers',
    iconKey: 'it',
    featured: true,
  },
  {
    id: 'science-lab',
    title: 'Modern Physics, Chemistry & Biology Lab',
    titleUr: 'جدید سائنس لیبارٹریز',
    metric: 'BISE Practical Compliant',
    description:
      'Fully equipped optical microscopes, titration setups, mechanics apparatus, and supervised weekly practical sessions so concepts are demonstrated, not memorized.',
    image: '/src/assets/images/facility_science_lab_1796292866491.jpg',
    imageAlt: 'Modern school science laboratory with microscopes and lab glassware',
    iconKey: 'science',
    featured: true,
  },
  {
    id: 'library',
    title: 'Academic Resource Library',
    titleUr: 'وسیع لائبریری اور مطالعہ گاہ',
    metric: '2,500+ Volumes',
    description:
      'Curated English & Urdu literature, board past-paper archives, Oxford reference encyclopedias, and quiet supervised reading periods.',
    iconKey: 'library',
  },
  {
    id: 'transport',
    title: 'Safe School Van & Transport Service',
    titleUr: 'محفوظ اسکول ٹرانسپورٹ سروس',
    metric: 'All Burewala Sectors',
    description:
      'Verified drivers covering D Block, Model Town, Satellite Town, Grain Market, and Arifwala Road routes with punctual pick-and-drop tracking.',
    iconKey: 'transport',
  },
  {
    id: 'sports',
    title: 'Sports & Co-Curricular Activities',
    titleUr: 'کھیل اور ہم نصابی سرگرمیاں',
    metric: 'Weekly Club Hours',
    description:
      'Inter-house cricket, badminton, Qirat & Naat competitions, Urdu/English declamation contests, and annual science exhibitions.',
    iconKey: 'sports',
  },
  {
    id: 'security',
    title: '24/7 CCTV Monitoring & Backup Power',
    titleUr: 'سی سی ٹی وی سیکیورٹی اور بیک اپ پاور',
    metric: 'Full Campus Coverage',
    description:
      'Controlled single-gate entry near Allied Bank D Block, corridor CCTV cameras, solar/UPS backup power, and filtered chilled drinking water.',
    iconKey: 'security',
  },
];

export interface AchieverRecord {
  id: string;
  studentName: string;
  stream: string;
  score: string;
  percentage: string;
  distinction: string;
  session: string;
}

export const BOARD_ACHIEVERS: AchieverRecord[] = [
  {
    id: 'ach-1',
    studentName: 'Ayesha Fatima',
    stream: 'Matric Science (Biology)',
    score: '1124 / 1200',
    percentage: '93.7%',
    distinction: '100% Merit Scholarship Recipient',
    session: 'Session 2025',
  },
  {
    id: 'ach-2',
    studentName: 'Muhammad Hamza Tariq',
    stream: 'Matric Science (Computer)',
    score: '1108 / 1200',
    percentage: '92.3%',
    distinction: 'Distinction in Computer & Mathematics',
    session: 'Session 2025',
  },
  {
    id: 'ach-3',
    studentName: 'Zainab Nawaz',
    stream: 'Middle Scholarship Exam (Grade 8)',
    score: '472 / 500',
    percentage: '94.4%',
    distinction: 'Top Position Holder — Burewala Campus',
    session: 'Session 2025',
  },
];

export interface ParentFeedback {
  id: string;
  parentName: string;
  initials: string;
  relation: string;
  area: string;
  outcome: string;
  quote: string;
}

export const PARENT_FEEDBACK: ParentFeedback[] = [
  {
    id: 'pf-1',
    parentName: 'Chaudhry Muhammad Irfan',
    initials: 'CI',
    relation: 'Father of Grade 7 & Grade 4 Students',
    area: 'D Block, Burewala',
    outcome: 'Improved English fluency & regular parent reporting',
    quote:
      'Moving our children to The Digital Education School System on Arabia Islamia Road transformed their daily study discipline. Monthly parent-teacher reviews and computer lab practicals keep us informed every week.',
  },
  {
    id: 'pf-2',
    parentName: 'Mrs. Samina Kashif',
    initials: 'SK',
    relation: 'Mother of Prep & Grade 3 Students',
    area: 'Satellite Town, Burewala',
    outcome: 'Strong phonics foundation & safe campus environment',
    quote:
      'The Montessori teachers give real individual attention. My younger son started reading short English sentences confidently within six months, and the transport van is always on schedule.',
  },
  {
    id: 'pf-3',
    parentName: 'Haji Abdul Razzaq',
    initials: 'AR',
    relation: 'Guardian of Grade 9 Student',
    area: 'Model Town, Burewala',
    outcome: 'Structured afternoon academy & Matric test series',
    quote:
      'Having school and evening academy support in one campus until 7:00 PM saves our family from sending students to separate tuition centers. The science faculty explains concepts clearly.',
  },
];

export const TRANSLATIONS = {
  en: {
    noticeBar:
      'Admissions Open for Academic Session 2026–2027 | Limited Seats & Merit Scholarships Available — Apply Online or via WhatsApp',
    nav: {
      programs: 'Programs',
      facilities: 'Facilities',
      results: 'Results',
      admissions: 'Admissions',
      campusMap: 'Campus Map',
      applyNow: 'Apply Now',
    },
    hero: {
      locationLine: '90 Arabia Islamia Rd, near Allied Bank, D Block, Burewala · Mon–Sat 8:00 AM – 7:00 PM',
      headline: 'Shaping Future Leaders Through Digital Literacy & Character Building',
      subtext:
        'From Montessori to Matric & O-Levels preparation in D Block, Burewala — combining smart digital classrooms, dedicated science labs, and structured moral values.',
      primaryCta: 'Apply for Admission 2026–27',
      secondaryCta: 'Explore Academic Programs',
      callLabel: 'Direct Call',
      whatsappLabel: 'WhatsApp Desk',
    },
    sections: {
      programsEyebrow: 'Academic Structure · Playgroup to Grade 10',
      programsTitle: 'Structured Grade Wings for Every Stage of Learning',
      inquireBtn: 'Inquire for This Class',
      facilitiesEyebrow: 'D Block Campus Infrastructure',
      facilitiesTitle: 'Modern Labs, Library & Safe Learning Environment',
      resultsEyebrow: 'Academic Accountability · Session 2025–2026',
      resultsTitle: 'Consistent Board Standards & Merit Achievers',
      admissionEyebrow: 'Online Registration Desk · Session 2026–2027',
      admissionTitle: 'Apply for Admission or Book a Campus Visit',
      reviewsEyebrow: 'Burewala Parent Community',
      reviewsTitle: 'Trusted by Families Across D Block & Surrounding Sectors',
      mapEyebrow: 'Visit Our Campus · D Block, Burewala',
      mapTitle: 'Directions, Campus Hours & Admission Desk',
      directionsBtn: 'Get Directions on Google Maps',
    },
  },
  ur: {
    noticeBar:
      'داخلے جاری ہیں برائے تعلیمی سیشن 2026–2027 | محدود نشستیں اور میرٹ اسکالرشپ دستیاب — آن لائن یا واٹس ایپ پر اپلائی کریں',
    nav: {
      programs: 'تعلیمی پروگرام',
      facilities: 'سہولیات',
      results: 'نتائج',
      admissions: 'آن لائن داخلہ',
      campusMap: 'کیمپس لوکیشن',
      applyNow: 'ابھی اپلائی کریں',
    },
    hero: {
      locationLine: '90 عربیہ اسلامیہ روڈ، نزد الائیڈ بینک، ڈی بلاک، بورے والا · پیر تا ہفتہ صبح 8 تا شام 7 بجے',
      headline: 'جدید ڈیجیٹل تعلیم اور کردار سازی کے ذریعے روشن مستقبل کی تعمیر',
      subtext:
        'ڈی بلاک بورے والا میں مونٹیسوری سے میٹرک اور او لیولز تک معیاری تعلیم — اسمارٹ کلاس رومز، جدید سائنس و کمپیوٹر لیبز اور اسلامی اقدار کے ساتھ۔',
      primaryCta: 'داخلہ فارم پُر کریں 2026–27',
      secondaryCta: 'تعلیمی پروگرام دیکھیں',
      callLabel: 'براہِ راست کال',
      whatsappLabel: 'واٹس ایپ ڈیسک',
    },
    sections: {
      programsEyebrow: 'تعلیمی نظام · پلے گروپ تا جماعت دہم',
      programsTitle: 'ہر عمر اور جماعت کے لیے منظم تعلیمی ونگز',
      inquireBtn: 'اس کلاس کے لیے معلومات لیں',
      facilitiesEyebrow: 'ڈی بلاک کیمپس کی سہولیات',
      facilitiesTitle: 'جدید لیبارٹریز، لائبریری اور محفوظ تعلیمی ماحول',
      resultsEyebrow: 'تعلیمی معیار اور کامیابیاں',
      resultsTitle: 'نمایاں بورڈ نتائج اور پوزیشن ہولڈر طلبہ',
      admissionEyebrow: 'آن لائن داخلہ ڈیسک · 2026–2027',
      admissionTitle: 'آن لائن داخلے یا کیمپس وزٹ کے لیے فارم پُر کریں',
      reviewsEyebrow: 'والدین کا اعتماد · بورے والا',
      reviewsTitle: 'ڈی بلاک اور گردونواح کے والدین کی آراء',
      mapEyebrow: 'ہمارے کیمپس تشریف لائیں · ڈی بلاک، بورے والا',
      mapTitle: 'کیمپس کا پتہ، اوقاتِ کار اور گوگل میپ لوکیشن',
      directionsBtn: 'گوگل میپس پر راستہ دیکھیں',
    },
  },
} as const;
