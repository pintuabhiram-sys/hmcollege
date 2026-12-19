import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu as MenuIcon,
  X,
  CheckCircle2,
  Printer,
  UserRound,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Search,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  FlaskConical,
  Monitor,
  Building2,
  Utensils,
  Home,
  Trophy,
  Wifi,
  Compass,
  Lightbulb
} from 'lucide-react';
import CampusCarousel, { CarouselSlide } from './components/CampusCarousel';
import GreenTouchEffect from './components/GreenTouchEffect';
import ScrollReveal from './components/ScrollReveal';
import { COURSES_SUMMARY, CourseSummary } from './data/feeStructure';

export type GallerySlide = CarouselSlide;

export const OFFICIAL_SLIDES: GallerySlide[] = [
  {
    id: 1,
    src: '/campus-entrance.png',
    title: 'H.M. College of Science and Technology, Manjeri',
    subtitle: 'Main Academic Block & Campus Entrance — Alukkal, Mariyad, Manjeri',
    alt: 'Main entrance and academic building of H.M. College of Science and Technology, Manjeri',
    imageFit: 'cover',
    imagePosition: 'center 45%'
  },
  {
    id: 2,
    src: '/images/gallery-conference.svg',
    title: 'HIMICON 2026 International Conference',
    subtitle: 'Celebrating Academic Excellence & Global Engagement at H.M College, Manjeri',
    alt: 'Illustrated auditorium stage at H.M. College during HIMICON 2026 International Conference, showing emerald curtains, a mountain-landscape presentation screen, and four speakers seated before the stage.',
    imageFit: 'cover'
  },
  {
    id: 3,
    src: '/images/University Rank Holders.png',
    title: 'University of Calicut Rank Holders 2024-25',
    subtitle: 'Liya Fathima (1st Rank, BSc IT) • Haneen (2nd Rank, BSc Zoology) • Mahir (7th Rank, BSc IT)',
    alt: 'Illustrated honours graphic celebrating H.M. College University of Calicut Rank Holders 2024-25, featuring three top-ranking graduates framed beneath a graduation cap emblem and gold stars.',
    imageFit: 'contain',
    frameClassName: 'bg-[radial-gradient(ellipse_at_center,#082752_0%,#031530_100%)]'
  },
  {
    id: 4,
    src: '/images/campus-aerial.svg',
    title: 'Illustrated Campus View & Western Ghats',
    subtitle: 'A local illustration of the green landscape around H.M. College at Alukkal, Mariyad',
    alt: 'Illustrated aerial view of H.M. College at Alukkal, Mariyad, Manjeri, depicting the terracotta-roofed main academic building nestled among green Western Ghats hills, coconut palms, and a curved campus road.',
    imageFit: 'cover'
  },
  {
    id: 5,
    src: '/images/campus-lab.svg',
    title: 'Academic Life, Laboratories & Central Library',
    subtitle: 'State-of-the-art science labs, central library, and student quadrangle.',
    alt: 'Illustrated science laboratory and learning space at H.M. College with tall sunlit windows, laboratory workbenches holding glass flasks, and student study tables.',
    imageFit: 'cover'
  },
  {
    id: 6,
    src: '/images/campus-sports.svg',
    title: 'Sports Facilities & Campus Drive',
    subtitle: 'Multi-purpose Basketball Court, Campus Entrance Gate, and tree-lined campus road',
    alt: 'Illustrated campus sports grounds at H.M. College showing an outdoor green basketball court, basketball hoop, palm trees, and surrounding hills under a bright sky.',
    imageFit: 'cover'
  }
];

type AdmissionApplication = {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  admissionQuota: string;
  category: string;
  mobile: string;
  email: string;
  programmeId: string;
  qualifyingExam: string;
  board: string;
  percentage: string;
  capId: string;
  address: string;
};

type SubmittedAdmissionApplication = AdmissionApplication & {
  reference: string;
  programmeName: string;
};

type StoredApplicationSummary = SubmittedAdmissionApplication & {
  whatsappSent: boolean;
};

type AdmissionDraft = {
  fullName: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  dateOfBirth: string;
  gender: string;
  mobile: string;
  admissionQuota: string;
  category: string;
  email: string;
  programme: string;
  qualification: string;
  board: string;
  marks: string;
  capId: string;
  address: string;
  applicationSummary: StoredApplicationSummary | null;
  whatsappSent: boolean;
  dismissedReminderKey: string;
};

const ADMISSION_DRAFT_KEY = 'hmc_admission_draft_2026';

const EMPTY_ADMISSION_FORM: AdmissionApplication = {
  fullName: '',
  dateOfBirth: '',
  gender: '',
  admissionQuota: '',
  category: '',
  mobile: '',
  email: '',
  programmeId: '',
  qualifyingExam: '',
  board: '',
  percentage: '',
  capId: '',
  address: ''
};

const readString = (value: unknown): string => (typeof value === 'string' ? value : '');

const readAdmissionDraft = (): AdmissionDraft | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(ADMISSION_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const rawSummary = parsed.applicationSummary;
    const summaryRecord = rawSummary && typeof rawSummary === 'object' && !Array.isArray(rawSummary)
      ? (rawSummary as Record<string, unknown>)
      : null;
    const summary: StoredApplicationSummary | null = summaryRecord && readString(summaryRecord.reference)
      ? {
          fullName: readString(summaryRecord.fullName),
          dateOfBirth: readString(summaryRecord.dateOfBirth),
          gender: readString(summaryRecord.gender),
          admissionQuota: readString(summaryRecord.admissionQuota),
          category: readString(summaryRecord.category),
          mobile: readString(summaryRecord.mobile),
          email: readString(summaryRecord.email),
          programmeId: readString(summaryRecord.programmeId) || readString(summaryRecord.programme),
          qualifyingExam: readString(summaryRecord.qualifyingExam) || readString(summaryRecord.qualification),
          board: readString(summaryRecord.board),
          percentage: readString(summaryRecord.percentage) || readString(summaryRecord.marks),
          capId: readString(summaryRecord.capId),
          address: readString(summaryRecord.address),
          programmeName: readString(summaryRecord.programmeName),
          reference: readString(summaryRecord.reference),
          whatsappSent: summaryRecord.whatsappSent === true
        }
      : null;

    const resolvedDateOfBirth = readString(parsed.dateOfBirth) ||
      (readString(parsed.dobDay) && readString(parsed.dobMonth) && readString(parsed.dobYear)
        ? `${readString(parsed.dobDay)}/${readString(parsed.dobMonth)}/${readString(parsed.dobYear)}`
        : summary?.dateOfBirth || '');
    const dobParts = resolvedDateOfBirth.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    return {
      fullName: readString(parsed.fullName),
      dobDay: readString(parsed.dobDay) || dobParts?.[1] || '',
      dobMonth: readString(parsed.dobMonth) || dobParts?.[2] || '',
      dobYear: readString(parsed.dobYear) || dobParts?.[3] || '',
      dateOfBirth: resolvedDateOfBirth,
      gender: readString(parsed.gender),
      mobile: readString(parsed.mobile),
      admissionQuota: readString(parsed.admissionQuota),
      category: readString(parsed.category),
      email: readString(parsed.email),
      programme: readString(parsed.programme) || readString(parsed.programmeId),
      qualification: readString(parsed.qualification) || readString(parsed.qualifyingExam),
      board: readString(parsed.board),
      marks: readString(parsed.marks) || readString(parsed.percentage),
      capId: readString(parsed.capId),
      address: readString(parsed.address),
      applicationSummary: summary,
      whatsappSent: parsed.whatsappSent === true || summary?.whatsappSent === true,
      dismissedReminderKey: readString(parsed.dismissedReminderKey)
    };
  } catch {
    return null;
  }
};

const buildAdmissionDraft = (
  applicationForm: AdmissionApplication,
  dobDay: string,
  dobMonth: string,
  dobYear: string,
  applicationSummary: StoredApplicationSummary | null,
  whatsappSent: boolean,
  dismissedReminderKey: string
): AdmissionDraft => ({
  fullName: applicationForm.fullName,
  dobDay,
  dobMonth,
  dobYear,
  dateOfBirth: applicationForm.dateOfBirth,
  gender: applicationForm.gender,
  mobile: applicationForm.mobile,
  admissionQuota: applicationForm.admissionQuota,
  category: applicationForm.category,
  email: applicationForm.email,
  programme: applicationForm.programmeId,
  qualification: applicationForm.qualifyingExam,
  board: applicationForm.board,
  marks: applicationForm.percentage,
  capId: applicationForm.capId,
  address: applicationForm.address,
  applicationSummary,
  whatsappSent,
  dismissedReminderKey
});

const isAdmissionDraftEmpty = (draft: AdmissionDraft): boolean =>
  !draft.fullName &&
  !draft.dobDay &&
  !draft.dobMonth &&
  !draft.dobYear &&
  !draft.dateOfBirth &&
  !draft.gender &&
  !draft.mobile &&
  !draft.admissionQuota &&
  !draft.category &&
  !draft.email &&
  !draft.programme &&
  !draft.qualification &&
  !draft.board &&
  !draft.marks &&
  !draft.capId &&
  !draft.address &&
  !draft.applicationSummary &&
  !draft.whatsappSent &&
  !draft.dismissedReminderKey;

const getDaysInMonth = (month: string, year: string): number => {
  const monthNumber = Number(month);
  const yearNumber = Number(year);
  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) return 31;
  if (monthNumber === 2) {
    const isLeapYear =
      Boolean(yearNumber) &&
      yearNumber % 4 === 0 &&
      (yearNumber % 100 !== 0 || yearNumber % 400 === 0);
    return isLeapYear ? 29 : 28;
  }
  if ([4, 6, 9, 11].includes(monthNumber)) return 30;
  return 31;
};

const getMobileDigitCount = (value: string): number => {
  const trimmed = value.replace(/[\s()-]/g, '');
  const withoutCountryCode = trimmed.startsWith('+91')
    ? trimmed.slice(3)
    : /^91\d{10}$/.test(trimmed)
      ? trimmed.slice(2)
      : trimmed;
  return withoutCountryCode.replace(/\D/g, '').length;
};

type NoticeDetails = {
  category: string;
  title: string;
  summary: string;
  details: string;
  footnote: string;
};

const ADMISSION_NOTICE: NoticeDetails = {
  category: 'Admissions',
  title: 'CUFGP 2024 Honours',
  summary: 'Calicut University 4-Year Honours admissions open in Science, Commerce & AI.',
  details:
    'CUFGP Admissions 2026: Calicut University Centralised Allotment Process (UGCAP Code: HMC) for Four-Year Honours & Honours with Research programmes active. Contact office: 0483 2767077.',
  footnote: 'UGCAP Code: HMC (2026-27)'
};

