import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  Clock,
  FlaskConical,
  Globe,
  GraduationCap,
  Laptop,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Navigation,
  Phone,
  ShieldCheck,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACADEMIC_WINGS,
  BOARD_ACHIEVERS,
  CAMPUS_FACILITIES,
  Language,
  PARENT_FEEDBACK,
  SCHOOL_PROFILE,
  TRANSLATIONS,
} from './data/schoolData';
import { ResilientImage } from './components/ResilientImage';
import {
  AdmissionConfirmationModal,
  PolicyModal,
  SubmittedAdmission,
} from './components/AdmissionModal';

const CLASS_OPTIONS = [
  'Playgroup / Nursery / Prep',
  'Grade 1 – Grade 5',
  'Grade 6 – Grade 8',
  'Grade 9 – Grade 10 (Matric / O-Levels)',
];

function AnimatedCounter({
  target,
  suffix = '',
  label,
  detail,
}: {
  target: number;
  suffix?: string;
  label: string;
  detail: string;
}) {
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !elRef.current) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 700;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(elRef.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={elRef}
      className="border-t border-slate-200 pt-5 dark:border-slate-800"
    >
      <div className="font-mono-tabular text-3xl font-bold tracking-tight text-blue-900 dark:text-amber-400 sm:text-4xl">
        {count}
        {suffix}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
        {label}
      </div>
      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{detail}</div>
    </div>
  );
}

