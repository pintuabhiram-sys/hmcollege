import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  CheckCircle2,
  Printer,
  UserRound,
  Award,
  Bell,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Search,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import SemesterFeesModal from './components/SemesterFeesModal';
import CampusCarousel, { CarouselSlide } from './components/CampusCarousel';
import GreenTouchEffect from './components/GreenTouchEffect';
import { DETAILED_COURSES, OFFICIAL_BANK_DETAILS, BANK_LABELS, COURSES_SUMMARY, CourseSummary } from './data/feeStructure';

export type GallerySlide = CarouselSlide;

export const OFFICIAL_SLIDES: GallerySlide[] = [
  {
    id: 1,
    src: '/images/gallery-conference.svg',
    title: 'HIMICON 2026 International Conference',
    subtitle: 'Celebrating Academic Excellence & Global Engagement at H.M College, Manjeri',
    alt: 'Illustrated auditorium stage at H.M. College during HIMICON 2026 International Conference, showing emerald curtains, a mountain-landscape presentation screen, and four speakers seated before the stage.'
  },
  {
    id: 2,
    src: '/images/University Rank Holders.png',
    title: 'University of Calicut Rank Holders 2024-25',
    subtitle: 'Liya Fathima (1st Rank, BSc IT) • Haneen (2nd Rank, BSc Zoology) • Mahir (7th Rank, BSc IT)',
    alt: 'Illustrated honours graphic celebrating H.M. College University of Calicut Rank Holders 2024-25, featuring three top-ranking graduates framed beneath a graduation cap emblem and gold stars.'
  },
  {
    id: 3,
    src: '/images/campus-aerial.svg',
    title: 'Illustrated Campus View & Western Ghats',
    subtitle: 'A local illustration of the green landscape around H.M. College at Alukkal, Mariyad',
    alt: 'Illustrated aerial view of H.M. College at Alukkal, Mariyad, Manjeri, depicting the terracotta-roofed main academic building nestled among green Western Ghats hills, coconut palms, and a curved campus road.'
  },
  {
    id: 4,
    src: '/images/campus-lab.svg',
    title: 'Academic Life, Laboratories & Central Library',
    subtitle: 'State-of-the-art science labs, central library, and student quadrangle.',
    alt: 'Illustrated science laboratory and learning space at H.M. College with tall sunlit windows, laboratory workbenches holding glass flasks, and student study tables.'
  },
  {
    id: 5,
    src: '/images/campus-sports.svg',
    title: 'Sports Facilities & Campus Drive',
    subtitle: 'Multi-purpose Basketball Court, Campus Entrance Gate, and tree-lined campus road',
    alt: 'Illustrated campus sports grounds at H.M. College showing an outdoor green basketball court, basketball hoop, palm trees, and surrounding hills under a bright sky.'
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

    return {
      fullName: readString(parsed.fullName),
      dobDay: readString(parsed.dobDay),
      dobMonth: readString(parsed.dobMonth),
      dobYear: readString(parsed.dobYear),
      dateOfBirth: readString(parsed.dateOfBirth) ||
        (readString(parsed.dobDay) && readString(parsed.dobMonth) && readString(parsed.dobYear)
          ? `${readString(parsed.dobDay)}/${readString(parsed.dobMonth)}/${readString(parsed.dobYear)}`
          : summary?.dateOfBirth || ''),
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

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'fees' | 'course' | 'portal' | 'apply'>('home');
  const [activeNavItem, setActiveNavItem] = useState<'home' | 'courses' | 'fees' | 'portal' | 'contact' | 'apply'>('home');
  const hasUnsentApplicationRef = useRef(false);
  const currentPageRef = useRef<'home' | 'fees' | 'course' | 'portal' | 'apply'>('home');
  const navigateToRef = useRef<(page: 'home' | 'fees' | 'portal' | 'apply', anchor?: string) => void>(() => {});
  const backGuardArmedRef = useRef(false);
  const [showLeaveApplyModal, setShowLeaveApplyModal] = useState(false);
  const [pendingNavAction, setPendingNavAction] = useState<(() => void) | null>(null);
  const [activeNotice, setActiveNotice] = useState<NoticeDetails | null>(null);
  const noticeModalRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFeesModalOpen, setIsFeesModalOpen] = useState(false);
  const [selectedFeeCourseId, setSelectedFeeCourseId] = useState(DETAILED_COURSES[0].id);
  const [feesModalTab, setFeesModalTab] = useState<'breakdown' | 'allCourses' | 'payOnline'>('breakdown');
  const [selectedCourseInfo, setSelectedCourseInfo] = useState<CourseSummary | null>(null);
  const [homeCourseTab, setHomeCourseTab] = useState<'all' | 'FYUGP_Science' | 'FYUGP_Commerce' | 'PG'>('all');
  const [courseSearchQuery, setCourseSearchQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  // Gallery slider state
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeLightboxSlide, setActiveLightboxSlide] = useState<GallerySlide | null>(null);

  // Fees page state
  const [feesSelectedCourseId, setFeesSelectedCourseId] = useState<string>(DETAILED_COURSES[0].id);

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
      window.history.pushState({ applyTrap: true }, '', '/#apply');
      currentPageRef.current = 'apply';
      setCurrentPage('apply');
      setActiveNavItem('apply');
      setPendingNavAction(() => () => {
        hasUnsentApplicationRef.current = false;
        backGuardArmedRef.current = false;
        setShowLeaveApplyModal(false);
        navigateToRef.current('home');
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
        setActiveNavItem('courses');
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        return;
      }
    }
    const routePages: Record<string, 'fees' | 'portal' | 'apply' | undefined> = {
      '/fees': 'fees',
      '/student-portal': 'portal',
      '/portal': 'portal',
      '/apply': 'apply',
      '#fees': 'fees',
      '#student-portal': 'portal',
      '#portal': 'portal',
      '#apply': 'apply'
    };
    const page: 'home' | 'fees' | 'portal' | 'apply' = routePages[path] || routePages[hash] || 'home';
    currentPageRef.current = page;
    setCurrentPage(page);

    if (page !== 'home') {
      setActiveNavItem(page);
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      const sectionItems: Record<string, 'home' | 'courses' | 'contact'> = {
        '#courses': 'courses',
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

  // Observe the hero and the two primary destinations on the home page.
  useEffect(() => {
    if (currentPage !== 'home') return;

    const sectionItems: Array<[string, 'home' | 'courses' | 'contact']> = [
      ['home', 'home'],
      ['courses', 'courses'],
      ['contact', 'contact']
    ];
    const observedSections = sectionItems
      .map(([id, item]) => ({ element: document.getElementById(id), item }))
      .filter((section): section is { element: HTMLElement; item: 'home' | 'courses' | 'contact' } => Boolean(section.element));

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

  const navigateTo = (page: 'home' | 'fees' | 'portal' | 'apply', anchor?: string) => {
    const performNavigation = () => {
      const routeHashes: Record<'fees' | 'portal' | 'apply', string> = {
        fees: '#fees',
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
      setActiveNavItem(page === 'home' ? (anchor === 'courses' ? 'courses' : anchor === 'contact' ? 'contact' : 'home') : page);
      setMenuOpen(false);
      window.requestAnimationFrame(() => {
        if (page === 'home') {
          document.getElementById(anchor?.replace(/^#/, '') || 'home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    const destination = `/#course-${course.id}`;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== destination) window.history.pushState({}, '', destination);

    setSelectedCourseInfo(course);
    currentPageRef.current = 'course';
    setCurrentPage('course');
    setActiveNavItem('courses');
    setMenuOpen(false);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const openFeesModal = (courseId: string, tab: 'breakdown' | 'allCourses' | 'payOnline' = 'breakdown') => {
    setSelectedFeeCourseId(courseId);
    setFeesModalTab(tab);
    setIsFeesModalOpen(true);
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

  const currentDetailedCourse = DETAILED_COURSES.find((c) => c.id === feesSelectedCourseId) || DETAILED_COURSES[0];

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
  const applicationUndergraduateCourses = COURSES_SUMMARY.filter(
    (course) => course.degree === 'UG' || course.programType === 'FYUGP'
  );

  const visibleTabCourseCount =
    homeCourseTab === 'FYUGP_Science'
      ? scienceCourses.length
      : homeCourseTab === 'FYUGP_Commerce'
        ? commerceCourses.length
        : homeCourseTab === 'PG'
          ? postgraduateCourses.length
          : filteredAllCourses.length;

  const handleSelectCourseTab = (tab: 'all' | 'FYUGP_Science' | 'FYUGP_Commerce' | 'PG') => {
    setHomeCourseTab(tab);
    setExpandedGroups({});
  };

  const toggleGroupExpanded = (groupKey: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  const renderProgrammeCards = (courses: CourseSummary[]) => (
    <div className="course-card-grid">
      {courses.map((course) => (
        <button
          key={course.id}
          type="button"
          className="course-card"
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
          <p className="course-description line-clamp-2">{course.highlights}</p>
          <span className="course-seats">{course.seats}</span>
        </button>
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
        <h3>{title}</h3>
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
                  href="/#courses"
                  className={`nav-link ${activeNavItem === 'courses' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'courses' ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('home', 'courses');
                  }}
                >
                  Courses
                </a>
              </li>
              <li>
                <a
                  href="/#fees"
                  className={`nav-link ${activeNavItem === 'fees' ? 'active' : ''}`}
                  aria-current={activeNavItem === 'fees' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('fees');
                  }}
                >
                  Fees
                </a>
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
              type="button"
              onClick={() => openApplicationForm()}
              className="btn p"
              style={{ padding: '12px 26px', minHeight: '48px', fontSize: '16px' }}
            >
              Apply Now
            </button>
            <button
              id="mb"
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? 'Close' : 'Menu'}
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
              HERO SECTION WITH SUBTLE WATERMARK BACKGROUND
              ----------------------------------------------------------------- */}
          <div id="home" className="hero-wrapper relative overflow-hidden">
            {/* Ultra-subtle, low-opacity collegiate watermark background behind hero content */}
            <div
              className="absolute inset-0 pointer-events-none -z-10 overflow-hidden flex items-center justify-center select-none"
              aria-hidden="true"
            >
              {/* Campus aerial silhouette backdrop */}
              <img
                src="/images/campus-aerial.svg"
                alt=""
                loading="eager"
                className="w-full h-full object-cover opacity-[0.05] grayscale mix-blend-multiply scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/95" />
              {/* Centered large watermark crest */}
              <img
                src="/logo.png"
                alt=""
                loading="eager"
                className="absolute w-[440px] h-[480px] max-w-[70vw] object-contain opacity-[0.06] mix-blend-multiply pointer-events-none select-none"
              />
            </div>

            <div className="wrap">
              <div className="hero">
                <div>
                  <h1>
                    Quality Education, Personal Care, <em>Bright Careers.</em>
                  </h1>
                  <p>
                    Degree (CUFGP 2024 Honours) and postgraduate programmes at Mariyad, Manjeri, affiliated to the University of Calicut. Small classes, real labs, and teachers who know your name.
                  </p>
                  <div className="cta">
                    <button type="button" className="btn p" onClick={() => openApplicationForm()}>
                      Apply Now — 2026 Admissions
                    </button>
                    <a className="btn s" href="#courses" onClick={(e) => { e.preventDefault(); navigateTo('home', 'courses'); }}>
                      See all courses
                    </a>
                    <button
                      type="button"
                      onClick={() => navigateTo('fees')}
                      className="btn s"
                      style={{ background: 'var(--green)', color: '#fff', borderColor: 'var(--green)' }}
                    >
                      Fee Structure
                    </button>
                  </div>
                </div>

              {/* Local illustration collage */}
                <div className="collage" aria-hidden="true">
                  <div className="ph a" onClick={() => setActiveLightboxSlide(OFFICIAL_SLIDES[2])} style={{ cursor: 'pointer' }} title="Click to enlarge">
                    <img
                      src="/images/campus-aerial.svg"
                      alt="Illustration of a college campus surrounded by green hills"
                      loading="eager"
                    />
                    <span>Campus Aerial &amp; Gate</span>
                  </div>
                  <div className="ph b" onClick={() => setActiveLightboxSlide(OFFICIAL_SLIDES[1])} style={{ cursor: 'pointer' }} title="Click to enlarge">
                    <img
                      src="/images/University Rank Holders.png"
                      alt="University of Calicut Rank Holders"
                      loading="eager"
                    />
                    <span>University Rank Holders</span>
                  </div>
                  <div className="ph c" onClick={() => setActiveLightboxSlide(OFFICIAL_SLIDES[3])} style={{ cursor: 'pointer' }} title="Click to enlarge">
                    <img
                      src="/images/campus-lab.svg"
                      alt="Computer and Science Lab"
                      loading="eager"
                    />
                    <span>Labs, Library &amp; Hall</span>
                  </div>
                  <div className="stick">
                    <b>Admissions open</b>
                    Calicut CAP Code: <strong>HMC</strong>
                    <span style={{ display: 'block', fontSize: '11px', marginTop: '3px', opacity: 0.85 }}>
                      CUFGP &amp; PG Programmes
                    </span>
                  </div>
                </div>
              </div>

              {showUnsentApplicationReminder && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    margin: '0 0 18px',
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
              )}

              {/* Quick Links */}
              <div className="quick">
                <button type="button" onClick={() => openApplicationForm()}>
                  <CheckCircle2 className="quick-icon" aria-hidden="true" /><span className="quick-copy">Apply Now<span>2026 Admissions</span></span><ArrowRight className="quick-arrow" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => navigateTo('portal')}>
                  <UserRound className="quick-icon" aria-hidden="true" /><span className="quick-copy">Student login<span>Marks, attendance</span></span><ArrowRight className="quick-arrow" aria-hidden="true" />
                </button>
                <a href="https://results.uoc.ac.in/" target="_blank" rel="noopener noreferrer">
                  <Award className="quick-icon" aria-hidden="true" /><span className="quick-copy">Results<span>University of Calicut</span></span><ArrowRight className="quick-arrow" aria-hidden="true" />
                </a>
                <a href="#notices" onClick={(e) => { e.preventDefault(); navigateTo('home', 'notices'); }}>
                  <Bell className="quick-icon" aria-hidden="true" /><span className="quick-copy">Notices<span>Latest updates</span></span><ArrowRight className="quick-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------------------
              OFFICIAL CAMPUS PHOTO GALLERY CAROUSEL
              --------------------------------------------------------------------- */}
          <CampusCarousel
            slides={OFFICIAL_SLIDES}
            activeIndex={activeSlideIndex}
            onChangeIndex={setActiveSlideIndex}
            onOpenLightbox={setActiveLightboxSlide}
            isLightboxOpen={Boolean(activeLightboxSlide)}
            autoplayIntervalMs={4500}
          />

          {/* ---------------------------------------------------------------------
              ABOUT SECTION (With Mrs. Shabana, Principal)
              --------------------------------------------------------------------- */}
          <section id="about" className="about-section">
            <div className="wrap pr">
              <div className="face">
                <img
                  src="/images/principal-portrait.svg"
                  alt="Illustrated portrait representing the Principal"
                  loading="lazy"
                />
              </div>
              <div>
                <blockquote
                  className="principal-quote"
                  style={{
                    color: '#0f172a',
                    opacity: 1,
                    fontWeight: 600,
                    fontSize: 'clamp(1.15rem, 2vw, 1.45rem)',
                    lineHeight: 1.65
                  }}
                >
                  Education at H.M College goes beyond textbooks—combining the CUFGP Honours curriculum, modern science and computing labs, and dedicated faculty mentorship to shape the next generation of thinkers, innovators, and leaders.
                </blockquote>
                <p
                  className="sig principal-attribution"
                  style={{
                    color: '#165338',
                    opacity: 1,
                    fontSize: '1.05rem',
                    fontWeight: 700
                  }}
                >
                  Mrs. SHABANA (M.A.), Principal
                </p>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------------
              COURSES SECTION (CUFGP 2024 HONOURS & POSTGRADUATE PROGRAMMES)
              --------------------------------------------------------------------- */}
          <section id="courses" className="band">
            <div className="wrap">
              {/* Header with Affiliation Badges & Course Search Bar */}
              <div className="courses-header-bar">
                <div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '99px', background: '#d1fae5', color: '#065f46', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      CUFGP 2024 Honours Scheme
                    </span>
                    <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '99px', background: '#fef3c7', color: '#92400e', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Affiliated to University of Calicut
                    </span>
                  </div>
                  <h2 className="sh" style={{ margin: '4px 0 8px' }}>Academic Programmes</h2>
                </div>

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

              {/* Filter Tabs Bar */}
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '18px' }}>
                <button
                  type="button"
                  onClick={() => handleSelectCourseTab('all')}
                  className={`btn ${homeCourseTab === 'all' ? 'p' : 's'}`}
                  style={{ padding: '7px 16px', fontSize: '13px', minHeight: '36px', whiteSpace: 'nowrap' }}
                >
                  All Programmes ({COURSES_SUMMARY.length})
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectCourseTab('FYUGP_Science')}
                  className={`btn ${homeCourseTab === 'FYUGP_Science' ? 'p' : 's'}`}
                  style={{ padding: '7px 16px', fontSize: '13px', minHeight: '36px', whiteSpace: 'nowrap' }}
                >
                  CUFGP Science Honours ({COURSES_SUMMARY.filter(c => (c.degree === 'UG' || c.programType === 'FYUGP') && c.category === 'Science').length})
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectCourseTab('FYUGP_Commerce')}
                  className={`btn ${homeCourseTab === 'FYUGP_Commerce' ? 'p' : 's'}`}
                  style={{ padding: '7px 16px', fontSize: '13px', minHeight: '36px', whiteSpace: 'nowrap' }}
                >
                  CUFGP Commerce Honours ({COURSES_SUMMARY.filter(c => (c.degree === 'UG' || c.programType === 'FYUGP') && c.category === 'Commerce').length})
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectCourseTab('PG')}
                  className={`btn ${homeCourseTab === 'PG' ? 'p' : 's'}`}
                  style={{ padding: '7px 16px', fontSize: '13px', minHeight: '36px', whiteSpace: 'nowrap' }}
                >
                  Postgraduate Master&apos;s ({COURSES_SUMMARY.filter(c => c.degree === 'PG').length})
                </button>
              </div>

              {normalizedCourseQuery && (
                <p className="course-search-status" aria-live="polite">
                  Showing {visibleTabCourseCount} {visibleTabCourseCount === 1 ? 'programme' : 'programmes'} for &ldquo;{courseSearchQuery.trim()}&rdquo;
                </p>
              )}

              {/* Full-width programme categories with responsive card grids */}
              {visibleTabCourseCount > 0 ? (
                <div className="programme-groups">
                  {(homeCourseTab === 'all' || homeCourseTab === 'FYUGP_Science') &&
                    renderProgrammeGroup(
                      'science',
                      homeCourseTab === 'FYUGP_Science' ? 'CUFGP Science Honours' : 'Science Honours (4-Year CUFGP)',
                      scienceCourses,
                      normalizedCourseQuery ? undefined : 6
                    )}
                  {(homeCourseTab === 'all' || homeCourseTab === 'FYUGP_Commerce') &&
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

          {/* ---------------------------------------------------------------------
              NOTICE BOARD
              --------------------------------------------------------------------- */}
          <section id="notices">
            <div className="wrap">
              <h2 className="sh">On the notice board</h2>
              <p className="sub">Pinned updates, newest first.</p>
              <div className="board">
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
                <div
                  className="note"
                  role="button"
                  tabIndex={0}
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
                <div className="note" role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveLightboxSlide(OFFICIAL_SLIDES[1]); } }} onClick={() => setActiveLightboxSlide(OFFICIAL_SLIDES[1])}>
                  <span className="note-category">Achievements</span>
                  <b>Rank Holders 2024-25</b>
                  <span>Celebrating 1st &amp; 7th Rank in BSc IT and 2nd Rank in BSc Zoology under Calicut University.</span>
                  <br />
                  <small>Click to view honours</small>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------------
              CAMPUS SECTION
              --------------------------------------------------------------------- */}
          <section id="campus" className="band">
            <div className="wrap campus">
              <div>
                <h2 className="sh">Life on campus</h2>
                <p className="sub">Everything a student needs is within the same grounds.</p>
                <ul className="fac">
                  <li>Central Library</li>
                  <li>Science laboratories</li>
                  <li>Computer lab</li>
                  <li>Auditorium (Abdurahiman Hall)</li>
                  <li>Cafeteria</li>
                  <li>Girls&apos; hostel</li>
                  <li>Multi-purpose basketball court</li>
                  <li>High-speed Optical Wi-Fi</li>
                </ul>
              </div>
              <div
                className="big"
                role="button"
                tabIndex={0}
                aria-label="Enlarge campus facilities photo"
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveLightboxSlide(OFFICIAL_SLIDES[3]); } }}
                onClick={() => setActiveLightboxSlide(OFFICIAL_SLIDES[3])}
                style={{ cursor: 'pointer' }}
                title="Click to expand campus photos"
              >
                <img
                  src="/images/campus-lab.svg"
                  alt="Illustration of college science laboratories and learning spaces"
                  loading="lazy"
                />
                <span>Alukkal, Mariyad Campus Facilities (Click to enlarge)</span>
              </div>
            </div>
          </section>

        </main>
      )}

      {/* =====================================================================
          PAGE VIEW: FEES STRUCTURE
          ===================================================================== */}
      {currentPage === 'fees' && (
        <main className="wrap">
          <div className="ph1">
            <h1>Fee structure</h1>
            <p>Pick a programme to see the semester-wise fees.</p>
          </div>

          <div className="panel">
            <label className="f" style={{ maxWidth: '420px' }}>
              Programme
              <select
                id="c"
                value={feesSelectedCourseId}
                onChange={(e) => setFeesSelectedCourseId(e.target.value)}
              >
                {DETAILED_COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="panel">
            <div className="row">
              <div>
                <b id="nm" style={{ fontSize: '20px', color: '#111827' }}>
                  {currentDetailedCourse.name}
                </b>
                <div id="du" style={{ color: 'var(--muted)', marginTop: '4px', fontSize: '14.5px' }}>
                  {currentDetailedCourse.duration}
                </div>
              </div>
              <span className={`tag ${currentDetailedCourse.eGrantzEligible ? '' : 'not-eg'}`}>
                {currentDetailedCourse.eGrantzEligible ? 'e-Grantz eligible' : 'Not e-Grantz eligible'}
              </span>
            </div>

            <div className="tw" style={{ marginTop: '20px' }}>
              <table>
                <thead>
                  <tr>
                    <th>Semester</th>
                    <th>Tuition</th>
                    <th>Lab</th>
                    <th>Special</th>
                    <th>Exam</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDetailedCourse.semesters.map((sem) => (
                    <tr key={sem.semester}>
                      <td>Semester {sem.semester}</td>
                      <td>₹ {sem.tuitionFee.toLocaleString('en-IN')}</td>
                      <td>₹ {sem.labFee.toLocaleString('en-IN')}</td>
                      <td>₹ {sem.specialFee.toLocaleString('en-IN')}</td>
                      <td>₹ {sem.examFee.toLocaleString('en-IN')}</td>
                      <td>
                        <b>₹ {sem.total.toLocaleString('en-IN')}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5}>Total course fee</td>
                    <td style={{ color: 'var(--coral)', fontSize: '18px' }}>
                      ₹ {currentDetailedCourse.totalCourseFee.toLocaleString('en-IN')}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p style={{ margin: '22px 0 0', display: 'flex', gap: '12px' }}>
              <button
                type="button"
                className="btn s"
                onClick={() => openFeesModal(currentDetailedCourse.id, 'breakdown')}
              >
                View Full Bursar Breakdown
              </button>
            </p>
          </div>

          <div className="panel">
            <h3 style={{ marginBottom: '14px', fontSize: '20px' }}>Pay by bank transfer</h3>
            <div className="tw">
              <table style={{ minWidth: 0 }}>
                <tbody>
                  {Object.keys(BANK_LABELS).map((k) => (
                    <tr key={k}>
                      <td style={{ fontWeight: 600, color: 'var(--muted)', width: '220px' }}>
                        {BANK_LABELS[k]}
                      </td>
                      <td style={{ fontWeight: 600, color: '#111827' }}>
                        {(OFFICIAL_BANK_DETAILS as Record<string, string>)[k]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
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
                      {applicationUndergraduateCourses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Postgraduate Master's">
                      {postgraduateCourses.map((course) => (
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
              onClick={() => navigateTo('home', 'courses')}
              className="btn s course-detail-back"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Courses</span>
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

              <h1 className="course-detail-title">{selectedCourseInfo.name}</h1>
              {selectedCourseInfo.summary && (
                <p className="course-detail-summary">{selectedCourseInfo.summary}</p>
              )}
            </div>

            <div className="course-detail-media">
              <img
                src={selectedCourseInfo.image}
                alt={selectedCourseInfo.name}
                loading="eager"
                referrerPolicy="no-referrer"
              />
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

          <div className="course-detail-actions">
            <button
              type="button"
              onClick={() => openApplicationForm(selectedCourseInfo.id)}
              className="btn p"
            >
              <span>Apply for this Programme</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </main>
      )}

      {/* ---------------------------------------------------------------------
          FOOTER
          --------------------------------------------------------------------- */}
      <footer id="contact" className="site-footer">
        <div className="wrap site-footer-map-card">
          <div className="site-footer-map-header">
            <div className="site-footer-map-heading">
              <span className="site-footer-map-eyebrow">Campus Location &amp; Directions</span>
              <h2 className="site-footer-map-title">Campus Location — Alukkal, Mariyad, Manjeri</h2>
            </div>
            <a
              href="https://maps.app.goo.gl/GBtVWg8jzjAc3us77"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-map-cta"
            >
              Open in Google Maps ↗
            </a>
          </div>
          <div className="site-footer-map-frame">
            <iframe
              title="Interactive Google Map showing H.M. College of Science and Technology, Alukkal, Mariyad, Manjeri"
              src="https://maps.google.com/maps?q=H.M.%20College%20of%20Science%20and%20Technology%2C%20Alukkal%2C%20Mariyad%2C%20Manjeri%2C%20Kerala%20676122&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="260"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="wrap site-footer-grid">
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
                  href="/#apply"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); openApplicationForm(); }}
                >
                  2026 Admissions
                </a>
              </li>
              <li>
                <a
                  href="/#courses"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'courses'); }}
                >
                  Academic Programmes
                </a>
              </li>
              <li>
                <a
                  href="/#fees"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); navigateTo('fees'); }}
                >
                  Fee Structure
                </a>
              </li>
              <li>
                <a
                  href="/#fees"
                  className="site-footer-link"
                  onClick={(e) => { e.preventDefault(); openFeesModal(DETAILED_COURSES[0].id, 'payOnline'); }}
                >
                  Pay Fees Online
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

          <div>
            <h3 className="site-footer-heading">Explore</h3>
            <ul className="site-footer-list">
              <li>
                <a
                  href="/#courses"
                  className="site-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('FYUGP_Science');
                    navigateTo('home', 'courses');
                  }}
                >
                  CUFGP Science Honours
                </a>
              </li>
              <li>
                <a
                  href="/#courses"
                  className="site-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('FYUGP_Commerce');
                    navigateTo('home', 'courses');
                  }}
                >
                  CUFGP Commerce Honours
                </a>
              </li>
              <li>
                <a
                  href="/#courses"
                  className="site-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCourseTab('PG');
                    navigateTo('home', 'courses');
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
                  Principal&apos;s Message
                </a>
              </li>
            </ul>
          </div>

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

          <div>
            <h3 className="site-footer-heading">Connect with us</h3>
            <div className="site-footer-socials" aria-label="Connect with H.M. College">
              <a
                href="https://wa.me/918075611845"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social-btn"
                aria-label="WhatsApp Admission Office"
                title="WhatsApp Admission Office"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
              <a
                href="tel:+918075611845"
                className="site-footer-social-btn"
                aria-label="Call Admission Office"
                title="Call +91 80756 11845"
              >
                <Phone size={16} aria-hidden="true" />
              </a>
              <a
                href="mailto:hmcmanjeri@gmail.com"
                className="site-footer-social-btn"
                aria-label="Email H.M. College"
                title="Email hmcmanjeri@gmail.com"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
              <a
                href="https://maps.app.goo.gl/GBtVWg8jzjAc3us77"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-social-btn site-footer-maps-btn"
                aria-label="View H.M. College on Google Maps"
                title="Find us on Google Maps"
              >
                <MapPin size={16} aria-hidden="true" />
              </a>
            </div>

            <a
              href="https://maps.app.goo.gl/GBtVWg8jzjAc3us77"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-location-pill"
            >
              📍 View Campus Location
            </a>

            <div className="site-footer-logo-wrap">
              <div className="site-footer-logo-badge">
                <img
                  src="/logo.png"
                  alt="H.M. College of Science and Technology, Manjeri Logo"
                  loading="lazy"
                  className="site-footer-logo-img"
                />
              </div>
              <div className="site-footer-logo-text">
                <strong>H.M. College</strong>
                <span>Affiliated to University of Calicut</span>
              </div>
            </div>
          </div>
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
              <button
                type="button"
                className="btn p"
                onClick={() => {
                  setActiveNotice(null);
                  openApplicationForm();
                }}
              >
                Apply Now — 2026 Admissions
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------------------
          SEMESTER FEES & PAYMENT MODAL
          --------------------------------------------------------------------- */}
      <SemesterFeesModal
        isOpen={isFeesModalOpen}
        onClose={() => setIsFeesModalOpen(false)}
        defaultCourseId={selectedFeeCourseId}
        initialTab={feesModalTab}
      />
    </>
  );
}