const POSTGRADUATE_NOTICE: NoticeDetails = {
  category: 'Postgraduate',
  title: "PGCAP 2026 Master's",
  summary: 'M.Sc Psychology, Geography, Physics, M.Com Finance & MSW Disaster Management open.',
  details:
    'PGCAP Admissions 2026: Calicut University Centralised PG Allotment for M.Sc, M.Com, and MSW Disaster Management open.',
  footnote: 'Office of Admissions'
};

const getCourseDepartmentMeta = (course: CourseSummary) => {
  const id = course.id.toLowerCase();
  if (id === 'bsc-ai' || id === 'bsc-it') {
    return {
      departmentName: 'Department of Computer Science & AI',
      qualification: 'M.Sc. / M.Tech., NET (Academic Qualification)'
    };
  }
  if (id === 'bsc-psy' || id === 'msc-psy') {
    return {
      departmentName: 'Department of Psychology',
      qualification: 'M.Sc., M.Phil. / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-phy' || id === 'msc-phy') {
    return {
      departmentName: 'Department of Physics',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-chem') {
    return {
      departmentName: 'Department of Chemistry',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-math') {
    return {
      departmentName: 'Department of Mathematics',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-geo' || id === 'msc-geo') {
    return {
      departmentName: 'Department of Geography',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-geology') {
    return {
      departmentName: 'Department of Geology',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-zoology') {
    return {
      departmentName: 'Department of Zoology',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (id === 'bsc-botany') {
    return {
      departmentName: 'Department of Botany',
      qualification: 'M.Sc., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (course.category === 'Commerce') {
    return {
      departmentName: 'Department of Commerce & Management',
      qualification: 'M.Com., NET / Ph.D. (Academic Qualification)'
    };
  }
  if (course.category === 'Social Work') {
    return {
      departmentName: 'Department of Social Work',
      qualification: 'MSW, NET / Ph.D. (Academic Qualification)'
    };
  }
  return {
    departmentName: `Department of ${course.category}`,
    qualification: 'Postgraduate / Ph.D. (Academic Qualification)'
  };
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'academics' | 'course' | 'portal' | 'apply'>('home');
  const [activeNavItem, setActiveNavItem] = useState<'home' | 'about' | 'academics' | 'portal' | 'contact' | 'apply'>('home');
  const hasUnsentApplicationRef = useRef(false);
  const currentPageRef = useRef<'home' | 'academics' | 'course' | 'portal' | 'apply'>('home');
  const navigateToRef = useRef<(page: 'home' | 'academics' | 'portal' | 'apply', anchor?: string) => void>(() => {});
  const backGuardArmedRef = useRef(false);
  const [showLeaveApplyModal, setShowLeaveApplyModal] = useState(false);
  const [pendingNavAction, setPendingNavAction] = useState<(() => void) | null>(null);
  const [activeNotice, setActiveNotice] = useState<NoticeDetails | null>(null);
  const noticeModalRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileCoursesExpanded, setMobileCoursesExpanded] = useState(false);
  const [selectedCourseInfo, setSelectedCourseInfo] = useState<CourseSummary | null>(null);
  const [homeCourseTab, setHomeCourseTab] = useState<'all' | 'UG' | 'FYUGP_Science' | 'FYUGP_Commerce' | 'PG'>('all');
  const [courseSearchQuery, setCourseSearchQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  // Gallery slider state
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeLightboxSlide, setActiveLightboxSlide] = useState<GallerySlide | null>(null);

  // Student admission application state
  const [storedDraft] = useState<AdmissionDraft | null>(() => readAdmissionDraft());
  const [applicationForm, setApplicationForm] = useState<AdmissionApplication>(() => ({
    ...EMPTY_ADMISSION_FORM,
    fullName: storedDraft?.fullName || '',
    dateOfBirth: storedDraft?.dateOfBirth || '',
    gender: storedDraft?.gender || '',
    admissionQuota: storedDraft?.admissionQuota || '',
    category: storedDraft?.category || '',
    mobile: storedDraft?.mobile || '',
    email: storedDraft?.email || '',
    programmeId: storedDraft?.programme || '',
    qualifyingExam: storedDraft?.qualification || '',
    board: storedDraft?.board || '',
    percentage: storedDraft?.marks || '',
    capId: storedDraft?.capId || '',
    address: storedDraft?.address || ''
  }));
  const [submittedApplication, setSubmittedApplication] = useState<StoredApplicationSummary | null>(
    storedDraft?.applicationSummary ?? null
  );
  const [whatsappSent, setWhatsappSent] = useState(storedDraft?.whatsappSent ?? false);
  const [dismissedReminderKey, setDismissedReminderKey] = useState(storedDraft?.dismissedReminderKey || '');
  const [dobDay, setDobDay] = useState(storedDraft?.dobDay || '');
  const [dobMonth, setDobMonth] = useState(storedDraft?.dobMonth || '');
  const [dobYear, setDobYear] = useState(storedDraft?.dobYear || '');
  const [mobileError, setMobileError] = useState('');
  const [dobError, setDobError] = useState('');
  const dobDays = Array.from(
    { length: getDaysInMonth(dobMonth, dobYear) },
    (_, i) => String(i + 1).padStart(2, '0')
  );
  const dobMonths = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];
  const dobYears = Array.from({ length: 2010 - 1980 + 1 }, (_, i) => String(2010 - i));

  const armApplyBackGuard = () => {
    if (backGuardArmedRef.current) return;
    backGuardArmedRef.current = true;
    window.history.pushState({ applyTrap: true }, '', '/#apply');
  };

  // Student portal state
  const [portalUsername, setPortalUsername] = useState('');
  const [portalPassword, setPortalPassword] = useState('');
  const [showPortalPassword, setShowPortalPassword] = useState(false);
  const [isLoggedInStudent, setIsLoggedInStudent] = useState(false);

  // Keep routed views and home section navigation in sync with the browser URL.
 const syncNavigationFromUrl = useCallback((event?: Event) => {
    if (
      currentPageRef.current === 'apply' &&
      hasUnsentApplicationRef.current &&
      (event?.type === 'popstate' || window.location.hash.toLowerCase() !== '#apply')
    ) {
      const targetUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const isLeavingToOtherUrl =
        window.location.hash.toLowerCase() !== '#apply' &&
        window.location.pathname.replace(/\/+$/, '') !== '/apply';
      window.history.pushState({ applyTrap: true }, '', '/#apply');
      currentPageRef.current = 'apply';
      setCurrentPage('apply');
      setActiveNavItem('apply');
      setPendingNavAction(() => () => {
        hasUnsentApplicationRef.current = false;
        backGuardArmedRef.current = false;
        setShowLeaveApplyModal(false);
        if (isLeavingToOtherUrl) {
          window.history.replaceState({}, '', targetUrl);
          syncNavigationFromUrl();
        } else {
          navigateToRef.current('home');
        }
      });
      setShowLeaveApplyModal(true);
      return;
    }

    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const hash = window.location.hash.toLowerCase();

    if (hash.startsWith('#course-')) {
      const courseId = hash.slice('#course-'.length);
      const matched = COURSES_SUMMARY.find((c) => c.id.toLowerCase() === courseId);
      if (matched) {
        setSelectedCourseInfo(matched);
        currentPageRef.current = 'course';
        setCurrentPage('course');
        setActiveNavItem('academics');
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        return;
      }
    }
    const routePages: Record<string, 'home' | 'academics' | 'portal' | 'apply' | undefined> = {
      '/academics': 'academics',
      '/courses': 'academics',
      '/student-portal': 'portal',
      '/portal': 'portal',
      '/apply': 'apply',
      '#home': 'home',
      '#academics': 'academics',
      '#academics-programmes': 'academics',
      '#academics-departments': 'academics',
      '#courses': 'academics',
      '#student-portal': 'portal',
      '#portal': 'portal',
      '#apply': 'apply'
    };
    const page: 'home' | 'academics' | 'portal' | 'apply' = routePages[hash] || routePages[path] || 'home';
    currentPageRef.current = page;
    setCurrentPage(page);

    if (page !== 'home') {
      setActiveNavItem(page);
      window.requestAnimationFrame(() => {
        if (page === 'academics' && (hash === '#academics-programmes' || hash === '#courses')) {
          document.getElementById('academics-programmes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      const sectionItems: Record<string, 'home' | 'about' | 'contact'> = {
        '#about': 'about',
        '#contact': 'contact'
      };
      setActiveNavItem(sectionItems[hash] || 'home');
      const targetId = hash === '#top' || hash === '' ? 'home' : hash.slice(1);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const hash = window.location.hash.toLowerCase();
    const isApplyRoute = path === '/apply' || hash === '#apply';
    if (!isApplyRoute || window.history.length > 1) return;
    const originalUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.history.replaceState({ hmcBaseHome: true }, '', '/#home');
    window.history.pushState({ hmcApplyEntry: true }, '', originalUrl);
  }, []);

  useEffect(() => {
    syncNavigationFromUrl();
    window.addEventListener('popstate', syncNavigationFromUrl);
    window.addEventListener('hashchange', syncNavigationFromUrl);
    return () => {
      window.removeEventListener('popstate', syncNavigationFromUrl);
      window.removeEventListener('hashchange', syncNavigationFromUrl);
    };
  }, [syncNavigationFromUrl]);

  // Observe the hero and the footer contact anchor on the home page.
  useEffect(() => {
    if (currentPage !== 'home') return;

    const sectionItems: Array<[string, 'home' | 'about' | 'contact']> = [
      ['home', 'home'],
      ['about', 'about'],
      ['contact', 'contact']
    ];
    const observedSections = sectionItems
      .map(([id, item]) => ({ element: document.getElementById(id), item }))
      .filter((section): section is { element: HTMLElement; item: 'home' | 'about' | 'contact' } => Boolean(section.element));

    if (!('IntersectionObserver' in window) || observedSections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      const path = window.location.pathname.replace(/\/+$/, '') || '/';
      if (path === '/apply' || window.location.hash.toLowerCase() === '#apply') return;
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top - 120) - Math.abs(b.boundingClientRect.top - 120));
      const active = observedSections.find((section) => section.element === visible[0]?.target);
      if (active) setActiveNavItem(active.item);
    }, { rootMargin: '-100px 0px -62% 0px', threshold: 0 });

    observedSections.forEach(({ element }) => observer.observe(element));
    return () => observer.disconnect();
  }, [currentPage]);

  const hasUnsentApplication =
    currentPage === 'apply' &&
    !whatsappSent &&
    Boolean(
      applicationForm.fullName.trim() ||
      applicationForm.dateOfBirth.trim() ||
      applicationForm.mobile.trim() ||
      applicationForm.email.trim() ||
      applicationForm.gender ||
      applicationForm.admissionQuota ||
      applicationForm.category ||
      applicationForm.qualifyingExam ||
      applicationForm.board ||
      applicationForm.percentage.trim() ||
      applicationForm.capId.trim() ||
      applicationForm.address.trim() ||
      dobDay ||
      dobMonth ||
      dobYear ||
      submittedApplication
    );

  useEffect(() => {
    hasUnsentApplicationRef.current = hasUnsentApplication;
  }, [hasUnsentApplication]);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    if (whatsappSent) backGuardArmedRef.current = false;
  }, [whatsappSent]);

  const navigateTo = (page: 'home' | 'academics' | 'portal' | 'apply', anchor?: string) => {
    const performNavigation = () => {
      const routeHashes: Record<'academics' | 'portal' | 'apply', string> = {
        academics: anchor ? `#${anchor.replace(/^#/, '')}` : '#academics',
        portal: '#student-portal',
        apply: '#apply'
      };
      const destination = page === 'home'
        ? `/${anchor ? `#${anchor.replace(/^#/, '')}` : '#home'}`
        : `/${routeHashes[page]}`;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (page === 'apply') {
        if (currentUrl !== '/#apply') window.history.pushState({}, '', '/#apply');
        
      } else {
        backGuardArmedRef.current = false;
        if (currentUrl !== destination) window.history.pushState({}, '', destination);
      }

      currentPageRef.current = page;
      setCurrentPage(page);
      setActiveNavItem(page === 'home' ? (anchor === 'contact' ? 'contact' : anchor === 'about' ? 'about' : 'home') : page);
      setMenuOpen(false);
      window.requestAnimationFrame(() => {
        if (page === 'home') {
          document.getElementById(anchor?.replace(/^#/, '') || 'home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (page === 'academics' && anchor) {
          document.getElementById(anchor.replace(/^#/, ''))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    };

    if (hasUnsentApplicationRef.current && page !== 'apply') {
      setPendingNavAction(() => () => {
        backGuardArmedRef.current = false;
        setShowLeaveApplyModal(false);
        performNavigation();
      });
      setShowLeaveApplyModal(true);
      return;
    }

    performNavigation();
  };
  navigateToRef.current = navigateTo;

  const openCoursePage = (course: CourseSummary) => {
    const performOpenCourse = () => {
      const destination = `/#course-${course.id}`;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (currentUrl !== destination) window.history.pushState({}, '', destination);

      setSelectedCourseInfo(course);
      currentPageRef.current = 'course';
      setCurrentPage('course');
      setActiveNavItem('academics');
      setMenuOpen(false);
      setMobileCoursesExpanded(false);
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    };

    if (hasUnsentApplicationRef.current && currentPageRef.current === 'apply') {
      setPendingNavAction(() => () => {
        backGuardArmedRef.current = false;
        setShowLeaveApplyModal(false);
        performOpenCourse();
      });
      setShowLeaveApplyModal(true);
      return;
    }

    performOpenCourse();
  };

  const openApplicationForm = (programmeId?: string) => {
    if (programmeId) {
      setApplicationForm((current) => ({ ...current, programmeId }));
    }
    navigateTo('apply');
  };

  const updateApplicationField = (field: keyof AdmissionApplication, value: string) => {
    setApplicationForm((current) => ({ ...current, [field]: value }));
  };

  const clearApplicationForm = () => {
    setApplicationForm({ ...EMPTY_ADMISSION_FORM });
    setDobDay('');
    setDobMonth('');
    setDobYear('');
    setSubmittedApplication(null);
    setWhatsappSent(false);
    setDismissedReminderKey('');
    setMobileError('');
    setDobError('');
    backGuardArmedRef.current = false;
  };

  useEffect(() => {
    setApplicationForm((current) => ({
      ...current,
      dateOfBirth: dobDay && dobMonth && dobYear ? `${dobDay}/${dobMonth}/${dobYear}` : ''
    }));
  }, [dobDay, dobMonth, dobYear]);

  useEffect(() => {
    if (dobDay && Number(dobDay) > getDaysInMonth(dobMonth, dobYear)) {
      setDobDay('');
    }
  }, [dobDay, dobMonth, dobYear]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const draft = buildAdmissionDraft(
      applicationForm,
      dobDay,
      dobMonth,
      dobYear,
      submittedApplication,
      whatsappSent,
      dismissedReminderKey
    );
    try {
      if (isAdmissionDraftEmpty(draft)) {
        window.sessionStorage.removeItem(ADMISSION_DRAFT_KEY);
      } else {
        window.sessionStorage.setItem(ADMISSION_DRAFT_KEY, JSON.stringify(draft));
      }
    } catch {
      return;
    }
  }, [applicationForm, dobDay, dobMonth, dobYear, submittedApplication, whatsappSent, dismissedReminderKey]);

  useEffect(() => {
    if (!hasUnsentApplication) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsentApplication]);

  useEffect(() => {
    if (!activeLightboxSlide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightboxSlide(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxSlide]);

  useEffect(() => {
    if (!activeNotice) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusable = () =>
      Array.from(
        noticeModalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
    focusable()[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveNotice(null);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeNotice]);

  const createApplicationSummary = (form: AdmissionApplication): StoredApplicationSummary => {
    const programme = COURSES_SUMMARY.find((course) => course.id === form.programmeId);
    return {
      ...form,
      programmeName: programme?.name || '',
      reference: `HMC-APP-2026-${Date.now().toString().slice(-6)}`,
      whatsappSent: true
    };
  };

  const buildApplicationWhatsAppUrl = (application: SubmittedAdmissionApplication) =>
    `https://wa.me/918075611845?text=${encodeURIComponent([
      `Student Admission Application — ${application.reference}`,
      `Student Name: ${application.fullName}`,
      `Date of Birth: ${application.dateOfBirth || '-'}`,
      `Gender: ${application.gender || '-'}`,
      `Mobile / WhatsApp: ${application.mobile}`,
      `Admission Quota: ${application.admissionQuota || '-'}`,
      `Community / Reservation Category: ${application.category || '-'}`,
      `Email: ${application.email || '-'}`,
      `Programme: ${application.programmeName}`,
      `Qualifying Examination: ${application.qualifyingExam || '-'}`,
      `Stream / Board: ${application.board || '-'}`,
      `Aggregate: ${application.percentage ? `${application.percentage}%` : '-'}`,
      `CAP ID: ${application.capId || 'Not registered yet'}`,
      `Address / Place: ${application.address || '-'}`
    ].join('\n'))}`;

  const sendApplicationViaWhatsApp = (application: SubmittedAdmissionApplication) => {
    window.open(buildApplicationWhatsAppUrl(application), '_blank', 'noopener,noreferrer');
    setWhatsappSent(true);
    setSubmittedApplication((current) => current
      ? { ...current, whatsappSent: true }
      : { ...application, whatsappSent: true });
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextMobileError =
      getMobileDigitCount(applicationForm.mobile) < 10
        ? 'Enter a valid mobile number with at least 10 digits (a +91 prefix is fine).'
        : '';
    const nextDobError =
      dobDay && Number(dobDay) > getDaysInMonth(dobMonth, dobYear)
        ? 'Select a valid day for the chosen birth month and year.'
        : '';
    setMobileError(nextMobileError);
    setDobError(nextDobError);
    if (nextMobileError || nextDobError) return;
    const summary = createApplicationSummary(applicationForm);
    setSubmittedApplication(summary);
    sendApplicationViaWhatsApp(summary);
  };

  const applicationReminderKey = [
    applicationForm.fullName.trim(),
    applicationForm.mobile.trim(),
    submittedApplication?.reference || ''
  ].join('|');
  const hasApplicationProgress = Boolean(
    applicationForm.fullName.trim() || applicationForm.mobile.trim() || submittedApplication
  );
  const showUnsentApplicationReminder =
    currentPage === 'home' &&
    !whatsappSent &&
    hasApplicationProgress &&
    dismissedReminderKey !== applicationReminderKey;

  const handlePortalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedInStudent(true);
  };

  const normalizeCourseSearch = (value: string) =>
    value.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();

  const normalizedCourseQuery = normalizeCourseSearch(courseSearchQuery);

  const matchesCourseQuery = (course: CourseSummary) => {
    if (!normalizedCourseQuery) return true;
    const degreeKeywords =
      course.degree === 'PG'
        ? 'pg postgraduate masters'
        : 'ug undergraduate fyugp cufgp honours';
    const searchableText = normalizeCourseSearch(
      `${course.name} ${course.category} ${course.programType} ${degreeKeywords}`
    );
    return searchableText.includes(normalizedCourseQuery);
  };

  const filteredAllCourses = COURSES_SUMMARY.filter(matchesCourseQuery);

  const scienceCourses = filteredAllCourses.filter(
    (course) => (course.degree === 'UG' || course.programType === 'FYUGP') && course.category === 'Science'
  );
  const commerceCourses = filteredAllCourses.filter(
    (course) => (course.degree === 'UG' || course.programType === 'FYUGP') && course.category === 'Commerce'
  );
  const postgraduateCourses = filteredAllCourses.filter((course) => course.degree === 'PG');

  const ugCourses = COURSES_SUMMARY.filter(
    (course) => course.degree === 'UG' || course.programType === 'FYUGP'
  );
  const pgCourses = COURSES_SUMMARY.filter((course) => course.degree === 'PG');

  const visibleTabCourseCount =
    homeCourseTab === 'UG'
      ? scienceCourses.length + commerceCourses.length
      : homeCourseTab === 'FYUGP_Science'
      ? scienceCourses.length
      : homeCourseTab === 'FYUGP_Commerce'
        ? commerceCourses.length
        : homeCourseTab === 'PG'
          ? postgraduateCourses.length
          : filteredAllCourses.length;

  const handleSelectCourseTab = (tab: 'all' | 'UG' | 'FYUGP_Science' | 'FYUGP_Commerce' | 'PG') => {
    setHomeCourseTab(tab);
    setExpandedGroups({});
  };

  const revealDelay = (index: number) => (index % 4) * 80;

  const toggleGroupExpanded = (groupKey: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  const renderProgrammeCards = (courses: CourseSummary[]) => (
    <div className="course-card-grid">
      {courses.map((course, index) => (
        <ScrollReveal key={course.id} delay={revealDelay(index)}>
          <button
            type="button"
            className="course-card"
            data-course-id={course.id}
            onClick={() => openCoursePage(course)}
            title="Click to view course specifications and fee details"
          >
            <div className="course-card-media">
              <img
                src={course.image}
                alt={course.name}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="course-card-top">
              <span className="course-card-name">{course.name}</span>
            </div>
            <div className="course-card-tags">
              <span className={`dept-tag dept-${course.category.toLowerCase().replace(/\s+/g, '-')}`}>
                {course.category}
              </span>
            </div>
            <p className="course-description line-clamp-2">{course.summary}</p>
            <span className="course-seats">{course.seats}</span>
          </button>
        </ScrollReveal>
      ))}
    </div>
  );

  const renderProgrammeGroup = (groupKey: string, title: string, courses: CourseSummary[], initialCount?: number) => {
    if (courses.length === 0) return null;
    const isExpanded = Boolean(expandedGroups[groupKey]);
    const hasMore = initialCount !== undefined && courses.length > initialCount;
    const visibleCourses = hasMore && !isExpanded ? courses.slice(0, initialCount) : courses;

    return (
      <div className="programme-group">
        <ScrollReveal delay={0}>
          <h3>{title}</h3>
        </ScrollReveal>
        {renderProgrammeCards(visibleCourses)}
        {hasMore && (
          <div className="programme-more-wrap">
            <button
              type="button"
              onClick={() => toggleGroupExpanded(groupKey)}
              className="btn s programme-more-btn"
              aria-expanded={isExpanded}
            >
              <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <GreenTouchEffect />
      {/* ---------------------------------------------------------------------
          HEADER (Exact collegiate styling with official logo)
          --------------------------------------------------------------------- */}
      <header>
        <div className="wrap nav">
          <a
            className="logo"
            href="/#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <img
              src="/logo.png"
              alt="H.M College Logo"
              loading="eager"
              className="h-14 w-auto object-contain mix-blend-multiply"
            />
            <div>
              H.M College<small>of Science and Technology, Manjeri</small>
            </div>
          </a>

          <nav aria-label="Main">
            <ul id="menu" className={menuOpen ? 'open' : ''}>
              <li>
                <a
                  href="/#home"
                  className={`nav-link ${activeNavItem === 'home' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'home' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('home');
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className={`nav-link ${activeNavItem === 'about' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'about' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('home', 'about');
                    setMenuOpen(false);
                  }}
                >
                  About Us
                </a>
              </li>
              <li className="nav-dropdown">
                <a
                  href="/#academics"
                  className={`nav-link ${activeNavItem === 'academics' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'academics' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('all');
                    navigateTo('academics');
                  }}
                >
                  Academics
                </a>
                <div className="nav-dropdown-menu" role="menu">
                  {[
                    { label: 'UG Courses', courses: ugCourses, tab: 'UG' as const },
                    { label: 'PG Courses', courses: pgCourses, tab: 'PG' as const }
                  ].map(({ label, courses, tab }) => (
                    <div className="nav-dropdown-parent" key={label}>
                      <button
                        type="button"
                        className="nav-dropdown-item"
                        role="menuitem"
                        aria-haspopup="true"
                        onClick={() => {
                          handleSelectCourseTab(tab);
                          setMenuOpen(false);
                          navigateTo('academics', 'academics-programmes');
                        }}
                      >
                        <span className="nav-dropdown-label">{label}</span>
                      </button>
                      <div className="nav-dropdown-flyout" role="menu" aria-label={label}>
                        {courses.map((course) => (
                          <button
                            key={course.id}
                            type="button"
                            className="nav-dropdown-course-item"
                            role="menuitem"
                            onClick={() => openCoursePage(course)}
                          >
                            {course.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </li>
              <li className="nav-mobile-courses-wrap">
                <button
                  type="button"
                  className="nav-mobile-courses-toggle"
                  onClick={() => setMobileCoursesExpanded(!mobileCoursesExpanded)}
                >
                  Academics
                  <span className="nav-mobile-courses-arrow" aria-hidden="true">
                    {mobileCoursesExpanded ? '▲' : '▼'}
                  </span>
                </button>
                {mobileCoursesExpanded && (
                  <div className="nav-mobile-courses-panel">
                    <button
                      type="button"
                      className="nav-mobile-category"
                      onClick={() => {
                        setMenuOpen(false);
                        setMobileCoursesExpanded(false);
                        navigateTo('academics');
                      }}
                    >
                      Academics Overview &amp; Departments
                    </button>
                    <button
                      type="button"
                      className="nav-mobile-category"
                      onClick={() => {
                        handleSelectCourseTab('UG');
                        setMenuOpen(false);
                        setMobileCoursesExpanded(false);
                        navigateTo('academics', 'academics-programmes');
                      }}
                    >
                      UG Courses
                    </button>
                    {mobileCoursesExpanded && ugCourses.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        className="nav-mobile-course"
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileCoursesExpanded(false);
                          openCoursePage(course);
                        }}
                      >
                        {course.name}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="nav-mobile-category"
                      onClick={() => {
                        handleSelectCourseTab('PG');
                        setMenuOpen(false);
                        setMobileCoursesExpanded(false);
                        navigateTo('academics', 'academics-programmes');
                      }}
                    >
                      PG Courses
                    </button>
                    {mobileCoursesExpanded && pgCourses.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        className="nav-mobile-course"
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileCoursesExpanded(false);
                          openCoursePage(course);
                        }}
                      >
                        {course.name}
                      </button>
                    ))}
                  </div>
                )}
              </li>
              <li>
                <a
                  href="/#student-portal"
                  className={`nav-link ${activeNavItem === 'portal' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'portal' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('portal');
                  }}
                >
                  Student portal
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  className={`nav-link ${activeNavItem === 'contact' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'contact' ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('home', 'contact');
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              id="mb"
              type="button"
              className="nav-menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X className="nav-menu-toggle-icon" aria-hidden="true" />
              ) : (
                <MenuIcon className="nav-menu-toggle-icon" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          PAGE VIEW: HOME
          ===================================================================== */}
      {currentPage === 'home' && (
        <main id="top">
          {/* -----------------------------------------------------------------
              HERO SECTION: CAMPUS & ACADEMIC HIGHLIGHTS
              ----------------------------------------------------------------- */}
          <div id="home" className="hero-wrapper relative overflow-hidden">
            <CampusCarousel
              slides={OFFICIAL_SLIDES.slice(0, 1)}
              activeIndex={activeSlideIndex}
              onChangeIndex={setActiveSlideIndex}
              onOpenLightbox={setActiveLightboxSlide}
              isLightboxOpen={Boolean(activeLightboxSlide)}
              autoplayIntervalMs={4500}
            />

            {showUnsentApplicationReminder && (
              <div className="wrap">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    margin: '18px 0',
                    padding: '12px 14px',
                    border: '1px solid #f3c9a6',
                    borderRadius: '12px',
                    background: '#fff8f1',
                    color: '#7c3f1d',
                    fontSize: '14px'
                  }}
                >
                  <CheckCircle2 style={{ width: '18px', height: '18px', flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ flex: '1 1 320px', fontWeight: 600 }}>
                    You have an unsent 2026 Admission Application — Complete &amp; Send to Office
                  </span>
                  <button
                    type="button"
                    className="btn p"
                    style={{ padding: '8px 14px' }}
                    onClick={() => navigateTo('apply')}
                  >
                    Complete &amp; Send
                  </button>
                  <button
                    type="button"
                    aria-label="Dismiss unsent application reminder"
                    onClick={() => setDismissedReminderKey(applicationReminderKey)}
                    style={{
                      display: 'inline-flex',
                      padding: '4px',
                      border: 0,
                      background: 'transparent',
                      color: 'inherit',
                      cursor: 'pointer'
                    }}
                  >
                    <X style={{ width: '16px', height: '16px' }} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <section aria-label="Academic programme highlights" className="course-count-strip">
            <div className="wrap">
              <ScrollReveal className="course-count-reveal">
              <div className="course-count-panel">
                <div className="course-count-heading">
                  <span className="course-count-eyebrow">Find your path</span>
                  <h2>Programmes for every ambition</h2>
                </div>
                <div className="course-count-items">
                  <div className="course-count-item"><strong>{ugCourses.length}</strong><span>Undergraduate<br />programmes</span></div>
                  <div className="course-count-item"><strong>{pgCourses.length}</strong><span>Postgraduate<br />programmes</span></div>
                  <div className="course-count-item"><strong>{COURSES_SUMMARY.length}</strong><span>Programmes<br />to explore</span></div>
                </div>
                <button type="button" className="course-count-link" onClick={() => navigateTo('academics', 'academics-programmes')}>
                  Explore courses <ArrowRight aria-hidden="true" size={17} />
                </button>
              </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ---------------------------------------------------------------------
              ABOUT SECTION (Minimal Editorial: Principal & Manager's Thought)
              --------------------------------------------------------------------- */}
          <section id="about" className="bg-white border-t border-gray-200 py-20">
            <div className="wrap">
              <ScrollReveal delay={0}>
                <div className="mb-8 text-center">
                  <span className="inline-flex items-center rounded-full bg-[#E8F5EE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">Leadership</span>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] md:text-4xl">Thoughts</h2>
                </div>
              </ScrollReveal>
              <div className="grid gap-8 lg:grid-cols-2">
              <ScrollReveal delay={0} className="leadership-left-reveal">
                <article className="leadership-message-card h-full rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:p-9">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 md:gap-8">
                  <div
                    aria-hidden="true"
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#F9FAFB] border border-gray-200 flex flex-col items-center justify-center shrink-0 text-center px-3"
                  >
                    <UserRound className="w-8 h-8 text-[#065F46]" strokeWidth={1.5} />
                    <span className="mt-2 text-[10px] font-medium uppercase tracking-widest text-[#475569]">
                      Principal
                    </span>
                  </div>
                  <div className="border-l-2 border-[#065F46] pl-6">
                    <span className="block text-xs font-semibold uppercase tracking-widest text-[#065F46] mb-3">
                      Principal&apos;s Thought
                    </span>
                    <blockquote className="font-[Figtree,sans-serif] text-lg md:text-xl font-normal leading-relaxed text-[#0F172A] tracking-normal m-0">
                      We are committed to quality education, practical learning, and personal guidance. Our goal is to help every student grow in knowledge, confidence, and character.
                    </blockquote>
                    <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                      <strong className="font-semibold text-[#0F172A]">Mrs. Shabana (M.A.)</strong>
                      <span className="text-[#475569]">Principal, H.M. College of Science and Technology</span>
                    </p>
                  </div>
                </div>
                </article>
              </ScrollReveal>

              <ScrollReveal delay={80} className="leadership-right-reveal">
                <article className="leadership-message-card h-full rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:p-9">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 md:gap-8">
                  <div
                    aria-hidden="true"
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#F9FAFB] border border-gray-200 flex flex-col items-center justify-center shrink-0 text-center px-3"
                  >
                    <span className="font-['Bricolage_Grotesque',Figtree,sans-serif] text-2xl font-bold tracking-wide text-[#065F46] leading-none">
                      AB
                    </span>
                    <span className="mt-1.5 text-[10px] font-medium uppercase tracking-widest text-[#475569]">
                      Founding Member
                    </span>
                  </div>
                  <div className="border-l-2 border-[#065F46] pl-6">
                    <span className="block text-xs font-semibold uppercase tracking-widest text-[#065F46] mb-3">
                      Manager&apos;s Thought
                    </span>
                    <blockquote className="font-[Figtree,sans-serif] text-lg md:text-xl font-normal leading-relaxed text-[#0F172A] tracking-normal m-0">
                      We aim to provide a supportive learning environment where students can build strong skills, explore their interests, and prepare for meaningful careers and service to society.
                    </blockquote>
                    <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                      <strong className="font-semibold text-[#0F172A]">Abdul Basheer K.P.</strong>
                      <span className="text-[#475569]">Manager, H.M. College of Science and Technology, Manjeri</span>
                    </p>
                  </div>
                </div>
                </article>
              </ScrollReveal>
              </div>
            </div>
          </section>

          <section id="vision-mission" className="bg-[#F8FAF9] border-t border-gray-200 py-16 md:py-20">
            <div className="wrap">
              <ScrollReveal delay={0}>
                <div className="vision-feature-card relative overflow-hidden rounded-3xl border border-[#D7E8E0] bg-white p-7 shadow-[0_18px_55px_rgba(6,95,70,0.12)] md:p-10">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#DDF3E8] opacity-70 blur-3xl" />
                  <div className="relative">
                    <div className="mb-8 text-center">
                      <span className="inline-flex items-center rounded-full bg-[#E8F5EE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">Our direction</span>
                      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] md:text-4xl">Vision &amp; Mission</h2>
                      <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#475569]">The purpose that guides learning, discovery, and service at H.M. College.</p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <article className="vision-mission-card rounded-2xl border border-[#DCEBE3] bg-[#F8FCF9] p-6 md:p-7">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E2F2E9] text-[#065F46]"><Compass aria-hidden="true" className="h-6 w-6" /></div>
                        <h3 className="mb-3 text-xl font-bold text-[#065F46]">Our Vision</h3>
                        <p className="m-0 leading-relaxed text-[#334155]">To nurture a vibrant academic community where scientific inquiry, humanistic values, and future-ready learning empower students to become thoughtful, innovative contributors to society.</p>
                      </article>
                      <article className="vision-mission-card rounded-2xl border border-[#DCEBE3] bg-[#F8FCF9] p-6 md:p-7">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E2F2E9] text-[#065F46]"><Lightbulb aria-hidden="true" className="h-6 w-6" /></div>
                        <h3 className="mb-3 text-xl font-bold text-[#065F46]">Our Mission</h3>
                        <p className="m-0 leading-relaxed text-[#334155]">To provide inclusive, high-quality education through dedicated teaching, modern learning facilities, and meaningful mentorship—helping every student build knowledge, confidence, and a commitment to serve.</p>
                      </article>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <section id="goals-objectives" className="bg-white border-t border-gray-200 py-16 md:py-20">
            <div className="wrap">
              <ScrollReveal delay={0}>
                <div className="goals-objectives-panel rounded-3xl border border-[#D7E8E0] bg-[#F8FCF9] p-7 md:p-10">
                  <div className="mb-8 text-center">
                    <span className="inline-flex items-center rounded-full bg-[#E8F5EE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">Our commitment</span>
                    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] md:text-4xl">Goals &amp; Objectives</h2>
                    <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#475569]">What we work toward every day to help students learn, grow, and contribute.</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      'Deliver accessible, high-quality education grounded in strong academic foundations.',
                      'Build practical, digital, and critical-thinking skills for further study and meaningful work.',
                      'Encourage curiosity, research, creativity, and lifelong learning.',
                      'Support students through inclusive teaching, mentoring, and a safe campus community.',
                      'Promote integrity, respect, environmental responsibility, and service to society.',
                      'Strengthen links with families, communities, and the wider world of learning and work.'
                    ].map((objective, index) => (
                      <article key={objective} className="goal-objective-card rounded-2xl border border-[#DCEBE3] bg-white p-5">
                        <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F5EE] text-sm font-bold text-[#065F46]">{String(index + 1).padStart(2, '0')}</span>
                        <p className="m-0 leading-relaxed text-[#334155]">{objective}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ---------------------------------------------------------------------
              NOTICE BOARD
              --------------------------------------------------------------------- */}
          <section id="notices">
            <div className="wrap">
              <ScrollReveal delay={0}>
              <h2 className="sh">On the notice board</h2>
              <p className="sub">Pinned updates, newest first.</p>
              </ScrollReveal>
              <div className="board">
                <ScrollReveal delay={0}>
                <div
                  className="note"
                  role="button"
                  tabIndex={0}
                  aria-label="Read CUFGP 2024 Honours admission notice"
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveNotice(ADMISSION_NOTICE); } }}
                  onClick={() => setActiveNotice(ADMISSION_NOTICE)}
                >
                  <span className="note-category">Admissions</span>
                  <b>CUFGP 2024 Honours</b>
                  <span>Calicut University 4-Year Honours admissions open in Science, Commerce &amp; AI.</span>
                  <br />
                  <small>UGCAP Code: HMC (2026-27)</small>
                </div>
                </ScrollReveal>
                <ScrollReveal delay={80}>
                <div
                  className="note"
                  role="button"
                  tabIndex={0}
                  aria-label="View B.Sc. AI Honours programme details"
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const aiCourse = COURSES_SUMMARY.find(c => c.id === 'bsc-ai'); if (aiCourse) openCoursePage(aiCourse); } }}
                  onClick={() => {
                    const aiCourse = COURSES_SUMMARY.find(c => c.id === 'bsc-ai');
                    if (aiCourse) openCoursePage(aiCourse);
                  }}
                >
                  <span className="note-category">Flagship programme</span>
                  <b>B.Sc. AI Honours Enrolling</b>
                  <span>Flagship Artificial Intelligence &amp; Machine Learning curriculum under CUFGP Scheme.</span>
                  <br />
                  <small>Click to view modules</small>
                </div>
                </ScrollReveal>
                <ScrollReveal delay={160}>
                <div
                  className="note"
                  role="button"
                  tabIndex={0}
                  aria-label="Read PGCAP 2026 postgraduate admission notice"
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveNotice(POSTGRADUATE_NOTICE); } }}
                  onClick={() => setActiveNotice(POSTGRADUATE_NOTICE)}
                >
                  <span className="note-category">Postgraduate</span>
                  <b>PGCAP 2026 Master&apos;s</b>
                  <span>M.Sc Psychology, Geography, Physics, M.Com Finance &amp; MSW Disaster Management open.</span>
                  <br />
                  <small>Office of Admissions</small>
                </div>
                </ScrollReveal>
                <ScrollReveal delay={240}>
                <div className="note" role="button" tabIndex={0} aria-label="View University of Calicut Rank Holders 2024-25" onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveLightboxSlide(OFFICIAL_SLIDES[2]); } }} onClick={() => setActiveLightboxSlide(OFFICIAL_SLIDES[2])}>
                  <span className="note-category">Achievements</span>
                  <b>Rank Holders 2024-25</b>
                  <span>Celebrating 1st &amp; 7th Rank in BSc IT and 2nd Rank in BSc Zoology under Calicut University.</span>
                  <br />
                  <small>Click to view honours</small>
                </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------------
              CAMPUS SECTION (Spacious 2-Column Grid + Clean Campus Photo Below)
              --------------------------------------------------------------------- */}
          <section id="campus" className="bg-white border-t border-gray-200 py-20">
            <div className="wrap">
              <ScrollReveal delay={0}>
                <div className="max-w-2xl">
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A]">
                    Life on campus
                  </h2>
                  <p className="mt-2 text-base text-[#475569]">
                    Everything a student needs is within the same grounds.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={60} className="campus-facilities-reveal">
                <div className="campus-facilities-card mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                  {[
                    {
                      icon: BookOpen,
                      title: 'Central Library',
                      description: 'Academic volumes, reference journals, and quiet reading rooms.'
                    },
                    {
                      icon: FlaskConical,
                      title: 'Science Laboratories',
                      description: 'Dedicated physics, chemistry, botany, zoology, and psychology labs.'
                    },
                    {
                      icon: Monitor,
                      title: 'Computer Lab',
                      description: 'Modern workstations configured for AI, data science, and programming.'
                    },
                    {
                      icon: Building2,
                      title: 'Auditorium (Abdurahiman Hall)',
                      description: 'Main venue for conferences, seminars, and cultural gatherings.'
                    },
                    {
                      icon: Utensils,
                      title: 'Cafeteria',
                      description: 'Clean, welcoming campus dining and refreshments throughout the day.'
                    },
                    {
                      icon: Home,
                      title: "Girls' Hostel",
                      description: 'Safe, supervised residential accommodation within campus grounds.'
                    },
                    {
                      icon: Trophy,
                      title: 'Multi-Purpose Basketball Court',
                      description: 'Outdoor court supporting athletics, tournaments, and student fitness.'
                    },
                    {
                      icon: Wifi,
                      title: 'High-Speed Optical Wi-Fi',
                      description: 'Campus-wide fiber connectivity for research and digital learning.'
                    }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="campus-facility-item flex items-start gap-4 pb-5 border-b">
                        <Icon className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-[#0F172A]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120}>
                <img
                  src="/images/campus-aerial.svg"
                  alt="Illustrated view of H.M. College campus among the green hills around Manjeri"
                  loading="lazy"
                  className="mt-14 block h-[220px] w-full rounded-2xl border border-emerald-200/60 object-cover shadow-[0_8px_30px_rgba(16,185,129,0.12)] sm:h-[280px]"
                />
              </ScrollReveal>
            </div>
          </section>

        </main>
      )}

      {/* =====================================================================
          PAGE VIEW: DEDICATED ACADEMICS PAGE
          ===================================================================== */}
      {currentPage === 'academics' && (
        <main id="academics-page" className="academics-page">
          <section id="academics-programmes" className="band academics-programmes-band">
            <div className="wrap">
              <ScrollReveal delay={0}>
              <div className="courses-header-bar">
                <h1 className="sh">All Academic Programmes</h1>

                <div className="course-search-wrap" role="search">
                  <Search className="course-search-icon" aria-hidden="true" />
                  <input
                    type="search"
                    value={courseSearchQuery}
                    onChange={(e) => setCourseSearchQuery(e.target.value)}
                    placeholder="Search by programme name or category..."
                    aria-label="Search academic programmes by name or category"
                    className="course-search-input"
                  />
                  {courseSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setCourseSearchQuery('')}
                      className="course-search-clear"
                      aria-label="Clear course search"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              </ScrollReveal>

              {normalizedCourseQuery && (
                <p className="course-search-status" aria-live="polite">
                  Showing {visibleTabCourseCount} {visibleTabCourseCount === 1 ? 'programme' : 'programmes'} for &ldquo;{courseSearchQuery.trim()}&rdquo;
                </p>
              )}

              {visibleTabCourseCount > 0 ? (
                <div className="programme-groups">
                  {(homeCourseTab === 'all' || homeCourseTab === 'FYUGP_Science' || homeCourseTab === 'UG') &&
                    renderProgrammeGroup(
                      'science',
                      homeCourseTab === 'FYUGP_Science' ? 'CUFGP Science Honours' : 'Science Honours (4-Year CUFGP)',
                      scienceCourses,
                      normalizedCourseQuery || homeCourseTab !== 'all' ? undefined : 6
                    )}
                  {(homeCourseTab === 'all' || homeCourseTab === 'FYUGP_Commerce' || homeCourseTab === 'UG') &&
                    renderProgrammeGroup('commerce', 'Commerce Honours (4-Year CUFGP)', commerceCourses)}
                  {(homeCourseTab === 'all' || homeCourseTab === 'PG') &&
                    renderProgrammeGroup('pg', 'Postgraduate Master’s Degrees (M.Sc / M.Com / MSW)', postgraduateCourses)}
                </div>
              ) : (
                <div className="panel course-search-empty">
                  <p>
                    No programmes matched &ldquo;{courseSearchQuery.trim()}&rdquo;
                    {homeCourseTab !== 'all' ? ' in the selected category.' : '.'}
                  </p>
                  <div className="course-search-empty-actions">
                    {homeCourseTab !== 'all' && filteredAllCourses.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleSelectCourseTab('all')}
                        className="btn s"
                        style={{ padding: '8px 18px', fontSize: '13.5px', minHeight: '38px' }}
                      >
                        Show all matching programmes ({filteredAllCourses.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setCourseSearchQuery('')}
                      className="btn p"
                      style={{ padding: '8px 18px', fontSize: '13.5px', minHeight: '38px' }}
                    >
                      Clear search
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>
      )}

      {/* =====================================================================
          PAGE VIEW: STUDENT ADMISSION APPLICATION
          ===================================================================== */}
      {currentPage === 'apply' && (
        <main className="wrap">
          <div className="ph1">
            <h1>Apply Now — 2026 Admissions</h1>
            <p>Complete the student admission application, review your reference card, and send it straight to the admission office.</p>
          </div>

          {!submittedApplication ? (
            <div className="panel">
              <form className="f" style={{ maxWidth: '720px' }} onFocusCapture={armApplyBackGuard} onClick={armApplyBackGuard} onSubmit={handleApplicationSubmit}>
                <label>
                  Student Full Name *
                  <input
                    type="text"
                    value={applicationForm.fullName}
                    onChange={(e) => { armApplyBackGuard(); updateApplicationField('fullName', e.target.value); }}
                    placeholder="Full name as in SSLC / equivalent"
                    required
                  />
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <label>
                    Date of Birth
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.2fr', gap: '8px' }}>
                      <select
                        aria-label="Date of Birth Day"
                        aria-invalid={Boolean(dobError)}
                        aria-describedby={dobError ? 'dob-error' : undefined}
                        value={dobDay}
                        onChange={(e) => { armApplyBackGuard(); setDobError(''); setDobDay(e.target.value); }}
                      >
                        <option value="">Day</option>
                        {dobDays.map((day) => (
                          <option key={day} value={day}>
                            {day}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Date of Birth Month"
                        aria-invalid={Boolean(dobError)}
                        aria-describedby={dobError ? 'dob-error' : undefined}
                        value={dobMonth}
                        onChange={(e) => { armApplyBackGuard(); setDobError(''); setDobMonth(e.target.value); }}
                      >
                        <option value="">Month</option>
                        {dobMonths.map((month) => (
                          <option key={month.value} value={month.value}>
                            {month.label}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Date of Birth Year"
                        aria-invalid={Boolean(dobError)}
                        aria-describedby={dobError ? 'dob-error' : undefined}
                        value={dobYear}
                        onChange={(e) => { armApplyBackGuard(); setDobError(''); setDobYear(e.target.value); }}
                      >
                        <option value="">Year</option>
                        {dobYears.map((year) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                      </select>
                    </div>
                    {dobError && (
                      <span id="dob-error" role="alert" style={{ color: '#b91c1c', fontSize: '13px', fontWeight: 500 }}>
                        {dobError}
                      </span>
                    )}
                  </label>
                  <label>
                    Gender
                    <select
                      value={applicationForm.gender}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('gender', e.target.value); }}
                    >
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </label>
                </div>

                <label>
                  Student / Parent Mobile &amp; WhatsApp Number *
                  <input
                    type="tel"
                    inputMode="tel"
                    value={applicationForm.mobile}
                    onChange={(e) => { armApplyBackGuard(); setMobileError(''); updateApplicationField('mobile', e.target.value); }}
                    placeholder="e.g. 80756 11845"
                    aria-required="true"
                    aria-invalid={Boolean(mobileError)}
                    aria-describedby={mobileError ? 'mobile-error' : undefined}
                  />
                  {mobileError && (
                    <span id="mobile-error" role="alert" style={{ color: '#b91c1c', fontSize: '13px', fontWeight: 500 }}>
                      {mobileError}
                    </span>
                  )}
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <label>
                    Admission Quota
                    <select
                      value={applicationForm.admissionQuota}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('admissionQuota', e.target.value); }}
                    >
                      <option value="">Select admission quota</option>
                      <option value="Calicut University CAP (Merit Quota)">Calicut University CAP (Merit Quota)</option>
                      <option value="Management Quota (Direct College Admission)">Management Quota (Direct College Admission)</option>
                      <option value="Community / Minority Quota">Community / Minority Quota</option>
                      <option value="Sports / Cultural Quota">Sports / Cultural Quota</option>
                      <option value="Differently Abled (PwD) Quota">Differently Abled (PwD) Quota</option>
                      <option value="Not Sure / Need Office Guidance">Not Sure / Need Office Guidance</option>
                    </select>
                  </label>
                  <label>
                    Community / Reservation Category (for CAP &amp; e-Grantz)
                    <select
                      value={applicationForm.category}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('category', e.target.value); }}
                    >
                      <option value="">Select community / reservation category</option>
                      <option value="General / Open Merit">General / Open Merit</option>
                      <option value="EWS (Economically Weaker Sections)">EWS (Economically Weaker Sections)</option>
                      <option value="OBC — Ezhava / Thiyya / Billava (EZ)">OBC — Ezhava / Thiyya / Billava (EZ)</option>
                      <option value="OBC — Muslim / Mappila (MU)">OBC — Muslim / Mappila (MU)</option>
                      <option value="OBC — Latin Catholic / Anglo-Indian (LC)">OBC — Latin Catholic / Anglo-Indian (LC)</option>
                      <option value={'OBC — Viswakarma & Related (VK)'}>{'OBC — Viswakarma & Related (VK)'}</option>
                      <option value={'OBC — Dheevara & Related (DV)'}>{'OBC — Dheevara & Related (DV)'}</option>
                      <option value="OBC — Other Backward Classes (OBH / OBX)">OBC — Other Backward Classes (OBH / OBX)</option>
                      <option value="OEC (Other Eligible Communities)">OEC (Other Eligible Communities)</option>
                      <option value="SC (Scheduled Caste)">SC (Scheduled Caste)</option>
                      <option value="ST (Scheduled Tribe)">ST (Scheduled Tribe)</option>
                    </select>
                  </label>
                </div>

                <label>
                  Email Address
                  <input
                    type="email"
                    value={applicationForm.email}
                    onChange={(e) => { armApplyBackGuard(); updateApplicationField('email', e.target.value); }}
                    placeholder="student@example.com"
                  />
                </label>

                <label>
                  Programme Applying For *
                  <select
                    value={applicationForm.programmeId}
                    onChange={(e) => { armApplyBackGuard(); updateApplicationField('programmeId', e.target.value); }}
                    required
                  >
                    <option value="">Select a programme</option>
                    <optgroup label="CUFYUGP 4-Year Honours">
                      {ugCourses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Postgraduate Master's">
                      {pgCourses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <label>
                    Qualifying Examination
                    <select
                      value={applicationForm.qualifyingExam}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('qualifyingExam', e.target.value); }}
                    >
                      <option value="">Select qualification</option>
                      <option value="+2 / Higher Secondary">+2 / Higher Secondary (for UG)</option>
                      <option value="Bachelor's Degree">Bachelor&apos;s Degree (for PG)</option>
                    </select>
                  </label>
                  <label>
                    Stream / Board
                    <select
                      value={applicationForm.board}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('board', e.target.value); }}
                    >
                      <option value="">Select board</option>
                      <option value="HSE Kerala">HSE Kerala</option>
                      <option value="CBSE">CBSE</option>
                      <option value="ICSE">ICSE</option>
                      <option value="University of Calicut">University of Calicut</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <label>
                    Aggregate Percentage / Marks (%)
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={applicationForm.percentage}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('percentage', e.target.value); }}
                      placeholder="e.g. 82.5"
                    />
                  </label>
                  <label>
                    Calicut University CAP ID (optional)
                    <input
                      type="text"
                      value={applicationForm.capId}
                      onChange={(e) => { armApplyBackGuard(); updateApplicationField('capId', e.target.value); }}
                      placeholder="e.g. UG2026HMC123456"
                    />
                    <small style={{ fontWeight: 400, color: 'var(--muted)' }}>
                      Leave blank if applying before CAP registration
                    </small>
                  </label>
                </div>

                <label>
                  Address / Place
                  <input
                    type="text"
                    value={applicationForm.address}
                    onChange={(e) => { armApplyBackGuard(); updateApplicationField('address', e.target.value); }}
                    placeholder="e.g., Manjeri, Malappuram"
                  />
                </label>

                <div
                  style={{
                    marginBottom: '16px',
                    padding: '12px 14px',
                    background: '#fffbeb',
                    border: '1px solid #fcd34d',
                    borderRadius: '10px',
                    color: '#92400e',
                    fontSize: '14px',
                    fontWeight: 600
                  }}
                >
                  Note: Your application is not sent until you click Submit &amp; Send via WhatsApp.
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn p">
                    Submit &amp; Send via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={clearApplicationForm}
                    style={{
                      padding: '8px 10px',
                      border: '1px solid transparent',
                      background: 'transparent',
                      color: 'var(--muted)',
                      cursor: 'pointer',
                      fontSize: '13px',
                      textDecoration: 'underline'
                    }}
                  >
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="panel" style={{ maxWidth: '720px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <CheckCircle2 style={{ width: '24px', height: '24px', color: '#1f7a5c' }} />
                <span className="tag">Application ready to send</span>
              </div>

              <h2 style={{ fontSize: '24px', margin: '0 0 6px' }}>Application Summary / Reference Card</h2>
              <p style={{ margin: '0 0 20px', color: 'var(--muted)', fontSize: '14.5px' }}>
                Print this card or send the complete application to the admission office on WhatsApp.
              </p>

              <div style={{ background: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '14px', padding: '18px', marginBottom: '20px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Application Reference
                </span>
                <div className="bn" style={{ color: 'var(--coral)', fontSize: '28px', marginTop: '4px' }}>
                  {submittedApplication.reference}
                </div>
              </div>

              <div className="tw">
                <table style={{ minWidth: 0 }}>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)', width: '220px' }}>Student Full Name</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.fullName}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Date of Birth</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.dateOfBirth || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Gender</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.gender || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Mobile / WhatsApp</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.mobile}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Admission Quota</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.admissionQuota || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Community / Reservation Category</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.category || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Email Address</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.email || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Programme Applying For</td>
                      <td style={{ textAlign: 'left', fontWeight: 600 }}>{submittedApplication.programmeName}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Qualifying Examination</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.qualifyingExam || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Stream / Board</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.board || '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Aggregate Percentage / Marks</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.percentage ? `${submittedApplication.percentage}%` : '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Calicut University CAP ID</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.capId || 'Not registered yet'}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600, color: 'var(--muted)' }}>Address / Place</td>
                      <td style={{ textAlign: 'left' }}>{submittedApplication.address || '-'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p style={{ margin: '24px 0 0', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button type="button" className="btn s" onClick={() => window.print()}>
                  <Printer style={{ width: '16px', height: '16px' }} />
                  Print Application
                </button>
                <button
                  type="button"
                  className="btn p"
                  onClick={() => submittedApplication && sendApplicationViaWhatsApp(submittedApplication)}
                >
                  Send Again via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={clearApplicationForm}
                  style={{
                    padding: '8px 10px',
                    border: '1px solid transparent',
                    background: 'transparent',
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    fontSize: '13px',
                    textDecoration: 'underline'
                  }}
                >
                  Clear Form
                </button>
              </p>
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          PAGE VIEW: STUDENT PORTAL
          ===================================================================== */}
      {currentPage === 'portal' && (
        <main className="wrap">
          <div className="ph1">
            <h1>Student portal</h1>
            <p>Log in to see your attendance, marks, fees and documents.</p>
          </div>

          <div className="demo">
            Demo screens with sample data. A real login needs a backend and your college records (ERP). Any ID and password work here.
          </div>

          {!isLoggedInStudent ? (
            <div className="panel" id="lg">
              <form className="f" onSubmit={handlePortalLogin}>
                <label>
                  Register number
                  <input
                    id="u"
                    type="text"
                    value={portalUsername}
                    onChange={(e) => setPortalUsername(e.target.value)}
                    placeholder="e.g. HMC24IT012"
                    required
                    autoComplete="username"
                  />
                </label>
                <label>
                  Password
                  <input
                    id="pw"
                    type={showPortalPassword ? 'text' : 'password'}
                    value={portalPassword}
                    onChange={(e) => setPortalPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                    autoComplete="current-password"
                  />
                </label>
                <label style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 500, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={showPortalPassword}
                    onChange={(e) => setShowPortalPassword(e.target.checked)}
                    style={{ width: 'auto', minHeight: 0 }}
                  />
                  <span>Show password</span>
                </label>
                <button className="btn p" type="submit">
                  Log in
                </button>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Password reset link sent to registered email address or contact college office.');
                  }}
                  style={{ color: 'var(--green2)', fontSize: '14px', textDecoration: 'underline' }}
                >
                  Forgot password?
                </a>
              </form>
            </div>
          ) : (
            <div id="db">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                <h2 className="sh" style={{ margin: 0, fontSize: '26px' }}>
                  Welcome, {portalUsername || 'Student'}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsLoggedInStudent(false)}
                  className="btn s"
                  style={{ minHeight: '36px', padding: '6px 16px', fontSize: '13.5px' }}
                >
                  Log out
                </button>
              </div>

              <div className="g3">
                <div className="panel">
                  <div style={{ color: 'var(--muted)', fontSize: '14px', fontWeight: 600 }}>Attendance</div>
                  <div className="bn" style={{ color: 'var(--green2)' }}>86%</div>
                </div>
                <div className="panel">
                  <div style={{ color: 'var(--muted)', fontSize: '14px', fontWeight: 600 }}>Pending fees</div>
                  <div className="bn" style={{ color: '#111827' }}>₹ 0</div>
                </div>
                <div className="panel">
                  <div style={{ color: 'var(--muted)', fontSize: '14px', fontWeight: 600 }}>Next exam</div>
                  <div className="bn" style={{ fontSize: '24px', color: 'var(--coral)' }}>Nov 24, 2026</div>
                </div>
              </div>

              <div className="panel" style={{ marginTop: '24px' }}>
                <h3 style={{ marginBottom: '12px', fontSize: '20px' }}>Internal marks</h3>
                <div className="tw">
                  <table>
                    <thead>
                      <tr>
                        <th>Subject</th>
                        <th>Marks</th>
                        <th>Out of</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Data Structures &amp; Algorithms</td>
                        <td style={{ fontWeight: 700 }}>18</td>
                        <td>20</td>
                      </tr>
                      <tr>
                        <td>Database Management Systems</td>
                        <td style={{ fontWeight: 700 }}>16</td>
                        <td>20</td>
                      </tr>
                      <tr>
                        <td>Computer Networks</td>
                        <td style={{ fontWeight: 700 }}>19</td>
                        <td>20</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="panel">
                <h3 style={{ marginBottom: '10px', fontSize: '20px' }}>Documents</h3>
                <p style={{ margin: 0, color: '#374151', fontSize: '15px' }}>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Downloading Student Digital ID card...'); }} style={{ color: 'var(--green)', fontWeight: 600, textDecoration: 'underline' }}>
                    ID card
                  </a>{' '}
                  •{' '}
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Generating Bonafide certificate...'); }} style={{ color: 'var(--green)', fontWeight: 600, textDecoration: 'underline' }}>
                    Bonafide certificate
                  </a>{' '}
                  •{' '}
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Downloading Hall ticket...'); }} style={{ color: 'var(--green)', fontWeight: 600, textDecoration: 'underline' }}>
                    Hall ticket
                  </a>{' '}
                  •{' '}
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Downloading Fee receipts archive...'); }} style={{ color: 'var(--green)', fontWeight: 600, textDecoration: 'underline' }}>
                    Fee receipts
                  </a>
                </p>
              </div>

              <button
                type="button"
                className="btn s"
                onClick={() => openApplicationForm()}
                style={{ marginTop: '10px' }}
              >
                Apply for a Programme
              </button>
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          PAGE VIEW: COURSE DETAIL (FULL-SCREEN CLEAN PAGE)
          ===================================================================== */}
      {currentPage === 'course' && selectedCourseInfo && (
        <main className="wrap course-detail-page">
          <div className="course-detail-topbar">
            <button
              type="button"
              onClick={() => navigateTo('academics', 'academics-programmes')}
              className="btn s course-detail-back"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Academics</span>
            </button>
          </div>

          <section className="course-detail-hero">
            <div className="course-detail-intro">
              <div className="course-detail-badges">
                <span className="course-detail-kicker">
                  {selectedCourseInfo.programType === 'FYUGP'
                    ? 'CUFGP 2024 Honours (4-Year)'
                    : "Postgraduate Master's Degree"}{' '}
                  • University of Calicut
                </span>
                <div className="course-card-tags">
                  <span className={`dept-tag dept-${selectedCourseInfo.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    {selectedCourseInfo.category}
                  </span>
                </div>
              </div>

              <h1 className={`course-detail-title ${selectedCourseInfo.id === 'bsc-ai' ? 'course-detail-title-ai' : ''}`}>{selectedCourseInfo.name}</h1>
              {selectedCourseInfo.summary && (
                <p className="course-detail-summary">{selectedCourseInfo.summary}</p>
              )}
            </div>

            <div className="course-detail-media">
              <button
                type="button"
                className="course-detail-image-button"
                aria-label={`Enlarge ${selectedCourseInfo.name} image`}
                onPointerDown={(e) => {
                  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
                  e.currentTarget.animate(
                    [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
                    { duration: 320, easing: 'cubic-bezier(.2, .8, .2, 1)' }
                  );
                }}
                onClick={() => setActiveLightboxSlide({
                  id: 1000 + COURSES_SUMMARY.findIndex((course) => course.id === selectedCourseInfo.id),
                  src: selectedCourseInfo.image,
                  title: selectedCourseInfo.name,
                  subtitle: selectedCourseInfo.summary,
                  alt: `${selectedCourseInfo.name} course illustration`,
                  imageFit: 'contain'
                })}
              >
                <img
                  src={selectedCourseInfo.image}
                  alt={selectedCourseInfo.name}
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </button>
            </div>
          </section>

          <section className="course-detail-panels">
            <div className="panel course-detail-panel">
              <h2>Specialization &amp; Academic Focus</h2>
              <p>{selectedCourseInfo.highlights}</p>
            </div>
            <div className="panel course-detail-panel">
              <h2>Eligibility</h2>
              <p>{selectedCourseInfo.eligibility}</p>
            </div>
          </section>

          {(() => {
            const deptMeta = getCourseDepartmentMeta(selectedCourseInfo);
            return (
              <div className="panel course-hod-card flex flex-col sm:flex-row sm:items-center gap-5 text-left">
                <div
                  aria-hidden="true"
                  className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0"
                >
                  <UserRound className="w-7 h-7 text-[#065F46]" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#065F46]">
                    HEAD OF DEPARTMENT
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#0F172A] mb-0">
                    {deptMeta.departmentName}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-[#475569]">
                    {deptMeta.qualification}
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    Academic Office: 0483 2767077 · hmcmanjeri@gmail.com
                  </p>
                </div>
              </div>
            );
          })()}
        </main>
      )}

      {/* ---------------------------------------------------------------------
          FOOTER
          --------------------------------------------------------------------- */}
      <footer id="contact" className="site-footer">
        <div className="wrap site-footer-grid">
          <ScrollReveal delay={0}>
          <div>
            <h3 className="site-footer-heading">Quick Links</h3>
            <ul className="site-footer-list">
              <li>
                <a
                  href="/#home"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#academics"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('academics'); }}
                >
                  Academics &amp; Programmes
                </a>
              </li>
<li>
                <a
                  href="/#student-portal"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('portal'); }}
                >
                  Student Portal
                </a>
              </li>
              <li>
                <a
                  href="https://results.uoc.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer-link"
                >
                  Calicut University Results
                </a>
              </li>
              <li>
                <a
                  href="/#notices"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'notices'); }}
                >
                  Notice Board
                </a>
              </li>
            </ul>
          </div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
          <div>
            <h3 className="site-footer-heading">Explore</h3>
            <ul className="site-footer-list">
              <li>
                <a
                  href="/#academics-programmes"
                  className="site-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('FYUGP_Science');
                    navigateTo('academics', 'academics-programmes');
                  }}
                >
                  CUFGP Science Honours
                </a>
              </li>
              <li>
                <a
                  href="/#academics-programmes"
                  className="site-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('FYUGP_Commerce');
                    navigateTo('academics', 'academics-programmes');
                  }}
                >
                  CUFGP Commerce Honours
                </a>
              </li>
              <li>
                <a
                  href="/#academics-programmes"
                  className="site-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('PG');
                    navigateTo('academics', 'academics-programmes');
                  }}
                >
                  Postgraduate Master&apos;s
                </a>
              </li>
              <li>
                <a
                  href="/#gallery"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'gallery'); }}
                >
                  Campus Gallery
                </a>
              </li>
              <li>
                <a
                  href="/#campus"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'campus'); }}
                >
                  Life on Campus
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'about'); }}
                >
                  Principal &amp; Manager
                </a>
              </li>
            </ul>
          </div>
          </ScrollReveal>
          <ScrollReveal delay={160}>
          <div>
            <h3 className="site-footer-heading">Contact Us</h3>
            <address className="site-footer-contact">
              <p className="site-footer-org">H.M. College of Science and Technology, Manjeri</p>
              <p className="site-footer-address">
                Alukkal, Mariyad, Manjeri, Malappuram, Kerala 676122
              </p>
              <p className="site-footer-cap">Calicut University UGCAP Code: HMC</p>
              <div className="site-footer-contact-links">
                <a href="tel:+918075611845" className="site-footer-contact-item">
                  <Phone className="site-footer-contact-icon" aria-hidden="true" />
                  <span>+91 80756 11845</span>
                </a>
                <a href="tel:04832767077" className="site-footer-contact-item">
                  <Phone className="site-footer-contact-icon" aria-hidden="true" />
                  <span>0483 2767077</span>
                </a>
                <a href="mailto:hmcmanjeri@gmail.com" className="site-footer-contact-item">
                  <Mail className="site-footer-contact-icon" aria-hidden="true" />
                  <span>hmcmanjeri@gmail.com</span>
                </a>
              </div>
            </address>
          </div>
          </ScrollReveal>
          <ScrollReveal delay={240}>
          <div>
            <h3 className="site-footer-heading">Connect with us</h3>
            <div className="site-footer-socials" aria-label="Connect with H.M. College">
              <a
                href="https://wa.me/918075611845"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social-btn site-footer-whatsapp-btn"
                aria-label="WhatsApp Admission Office"
                title="WhatsApp Admission Office"
              >
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
              </a>
              <a
                href="tel:+918075611845"
                className="site-footer-social-btn site-footer-phone-btn"
                aria-label="Call Admission Office"
                title="Call +91 80756 11845"
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2Z" />
                </svg>
              </a>
              <a
                href="mailto:hmcmanjeri@gmail.com"
                className="site-footer-social-btn site-footer-email-btn"
                aria-label="Email H.M. College"
                title="Email hmcmanjeri@gmail.com"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M2 6.5V18c0 1.1.9 2 2 2h3V10.8L2 6.5z" />
                  <path fill="#34A853" d="M17 20h3c1.1 0 2-.9 2-2V6.5l-5 4.3V20z" />
                  <path fill="#FBBC04" d="M17 10.8l5-4.3V6c0-1.65-1.88-2.6-3.2-1.6L17 5.75V10.8z" />
                  <path fill="#EA4335" d="M7 10.8V5.75L12 9.5l5-3.75v5.05L12 14.55 7 10.8z" />
                  <path fill="#C5221F" d="M2 6v.5l5 4.3V5.75L5.2 4.4C3.88 3.4 2 4.35 2 6z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/hmcollege_official/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social-btn site-footer-instagram-btn"
                aria-label="Follow H.M. College on Instagram"
                title="Follow H.M. College on Instagram"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.907.333 4.205.78c-.736.47-1.278 1.13-1.748 1.866-.447.702-.648 1.57-.708 2.848C1.752 8.333 1.737 8.74 1.737 12s.015 3.667.072 4.947c.06 1.278.261 2.145.708 2.847.47.736 1.012 1.397 1.748 1.866.702.447 1.57.648 2.848.708 1.28.057 1.687.072 4.947.072s3.667-.015 4.947-.072c1.278-.06 2.145-.261 2.847-.708.736-.47 1.397-1.13 1.866-1.866.447-.702.648-1.569.708-2.847.057-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.278-.261-2.145-.708-2.848-.47-.735-1.13-1.396-1.866-1.866-.702-.447-1.569-.648-2.847-.708C15.667.015 15.26 0 12 0Zm0 1.83c3.123 0 3.508.012 4.741.068 1.144.052 1.766.243 2.181.404.549.213.94.469 1.351.88.412.412.667.803.88 1.352.161.415.352 1.037.404 2.18.057 1.234.069 1.619.069 4.741s-.012 3.507-.069 4.741c-.052 1.144-.243 1.766-.404 2.181-.213.548-.468.94-.88 1.351-.411.412-.802.667-1.351.88-.415.161-1.037.352-2.181.404-1.233.057-1.618.069-4.741.069s-3.508-.012-4.741-.069c-1.144-.052-1.766-.243-2.181-.404a3.634 3.634 0 0 1-1.351-.88 3.634 3.634 0 0 1-.88-1.351c-.161-.415-.352-1.037-.404-2.181-.057-1.234-.069-1.619-.069-4.741s.012-3.507.069-4.741c.052-1.144.243-1.766.404-2.181.213-.549.469-.94.88-1.351.412-.411.803-.667 1.352-.88.415-.161 1.037-.352 2.18-.404 1.234-.056 1.619-.068 4.742-.068ZM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                </svg>
              </a>
            </div>

            <span className="site-footer-location-label">
              <MapPin size={15} aria-hidden="true" />
              <span>Campus Location</span>
            </span>

            <div className="site-footer-mini-map-card">
              <iframe
                title="Compact Google Map showing H.M. College of Science and Technology, Manjeri"
                src="https://maps.google.com/maps?q=H.M.%20College%20of%20Science%20and%20Technology%2C%20Alukkal%2C%20Mariyad%2C%20Manjeri%2C%20Kerala%20676122&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="130"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          </ScrollReveal>
        </div>

        <div className="site-footer-bottom">
          <div className="wrap site-footer-bottom-inner">
            <span>H.M. College of Science and Technology, Manjeri</span>
            <span>© 2026 H.M. College. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------------------------
          FULLSCREEN LIGHTBOX MODAL
          --------------------------------------------------------------------- */}
      {activeLightboxSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxSlide.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(10, 20, 16, 0.92)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setActiveLightboxSlide(null)}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '960px',
              width: '100%',
              background: '#15251e',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
              color: '#fff'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightboxSlide(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: 'rgba(0,0,0,0.5)',
                border: 'none',
                color: '#fff',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                zIndex: 10
              }}
              aria-label="Close Lightbox"
            >
              <X style={{ width: '20px', height: '20px' }} />
            </button>
            <img
              src={activeLightboxSlide.src}
              alt={activeLightboxSlide.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', background: '#0e1a15', display: 'block' }}
            />
            <div style={{ padding: '18px 24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <strong style={{ fontSize: '18px', display: 'block', fontFamily: 'var(--font-heading)' }}>
                {activeLightboxSlide.title}
              </strong>
              <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#9db1a5' }}>
                {activeLightboxSlide.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------------------
          UNSENT APPLICATION LEAVE MODAL
          --------------------------------------------------------------------- */}
      {showLeaveApplyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Application not sent yet"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(10, 20, 16, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowLeaveApplyModal(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '560px',
              background: '#fff',
              borderRadius: '20px',
              padding: '28px',
              boxShadow: '0 24px 48px rgba(0,0,0,0.28)',
              border: '1px solid #f3d3c7'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#fff3ef',
                  color: 'var(--coral)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0
                }}
              >
                <AlertTriangle style={{ width: '24px', height: '24px' }} />
              </div>
              <div>
                <h2 style={{ margin: '0 0 6px', fontSize: '24px', color: '#111827', fontFamily: 'var(--font-heading)' }}>
                  Application Not Sent Yet!
                </h2>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6 }}>
                  You have filled out details in the 2026 Admission Form, but your application has NOT been sent to the college office yet. Please click 'Submit &amp; Send via WhatsApp' to complete your application.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: '22px' }}>
              <button
                type="button"
                className="btn p"
                onClick={() => setShowLeaveApplyModal(false)}
              >
                Stay &amp; Complete Application
              </button>
              <button
                type="button"
                className="btn s"
                onClick={() => {
                  clearApplicationForm();
                  const action = pendingNavAction;
                  setPendingNavAction(null);
                  if (action) {
                    action();
                  } else {
                    backGuardArmedRef.current = false;
                    setShowLeaveApplyModal(false);
                  }
                }}
              >
                Leave Without Submitting
              </button>
            </div>
          </div>
        </div>
      )}

      {activeNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          aria-describedby="notice-modal-details"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(10, 20, 16, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setActiveNotice(null)}
        >
          <div
            ref={noticeModalRef}
            style={{
              width: '100%',
              maxWidth: '560px',
              maxHeight: 'min(88vh, 720px)',
              overflowY: 'auto',
              background: '#fff',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 24px 48px rgba(0,0,0,0.28)',
              border: '1px solid #cde5d3'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
              <span className="note-category" style={{ marginBottom: '10px' }}>
                {activeNotice.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                aria-label="Close notice"
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  width: '36px',
                  height: '36px',
                  flexShrink: 0,
                  border: '1px solid #e5e7eb',
                  borderRadius: '50%',
                  background: '#f9fafb',
                  color: '#111827',
                  cursor: 'pointer'
                }}
              >
                <X style={{ width: '18px', height: '18px' }} aria-hidden="true" />
              </button>
            </div>
            <h2 id="notice-modal-title" style={{ margin: '0 0 10px', fontSize: '24px', color: '#111827' }}>
              {activeNotice.title}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: '15px', fontWeight: 600, color: 'var(--green)' }}>
              {activeNotice.summary}
            </p>
            <p id="notice-modal-details" style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, color: '#374151' }}>
              {activeNotice.details}
            </p>
            <small style={{ display: 'block', marginTop: '14px', color: 'var(--muted)', fontWeight: 600 }}>
              {activeNotice.footnote}
            </small>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: '24px' }}>
              <button type="button" className="btn s" onClick={() => setActiveNotice(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

</>
  );
}