function FacilityIcon({ iconKey }: { iconKey: string }) {
  const cls = 'h-5 w-5 text-blue-900 dark:text-amber-400';
  switch (iconKey) {
    case 'it':
      return <Laptop className={cls} />;
    case 'science':
      return <FlaskConical className={cls} />;
    case 'library':
      return <BookOpen className={cls} />;
    case 'transport':
      return <Bus className={cls} />;
    case 'sports':
      return <Trophy className={cls} />;
    default:
      return <ShieldCheck className={cls} />;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wingFilter, setWingFilter] = useState<'all' | 'early' | 'primary' | 'middle' | 'secondary'>('all');

  // Admission form state
  const [studentName, setStudentName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedGrade, setSelectedGrade] = useState(CLASS_OPTIONS[0]);
  const [previousSchool, setPreviousSchool] = useState('');
  const [transportRequired, setTransportRequired] = useState<'Yes' | 'No'>('No');
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedAdmission | null>(null);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'admission' | null>(null);

  const t = TRANSLATIONS[lang];
  const isUrdu = lang === 'ur';

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleInquireForClass = (gradeOption: string) => {
    setSelectedGrade(gradeOption);
    setFormError('');
    const target = document.getElementById('admissions');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAdmissionSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s-]/g, '');

    if (!studentName.trim() || !guardianName.trim()) {
      setFormError('Please enter both the Student Full Name and Father / Guardian Name.');
      return;
    }

    if (!/^(\+92|92|0)?3\d{9}$/.test(cleanedPhone)) {
      setFormError('Please enter a valid Pakistani mobile / WhatsApp number (e.g., 0329-1414837 or +92 329 1414837).');
      return;
    }

    setFormError('');
    const referenceId = `DE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const messageLines = [
      `*Admission Inquiry — ${SCHOOL_PROFILE.name}*`,
      `Ref ID: ${referenceId}`,
      `Student Name: ${studentName.trim()}`,
      `Father/Guardian: ${guardianName.trim()}`,
      `Contact: ${phone.trim()}`,
      `Applying For: ${selectedGrade}`,
      `Previous School: ${previousSchool.trim() || 'Not specified'}`,
      `Transport Required: ${transportRequired}`,
    ];
    const whatsappUrl = `https://wa.me/${SCHOOL_PROFILE.whatsappDigits}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;

    setSubmittedRecord({
      referenceId,
      studentName: studentName.trim(),
      guardianName: guardianName.trim(),
      phone: phone.trim(),
      grade: selectedGrade,
      previousSchool: previousSchool.trim(),
      transport: transportRequired,
      whatsappUrl,
    });
  };

  const visibleWings =
    wingFilter === 'all'
      ? ACADEMIC_WINGS
      : ACADEMIC_WINGS.filter((wing) => wing.category === wingFilter);

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
      {/* Top Admission Notice Strip (scrolls cleanly to respect mobile sticky height cap) */}
      <div className="border-b border-blue-900/20 bg-blue-950 px-4 py-2 text-center text-xs font-medium text-amber-200 dark:border-slate-800 dark:bg-slate-950">
        <p className={`mx-auto max-w-6xl ${isUrdu ? 'font-urdu text-sm' : ''}`} dir={isUrdu ? 'rtl' : 'ltr'}>
          {t.noticeBar}
        </p>
      </div>

      {/* 3-Zone Top Bar Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-[#090D16]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white"
          >
            {SCHOOL_PROFILE.shortName}
          </a>

          {/* Zone 2: 5 Single-Line Text Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300"
          >
            <a
              href="#programs"
              className="underline-offset-4 transition-colors hover:text-blue-900 hover:underline whitespace-nowrap shrink-0 dark:hover:text-amber-400"
            >
              {t.nav.programs}
            </a>
            <a
              href="#facilities"
              className="underline-offset-4 transition-colors hover:text-blue-900 hover:underline whitespace-nowrap shrink-0 dark:hover:text-amber-400"
            >
              {t.nav.facilities}
            </a>
            <a
              href="#results"
              className="underline-offset-4 transition-colors hover:text-blue-900 hover:underline whitespace-nowrap shrink-0 dark:hover:text-amber-400"
            >
              {t.nav.results}
            </a>
            <a
              href="#admissions"
              className="underline-offset-4 transition-colors hover:text-blue-900 hover:underline whitespace-nowrap shrink-0 dark:hover:text-amber-400"
            >
              {t.nav.admissions}
            </a>
            <a
              href="#campus-map"
              className="underline-offset-4 transition-colors hover:text-blue-900 hover:underline whitespace-nowrap shrink-0 dark:hover:text-amber-400"
            >
              {t.nav.campusMap}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#admissions"
              className="inline-flex items-center justify-center rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              {t.nav.applyNow}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#090D16]"
          >
            <div className="flex flex-col space-y-3 text-sm font-medium">
              <a
                href="#programs"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-700 hover:text-blue-900 dark:text-slate-200"
              >
                {t.nav.programs}
              </a>
              <a
                href="#facilities"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-700 hover:text-blue-900 dark:text-slate-200"
              >
                {t.nav.facilities}
              </a>
              <a
                href="#results"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-700 hover:text-blue-900 dark:text-slate-200"
              >
                {t.nav.results}
              </a>
              <a
                href="#admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-700 hover:text-blue-900 dark:text-slate-200"
              >
                {t.nav.admissions}
              </a>
              <a
                href="#campus-map"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-700 hover:text-blue-900 dark:text-slate-200"
              >
                {t.nav.campusMap}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Campus Utility Strip (Language, Dark Mode, Direct Call, WhatsApp) */}
        <section className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">{SCHOOL_PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{SCHOOL_PROFILE.area}, {SCHOOL_PROFILE.city}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">Mon–Sat 08:00 AM – 07:00 PM</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Direct Phone & WhatsApp Links */}
              <a
                href={`tel:${SCHOOL_PROFILE.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-blue-900 hover:text-blue-900 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-400"
              >
                <Phone className="h-3.5 w-3.5" />
                <span className="font-mono-tabular">{SCHOOL_PROFILE.phoneRaw}</span>
              </a>

              <a
                href={`https://wa.me/${SCHOOL_PROFILE.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.hero.whatsappLabel}</span>
              </a>

              {/* Language Switcher */}
              <div
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
                role="group"
                aria-label="Language selection"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`inline-flex h-8 items-center gap-1 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    lang === 'en'
                      ? 'bg-blue-900 text-white dark:bg-amber-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <Globe className="h-3 w-3" />
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ur')}
                  className={`inline-flex h-8 items-center rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    lang === 'ur'
                      ? 'bg-blue-900 text-white dark:bg-amber-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  اردو
                </button>
              </div>

              {/* Light / Dark Mode Switch */}
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-blue-900" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div
              className={`flex flex-col justify-center lg:col-span-6 ${isUrdu ? 'text-right' : 'text-left'}`}
              dir={isUrdu ? 'rtl' : 'ltr'}
            >
              <p className="text-xs font-medium text-blue-800 dark:text-amber-400">
                {t.hero.locationLine}
              </p>

              <h1
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                className={`mt-4 font-bold leading-[1.12] tracking-tight text-slate-900 [text-wrap:balance] dark:text-white dark:tracking-wide ${
                  isUrdu ? 'font-urdu leading-[1.65]' : ''
                }`}
              >
                {t.hero.headline}
              </h1>

              <p
                className={`mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 ${
                  isUrdu ? 'font-urdu text-lg' : ''
                }`}
              >
                {t.hero.subtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#admissions"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Google Maps Verified Campus</span>
                <span aria-hidden="true">·</span>
                <span>Montessori to Grade 10</span>
                <span aria-hidden="true">·</span>
                <span>Morning School & Afternoon Academy</span>
              </div>
            </div>

            {/* Hero Visual (16:9 Unique .JPG) */}
            <div className="group lg:col-span-6">
              <ResilientImage
                src="/src/assets/images/hero_campus_classroom_1796292864304.jpg"
                alt="Students learning with a digital smartboard inside The Digital Education School System Burewala"
                aspectClass="aspect-[16/9] lg:h-full"
                className="rounded-xl border border-slate-200 dark:border-slate-800"
                priority
              />
            </div>
          </div>

          {/* Full-Width 4-Column Campus Snapshot Strip Below Hero Split */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Campus Location</div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                90 Arabia Islamia Rd, D Block
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Near Allied Bank, Burewala 61010
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Daily Schedule</div>
              <div className="font-mono-tabular mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                8:00 AM – 7:00 PM
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Monday – Saturday (Sunday Closed)
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Academic Streams</div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                Playgroup to Matric & O-Levels
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                BISE Multan & Cambridge Preparation
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Admission Helpline</div>
              <div className="font-mono-tabular mt-1 text-sm font-semibold text-blue-900 dark:text-amber-400">
                {SCHOOL_PROFILE.phoneDisplay}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Direct Call & WhatsApp Counseling
              </div>
            </div>
          </div>
        </section>

        {/* Academic Programs & Grade Wings */}
        <section
          id="programs"
          className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0D1322]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className={isUrdu ? 'text-right' : 'text-left'} dir={isUrdu ? 'rtl' : 'ltr'}>
                <p className="text-xs font-semibold text-blue-800 dark:text-amber-400">
                  {t.sections.programsEyebrow}
                </p>
                <h2
                  className={`mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white ${
                    isUrdu ? 'font-urdu leading-[1.6]' : ''
                  }`}
                >
                  {t.sections.programsTitle}
                </h2>
              </div>

              {/* Functional Wing Filter Tabs */}
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
                role="tablist"
                aria-label="Filter academic wings"
              >
                {[
                  { id: 'all', label: 'All Wings' },
                  { id: 'early', label: 'Montessori' },
                  { id: 'primary', label: 'Primary' },
                  { id: 'middle', label: 'Middle' },
                  { id: 'secondary', label: 'Secondary' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={wingFilter === tab.id}
                    onClick={() => setWingFilter(tab.id as typeof wingFilter)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      wingFilter === tab.id
                        ? 'bg-blue-900 text-white dark:bg-amber-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {visibleWings.map((wing, index) => (
                <article
                  key={wing.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  {wing.image ? (
                    <ResilientImage
                      src={wing.image}
                      alt={wing.imageAlt || wing.title}
                      aspectClass="aspect-[4/3]"
                    />
                  ) : (
                    /* Bespoke Typographic & Geometric SVG Showcase for Middle School Wing (Zero duplicate images) */
                    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-slate-900 p-8 text-white dark:bg-slate-950">
                      <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-20"
                        viewBox="0 0 300 220"
                        fill="none"
                      >
                        <circle cx="220" cy="70" r="90" stroke="#F59E0B" strokeWidth="1.2" />
                        <circle cx="220" cy="70" r="55" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="4 4" />
                        <path d="M90 190 L220 70 L285 160" stroke="#93C5FD" strokeWidth="1.2" />
                        <rect x="130" y="125" width="44" height="44" stroke="#F59E0B" strokeWidth="1.2" />
                      </svg>
                      <div className="relative z-10 font-mono-tabular text-xs text-amber-400">
                        0{index + 1}. STEM & Analytical Transition
                      </div>
                      <div className="relative z-10">
                        <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                          Grade 6 – Grade 8 Curriculum
                        </div>
                        <p className="mt-2 max-w-md text-sm text-slate-300">
                          Weekly diagnostic testing, English declamation, mathematics problem labs, and introductory
                          programming.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6 sm:p-8" dir={isUrdu ? 'rtl' : 'ltr'}>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-800 dark:text-amber-400">{wing.gradeRange}</span>
                      <span aria-hidden="true">·</span>
                      <span>{wing.ageGroup}</span>
                    </div>

                    <h3
                      className={`mt-2 text-xl font-bold text-slate-900 dark:text-white ${
                        isUrdu ? 'font-urdu leading-[1.7]' : ''
                      }`}
                    >
                      {isUrdu ? wing.titleUr : wing.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 ${
                        isUrdu ? 'font-urdu text-base' : ''
                      }`}
                    >
                      {isUrdu ? wing.summaryUr : wing.summary}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Core Focus: </span>
                      {wing.subjects.join(' · ')}
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleInquireForClass(wing.defaultClassOption)}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-900 px-4 py-2.5 text-xs font-semibold text-blue-900 transition-colors hover:bg-blue-900 hover:text-white whitespace-nowrap dark:border-amber-400 dark:text-amber-400 dark:hover:bg-amber-500 dark:hover:text-slate-950"
                      >
                        <span>{t.sections.inquireBtn}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Campus Facilities & Learning Environment */}
        <section
          id="facilities"
          className="border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#090D16]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className={isUrdu ? 'text-right' : 'text-left'} dir={isUrdu ? 'rtl' : 'ltr'}>
              <p className="text-xs font-semibold text-blue-800 dark:text-amber-400">
                {t.sections.facilitiesEyebrow}
              </p>
              <h2
                className={`mt-2 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white ${
                  isUrdu ? 'font-urdu leading-[1.6]' : ''
                }`}
              >
                {t.sections.facilitiesTitle}
              </h2>
            </div>

            {/* Top 2 Featured Photo Facilities */}
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {CAMPUS_FACILITIES.filter((f) => f.featured).map((facility) => (
                <article
                  key={facility.id}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  {facility.image && (
                    <ResilientImage
                      src={facility.image}
                      alt={facility.imageAlt || facility.title}
                      aspectClass="aspect-[4/3]"
                    />
                  )}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tabular text-xs font-medium text-blue-800 dark:text-amber-400">
                        {facility.metric}
                      </span>
                      <FacilityIcon iconKey={facility.iconKey} />
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      {isUrdu ? facility.titleUr : facility.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {facility.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Remaining 4 Campus Support Infrastructure Cards */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CAMPUS_FACILITIES.filter((f) => !f.featured).map((facility) => (
                <article
                  key={facility.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-6 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <FacilityIcon iconKey={facility.iconKey} />
                      <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                        {facility.metric}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                      {isUrdu ? facility.titleUr : facility.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {facility.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Board Results, Counters & Roll of Honour */}
        <section
          id="results"
          className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0D1322]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className={isUrdu ? 'text-right' : 'text-left'} dir={isUrdu ? 'rtl' : 'ltr'}>
              <p className="text-xs font-semibold text-blue-800 dark:text-amber-400">
                {t.sections.resultsEyebrow}
              </p>
              <h2
                className={`mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white ${
                  isUrdu ? 'font-urdu leading-[1.6]' : ''
                }`}
              >
                {t.sections.resultsTitle}
              </h2>
            </div>

            {/* 4 Key Academic Metrics */}
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <AnimatedCounter
                target={100}
                suffix="%"
                label="Board Exam Pass Record"
                detail="Structured test series & revision camps before BISE Multan exams"
              />
              <AnimatedCounter
                target={22}
                suffix=":1"
                label="Student-to-Teacher Ratio"
                detail="Focused classroom attention and weekly notebook auditing"
              />
              <AnimatedCounter
                target={28}
                suffix="+"
                label="Qualified Subject Specialists"
                detail="M.Sc, B.Ed, and Montessori-certified teaching faculty"
              />
              <AnimatedCounter
                target={11}
                suffix=" Hrs"
                label="Daily Campus & Academy Access"
                detail="Open Monday to Saturday from 8:00 AM through 7:00 PM"
              />
            </div>

            {/* Academic Roll of Honour */}
            <div className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Academic Roll of Honour & Merit Scholarship Holders
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Burewala Campus Merit Recognition
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
                {BOARD_ACHIEVERS.map((achiever) => (
                  <div
                    key={achiever.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>{achiever.session}</span>
                      <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    </div>
                    <h4 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                      {achiever.studentName}
                    </h4>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {achiever.stream}
                    </p>
                    <div className="mt-4 flex items-baseline gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <span className="font-mono-tabular text-2xl font-bold text-blue-900 dark:text-amber-400">
                        {achiever.percentage}
                      </span>
                      <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                        ({achiever.score})
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {achiever.distinction}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Online Admission Inquiry Form + Instant WhatsApp Dispatch */}
        <section
          id="admissions"
          className="border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#090D16]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Admission Guidance Column */}
              <div className="lg:col-span-5" dir={isUrdu ? 'rtl' : 'ltr'}>
                <p className="text-xs font-semibold text-blue-800 dark:text-amber-400">
                  {t.sections.admissionEyebrow}
                </p>
                <h2
                  className={`mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white ${
                    isUrdu ? 'font-urdu leading-[1.6]' : ''
                  }`}
                >
                  {t.sections.admissionTitle}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Complete the registration inquiry below. Once submitted, you receive a registration reference and can
                  send your student details directly to the {SCHOOL_PROFILE.shortName} WhatsApp Admission Desk for
                  immediate test scheduling and fee structure details.
                </p>

                <div className="mt-8 space-y-5 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-blue-900 dark:text-amber-400" />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Merit & Sibling Concessions
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Scholarship discounts available for 90%+ board scorers and families enrolling two or more
                        siblings.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-900 dark:text-amber-400" />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Walk-In Counseling Hours
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Monday to Saturday, 8:00 AM – 7:00 PM at {SCHOOL_PROFILE.street}, {SCHOOL_PROFILE.landmark},{' '}
                        {SCHOOL_PROFILE.area}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Direct WhatsApp Admission Office
                      </div>
                      <a
                        href={`https://wa.me/${SCHOOL_PROFILE.whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-mono-tabular text-xs font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-400"
                      >
                        Chat on WhatsApp ({SCHOOL_PROFILE.phoneDisplay})
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Admission Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleAdmissionSubmit}
                  noValidate
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Student Full Name *
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g., Muhammad Bilal"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guardian-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Father / Guardian Name *
                      </label>
                      <input
                        id="guardian-name"
                        type="text"
                        required
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                        placeholder="e.g., Tariq Mehmood"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guardian-phone"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="guardian-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="font-mono-tabular mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="grade-select"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Applying for Class / Wing *
                      </label>
                      <select
                        id="grade-select"
                        value={selectedGrade}
                        onChange={(e) => setSelectedGrade(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-amber-400"
                      >
                        {CLASS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="previous-school"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Previous School (Optional)
                      </label>
                      <input
                        id="previous-school"
                        type="text"
                        value={previousSchool}
                        onChange={(e) => setPreviousSchool(e.target.value)}
                        placeholder="If transferring from another school"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                        School Van / Transport Required?
                      </span>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        {(['Yes', 'No'] as const).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTransportRequired(option)}
                            className={`rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                              transportRequired === option
                                ? 'border-blue-900 bg-blue-900 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                    >
                      <span>Submit Admission Inquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Instant WhatsApp dispatch available after submission
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Parent & Community Feedback + Google Maps Listing Transparency */}
        <section
          id="reviews"
          className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0D1322]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className={isUrdu ? 'text-right' : 'text-left'} dir={isUrdu ? 'rtl' : 'ltr'}>
                <p className="text-xs font-semibold text-blue-800 dark:text-amber-400">
                  {t.sections.reviewsEyebrow}
                </p>
                <h2
                  className={`mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white ${
                    isUrdu ? 'font-urdu leading-[1.6]' : ''
                  }`}
                >
                  {t.sections.reviewsTitle}
                </h2>
              </div>

              <a
                href={SCHOOL_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate-600 underline underline-offset-4 hover:text-blue-900 dark:text-slate-400 dark:hover:text-amber-400"
              >
                View Verified School Profile on Google Maps
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PARENT_FEEDBACK.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {item.outcome}
                    </div>
                    <blockquote className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-xs font-bold text-white dark:bg-amber-500 dark:text-slate-950"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.parentName}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.relation} · {item.area}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              Note: Per Google Maps policy for primary and general education schools, public star-rating contributions are
              turned off on the Google Maps listing itself; campus location, hours, and phone contact are verified directly
              on Google Maps.
            </p>
          </div>
        </section>

        {/* Visit Our Campus — Interactive Google Map & Campus Hours */}
        <section
          id="campus-map"
          className="border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#090D16]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className={isUrdu ? 'text-right' : 'text-left'} dir={isUrdu ? 'rtl' : 'ltr'}>
              <p className="text-xs font-semibold text-blue-800 dark:text-amber-400">
                {t.sections.mapEyebrow}
              </p>
              <h2
                className={`mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white ${
                  isUrdu ? 'font-urdu leading-[1.6]' : ''
                }`}
              >
                {t.sections.mapTitle}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Interactive Google Map Iframe */}
              <div className="min-h-[380px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
                <iframe
                  title={`Google Map location for ${SCHOOL_PROFILE.name}`}
                  src={SCHOOL_PROFILE.googleMapsEmbedUrl}
                  className="h-full min-h-[380px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {/* Verified Campus Info Card */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {SCHOOL_PROFILE.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {SCHOOL_PROFILE.category} · Plus Code: <span className="font-mono-tabular">{SCHOOL_PROFILE.plusCode}</span>
                  </p>

                  <div className="mt-5 flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-900 dark:text-amber-400" />
                    <span>{SCHOOL_PROFILE.address}</span>
                  </div>

                  {/* Full Weekly Timings */}
                  <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="mb-3 text-xs font-semibold text-slate-900 dark:text-white">
                      Campus Opening & Closing Hours
                    </div>
                    <dl className="space-y-1.5 text-xs">
                      {SCHOOL_PROFILE.weeklyHours.map((row) => (
                        <div key={row.day} className="flex items-center justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">
                            {isUrdu ? row.dayUr : row.day}
                          </dt>
                          <dd
                            className={`font-mono-tabular font-medium ${
                              row.isOpen
                                ? 'text-slate-900 dark:text-slate-200'
                                : 'text-red-700 dark:text-red-400'
                            }`}
                          >
                            {row.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* Campus Direct Actions */}
                <div className="mt-7 space-y-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                  <a
                    href={SCHOOL_PROFILE.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>{t.sections.directionsBtn}</span>
                  </a>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={`tel:${SCHOOL_PROFILE.phoneDisplay.replace(/\s+/g, '')}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span className="font-mono-tabular">{SCHOOL_PROFILE.phoneRaw}</span>
                    </a>

                    <a
                      href={`https://wa.me/${SCHOOL_PROFILE.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Admission Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Academic Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10 text-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="font-display text-base font-bold text-slate-900 dark:text-white">
              {SCHOOL_PROFILE.name}
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {SCHOOL_PROFILE.address} · {SCHOOL_PROFILE.phoneDisplay}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#programs" className="hover:text-blue-900 dark:hover:text-amber-400">
              Programs
            </a>
            <a href="#facilities" className="hover:text-blue-900 dark:hover:text-amber-400">
              Facilities
            </a>
            <a href="#admissions" className="hover:text-blue-900 dark:hover:text-amber-400">
              Admissions
            </a>
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="underline-offset-4 hover:text-blue-900 hover:underline dark:hover:text-amber-400"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('admission')}
              className="underline-offset-4 hover:text-blue-900 hover:underline dark:hover:text-amber-400"
            >
              Admission Policy
            </button>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-7xl border-t border-slate-200 px-4 pt-6 text-xs text-slate-500 sm:px-6 lg:px-8 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} {SCHOOL_PROFILE.name}. All rights reserved.
        </div>
      </footer>

      {/* Confirmation & Policy Modals */}
      <AdmissionConfirmationModal
        submission={submittedRecord}
        onClose={() => setSubmittedRecord(null)}
      />
      <PolicyModal policyType={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
