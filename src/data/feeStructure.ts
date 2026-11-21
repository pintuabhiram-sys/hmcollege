export interface SemesterFeeItem {
  semester: number;
  tuitionFee: number;
  labFee: number;
  specialFee: number;
  examFee: number;
  total: number;
}

export interface DetailedCourse {
  id: string;
  name: string;
  code: string;
  duration: string;
  semestersCount: number;
  degree: 'UG' | 'PG';
  programType: 'FYUGP' | 'PG';
  category: 'Science' | 'Commerce' | 'Social Work';
  feePerSemester: number;
  totalCourseFee: number;
  eGrantzEligible: boolean;
  semesters: SemesterFeeItem[];
}

export interface CourseFeeDetail extends DetailedCourse {}

export const DETAILED_COURSES: DetailedCourse[] = [
  // -------------------------------------------------------------
  // UNDERGRADUATE: CUFGP 2024 FOUR YEAR HONOURS PROGRAMMES
  // -------------------------------------------------------------
  {
    id: "bsc-ai",
    name: "B.Sc. Artificial Intelligence (AI) Honours",
    code: "B.Sc AI (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 24000,
    totalCourseFee: 192000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 18000,
      labFee: 4000,
      specialFee: 1200,
      examFee: 800,
      total: 24000
    }))
  },
  {
    id: "bsc-it",
    name: "B.Sc. Information Technology (IT) Honours",
    code: "B.Sc IT (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 21500,
    totalCourseFee: 172000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 16000,
      labFee: 3500,
      specialFee: 1200,
      examFee: 800,
      total: 21500
    }))
  },
  {
    id: "bsc-psy",
    name: "B.Sc. Psychology Honours",
    code: "B.Sc Psy (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 19000,
    totalCourseFee: 152000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 14500,
      labFee: 2500,
      specialFee: 1200,
      examFee: 800,
      total: 19000
    }))
  },
  {
    id: "bsc-phy",
    name: "B.Sc. Physics Honours",
    code: "B.Sc Phy (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 14500,
    totalCourseFee: 116000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 10500,
      labFee: 2200,
      specialFee: 1000,
      examFee: 800,
      total: 14500
    }))
  },
  {
    id: "bsc-chem",
    name: "B.Sc. Chemistry Honours",
    code: "B.Sc Chem (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 15500,
    totalCourseFee: 124000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 11000,
      labFee: 2700,
      specialFee: 1000,
      examFee: 800,
      total: 15500
    }))
  },
  {
    id: "bsc-math",
    name: "B.Sc. Mathematics Honours",
    code: "B.Sc Maths (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 13000,
    totalCourseFee: 104000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 10000,
      labFee: 1500,
      specialFee: 900,
      examFee: 600,
      total: 13000
    }))
  },
  {
    id: "bsc-geo",
    name: "B.Sc. Geography Honours",
    code: "B.Sc Geog (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 13500,
    totalCourseFee: 108000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 9800,
      labFee: 2200,
      specialFee: 1000,
      examFee: 500,
      total: 13500
    }))
  },
  {
    id: "bsc-geology",
    name: "B.Sc. Geology Honours",
    code: "B.Sc Geol (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 16500,
    totalCourseFee: 132000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 12000,
      labFee: 2500,
      specialFee: 1200,
      examFee: 800,
      total: 16500
    }))
  },
  {
    id: "bsc-zoology",
    name: "B.Sc. Zoology Honours",
    code: "B.Sc Zool (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 15000,
    totalCourseFee: 120000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 10500,
      labFee: 2700,
      specialFee: 1000,
      examFee: 800,
      total: 15000
    }))
  },
  {
    id: "bsc-botany",
    name: "B.Sc. Botany Honours",
    code: "B.Sc Bot (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Science",
    feePerSemester: 15000,
    totalCourseFee: 120000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 10500,
      labFee: 2700,
      specialFee: 1000,
      examFee: 800,
      total: 15000
    }))
  },
  {
    id: "bcom-fin",
    name: "B.Com. Finance Honours",
    code: "B.Com Fin (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Commerce",
    feePerSemester: 16500,
    totalCourseFee: 132000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 13000,
      labFee: 1700,
      specialFee: 1000,
      examFee: 800,
      total: 16500
    }))
  },
  {
    id: "bcom-ca",
    name: "B.Com. Computer Application Honours",
    code: "B.Com CA (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Commerce",
    feePerSemester: 17500,
    totalCourseFee: 140000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 13500,
      labFee: 2200,
      specialFee: 1000,
      examFee: 800,
      total: 17500
    }))
  },
  {
    id: "bcom-prof",
    name: "B.Com. Professional Honours (CA/CMA Aligned)",
    code: "B.Com Prof (Hons)",
    duration: "4 Years (8 Semesters) / 3-Year Exit Option",
    semestersCount: 8,
    degree: "UG",
    programType: "FYUGP",
    category: "Commerce",
    feePerSemester: 19500,
    totalCourseFee: 156000,
    eGrantzEligible: true,
    semesters: Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      tuitionFee: 15000,
      labFee: 2500,
      specialFee: 1200,
      examFee: 800,
      total: 19500
    }))
  },

  // -------------------------------------------------------------
  // POSTGRADUATE (PG) PROGRAMMES
  // -------------------------------------------------------------
  {
    id: "msw-dm",
    name: "Master of Social Work (MSW) — Disaster Management",
    code: "MSW DM",
    duration: "2 Years (4 Semesters)",
    semestersCount: 4,
    degree: "PG",
    programType: "PG",
    category: "Social Work",
    feePerSemester: 22000,
    totalCourseFee: 88000,
    eGrantzEligible: true,
    semesters: [
      { semester: 1, tuitionFee: 17000, labFee: 2000, specialFee: 2000, examFee: 1000, total: 22000 },
      { semester: 2, tuitionFee: 17000, labFee: 2000, specialFee: 2000, examFee: 1000, total: 22000 },
      { semester: 3, tuitionFee: 17000, labFee: 2000, specialFee: 2000, examFee: 1000, total: 22000 },
      { semester: 4, tuitionFee: 17000, labFee: 2000, specialFee: 2000, examFee: 1000, total: 22000 }
    ]
  },
  {
    id: "msc-psy",
    name: "M.Sc. Psychology",
    code: "M.Sc Psy",
    duration: "2 Years (4 Semesters)",
    semestersCount: 4,
    degree: "PG",
    programType: "PG",
    category: "Science",
    feePerSemester: 26000,
    totalCourseFee: 104000,
    eGrantzEligible: true,
    semesters: [
      { semester: 1, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 2, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 3, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 4, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 }
    ]
  },
  {
    id: "msc-geo",
    name: "M.Sc. Geography",
    code: "M.Sc Geog",
    duration: "2 Years (4 Semesters)",
    semestersCount: 4,
    degree: "PG",
    programType: "PG",
    category: "Science",
    feePerSemester: 26000,
    totalCourseFee: 104000,
    eGrantzEligible: true,
    semesters: [
      { semester: 1, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 2, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 3, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 4, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 }
    ]
  },
  {
    id: "msc-phy",
    name: "M.Sc. Physics",
    code: "M.Sc Phy",
    duration: "2 Years (4 Semesters)",
    semestersCount: 4,
    degree: "PG",
    programType: "PG",
    category: "Science",
    feePerSemester: 26000,
    totalCourseFee: 104000,
    eGrantzEligible: true,
    semesters: [
      { semester: 1, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 2, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 3, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 },
      { semester: 4, tuitionFee: 20000, labFee: 3500, specialFee: 1500, examFee: 1000, total: 26000 }
    ]
  },
  {
    id: "mcom-fin",
    name: "M.Com. Finance",
    code: "M.Com Fin",
    duration: "2 Years (4 Semesters)",
    semestersCount: 4,
    degree: "PG",
    programType: "PG",
    category: "Commerce",
    feePerSemester: 20000,
    totalCourseFee: 80000,
    eGrantzEligible: true,
    semesters: [
      { semester: 1, tuitionFee: 16000, labFee: 1500, specialFee: 1500, examFee: 1000, total: 20000 },
      { semester: 2, tuitionFee: 16000, labFee: 1500, specialFee: 1500, examFee: 1000, total: 20000 },
      { semester: 3, tuitionFee: 16000, labFee: 1500, specialFee: 1500, examFee: 1000, total: 20000 },
      { semester: 4, tuitionFee: 16000, labFee: 1500, specialFee: 1500, examFee: 1000, total: 20000 }
    ]
  }
];

export const COURSE_FEES_DATA = DETAILED_COURSES;

export const OFFICIAL_BANK_DETAILS = {
  accountName: "H.M. College of Science and Technology",
  bankName: "State Bank of India (SBI)",
  branch: "Manjeri Town Branch",
  accountNumber: "389400210004921",
  ifscCode: "SBIN0070188",
  micrCode: "676002052",
  upiId: "hmcollegemanjeri@sbi",
  contactPhone: "0483 2767077 / 8075611845"
};

export const BANK_LABELS: Record<string, string> = {
  accountName: 'Account name',
  bankName: 'Bank',
  branch: 'Branch',
  accountNumber: 'Account number',
  ifscCode: 'IFSC',
  micrCode: 'MICR',
  upiId: 'UPI ID',
  contactPhone: 'Phone'
};

export interface CourseSummary {
  id: string;
  name: string;
  degree: 'UG' | 'PG';
  programType: 'FYUGP' | 'PG';
  category: 'Science' | 'Commerce' | 'Social Work';
  duration: string;
  seats: string;
  feePerSem: number;
  eligibility: string;
  highlights: string;
  summary?: string;
  image: string;
}

export const COURSES_SUMMARY: CourseSummary[] = [
  // -------------------------------------------------------------
  // UNDERGRADUATE CUFGP 2024 HONOURS (13 COURSES)
  // -------------------------------------------------------------
  {
    id: 'bsc-ai',
    name: 'B.Sc. Artificial Intelligence (AI) Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '36 Seats',
    feePerSem: 24000,
    eligibility: 'Pass in Higher Secondary (+2) with Mathematics / Computer Science / Informatics Practices or recognized equivalent under Calicut University UGCAP.',
    highlights: 'Machine Learning, Robotics, Deep Learning, NLP, Generative AI & Blockchain Technology under CUFGP 2024 Regulations.',
    summary: 'Explore the future of technology with the B.Sc. Artificial Intelligence (AI) Honours programme. This four-year degree introduces you to machine learning, robotics, deep learning, natural language processing, and generative AI through a curriculum designed to connect essential concepts with practical applications. Build the knowledge and skills to understand intelligent technologies and prepare for opportunities in a rapidly evolving digital world.',
    image: '/images/courses/bsc-ai.svg'
  },
  {
    id: 'bsc-it',
    name: 'B.Sc. Information Technology (IT) Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '36 Seats',
    feePerSem: 21500,
    eligibility: 'Pass in +2 with Mathematics or Computer Science as a subject.',
    highlights: 'Full-stack software engineering, Cloud systems, Cybersecurity, and hands-on coding laboratories.',
    summary: 'Build practical technology skills with the B.Sc. Information Technology Honours programme. Explore full-stack software engineering, cloud systems, and cybersecurity, supported by hands-on coding laboratories. Develop the knowledge to create, secure, and maintain the digital systems used across today’s connected world.',
    image: '/images/courses/bsc-it.svg'
  },
  {
    id: 'bsc-psy',
    name: 'B.Sc. Psychology Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '36 Seats',
    feePerSem: 19000,
    eligibility: 'Pass in +2 Higher Secondary in any stream from recognized board.',
    highlights: 'Cognitive Science, Clinical counseling, Neuropsychology, and advanced psychometric testing lab.',
    summary: 'Understand human thought and behaviour with the B.Sc. Psychology Honours programme. Explore cognitive science, clinical counselling, and neuropsychology, and gain exposure to psychometric testing in a dedicated laboratory. Build a foundation for further study and work in psychology and related fields.',
    image: '/images/courses/bsc-psy.svg'
  },
  {
    id: 'bsc-phy',
    name: 'B.Sc. Physics Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 14500,
    eligibility: 'Pass in +2 Higher Secondary with Physics and Mathematics.',
    highlights: 'Quantum mechanics, Condensed matter, Advanced optics, Electronics lab, and Computational physics.',
    image: '/images/courses/bsc-phy.svg'
  },
  {
    id: 'bsc-chem',
    name: 'B.Sc. Chemistry Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 15500,
    eligibility: 'Pass in +2 with Chemistry and Mathematics / Biology.',
    highlights: 'Organic synthesis, Analytical instrumentation, Polymer chemistry, and Green chemical methods.',
    image: '/images/courses/bsc-chem.svg'
  },
  {
    id: 'bsc-math',
    name: 'B.Sc. Mathematics Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 13000,
    eligibility: 'Pass in +2 with Mathematics group or equivalent.',
    highlights: 'Linear algebra, Real analysis, Data modeling, Graph theory, and Mathematical computing.',
    image: '/images/courses/bsc-math.svg'
  },
  {
    id: 'bsc-geo',
    name: 'B.Sc. Geography Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 13500,
    eligibility: 'Pass in +2 in Science or Humanities group.',
    highlights: 'Geomorphology, Cartography, Satellite Remote Sensing, GIS mapping, and Field spatial surveys.',
    summary: 'Explore the landscapes and places that shape our world with the B.Sc. Geography Honours programme. Study geomorphology, cartography, satellite remote sensing, and GIS mapping, and develop practical skills through field surveys. Build a foundation for understanding spatial patterns and using geographic tools to investigate real-world environments.',
    image: '/images/courses/bsc-geo.svg'
  },
  {
    id: 'bsc-geology',
    name: 'B.Sc. Geology Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 16500,
    eligibility: 'Pass in +2 with Science (Physics, Chemistry, Maths/Biology).',
    highlights: 'Mineralogy, Petrology, Structural geology, Paleontology, and Geoscience field training in Kerala terrain.',
    summary: 'Discover the materials and processes that shape the Earth with the B.Sc. Geology Honours programme. Explore mineralogy, petrology, structural geology, and paleontology, with field training in Kerala’s varied terrain. Develop scientific and observational skills to investigate Earth’s history and resources.',
    image: '/images/courses/bsc-geology.svg'
  },
  {
    id: 'bsc-zoology',
    name: 'B.Sc. Zoology Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 15000,
    eligibility: 'Pass in +2 with Biology / Life Sciences group.',
    highlights: 'Cell biology, Animal physiology, Genetics, Ecology, Applied zoology, and Biodiversity field studies.',
    summary: 'Study animal life and the systems that sustain it with the B.Sc. Zoology Honours programme. Explore cell biology, animal physiology, genetics, ecology, and applied zoology, alongside biodiversity field studies. Build a broad foundation for understanding living organisms and the natural world.',
    image: '/images/courses/bsc-zoology.svg'
  },
  {
    id: 'bsc-botany',
    name: 'B.Sc. Botany Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Science',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '30 Seats',
    feePerSem: 15000,
    eligibility: 'Pass in +2 with Biology / Botany / Science group.',
    highlights: 'Plant anatomy, Phytochemistry, Plant tissue culture, Horticulture, and Herbal resource exploration.',
    summary: "Discover the fascinating world of plants with our Botany course! Learn how plants grow, make food, reproduce, and thrive in different environments, from tiny cells to vast forests. Through hands-on lab work, field visits, and plant studies, you'll explore the living green world around us and its role in sustaining life. Whether your goal is research, agriculture, forestry, or environmental conservation, this course opens the door to a rewarding career in nature and science.",
    image: '/images/courses/bsc-botany.svg'
  },
  {
    id: 'bcom-fin',
    name: 'B.Com. Finance Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Commerce',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '40 Seats',
    feePerSem: 16500,
    eligibility: 'Pass in +2 with Commerce group or minimum 45% aggregate in other streams.',
    highlights: 'Corporate financial management, Investment analysis, Direct & Indirect tax, and Fintech tools.',
    image: '/images/courses/bcom-fin.svg'
  },
  {
    id: 'bcom-ca',
    name: 'B.Com. Computer Application Honours',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Commerce',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '40 Seats',
    feePerSem: 17500,
    eligibility: 'Pass in +2 with Commerce or relevant qualifying stream.',
    highlights: 'E-commerce frameworks, Tally ERP, Database administration, and Business digital systems.',
    image: '/images/courses/bcom-ca.svg'
  },
  {
    id: 'bcom-prof',
    name: 'B.Com. Professional Honours (CA/CMA Aligned)',
    degree: 'UG',
    programType: 'FYUGP',
    category: 'Commerce',
    duration: '4 Years (8 Sems) / 3-Yr Exit',
    seats: '40 Seats',
    feePerSem: 19500,
    eligibility: 'Pass in +2 with Commerce with high aggregate or qualifying marks.',
    highlights: 'Integrated CA/CMA preparation, Advanced corporate auditing, Strategic management, and Corporate governance.',
    image: '/images/courses/bcom-prof.svg'
  },

  // -------------------------------------------------------------
  // POSTGRADUATE MASTER'S PROGRAMMES (5 COURSES)
  // -------------------------------------------------------------
  {
    id: 'msw-dm',
    name: 'Master of Social Work (MSW) — Disaster Management',
    degree: 'PG',
    programType: 'PG',
    category: 'Social Work',
    duration: '2 Years (4 Semesters)',
    seats: '20 Seats',
    feePerSem: 22000,
    eligibility: 'Pass in any recognized Bachelor degree (B.A / B.Sc / B.Com / BSW) with minimum 50% aggregate marks under University of Calicut PGCAP.',
    highlights: 'Specialization in Disaster Preparedness, Psychosocial Rehabilitation, Community Work, and Humanitarian Relief Logistics.',
    image: '/images/courses/msw-dm.svg'
  },
  {
    id: 'msc-psy',
    name: 'M.Sc. Psychology',
    degree: 'PG',
    programType: 'PG',
    category: 'Science',
    duration: '2 Years (4 Semesters)',
    seats: '15 Seats',
    feePerSem: 26000,
    eligibility: 'B.A / B.Sc in Psychology with minimum 50% aggregate marks from University of Calicut or recognized equivalent.',
    highlights: 'Advanced Psychometrics, Cognitive Neuroscience, Clinical Practicum, and State-of-the-Art Experimental Psychology Laboratory.',
    image: '/images/courses/msc-psy.svg'
  },
  {
    id: 'msc-geo',
    name: 'M.Sc. Geography',
    degree: 'PG',
    programType: 'PG',
    category: 'Science',
    duration: '2 Years (4 Semesters)',
    seats: '15 Seats',
    feePerSem: 26000,
    eligibility: 'B.Sc Geography or recognized allied geospatial/earth science degree with minimum 50% marks.',
    highlights: 'GIS & Remote Sensing Lab, GPS Surveying, Spatial Analytics, Urban Planning, and Environmental Field Work.',
    image: '/images/courses/msc-geo.svg'
  },
  {
    id: 'msc-phy',
    name: 'M.Sc. Physics',
    degree: 'PG',
    programType: 'PG',
    category: 'Science',
    duration: '2 Years (4 Semesters)',
    seats: '12 Seats',
    feePerSem: 26000,
    eligibility: 'B.Sc Physics with Mathematics subsidiary / complementary with minimum 50% marks under University of Calicut.',
    highlights: 'Condensed Matter Physics, Quantum Mechanics, Computational Modeling, and Advanced Optical & Electronic Instrumentation.',
    image: '/images/courses/msc-phy.svg'
  },
  {
    id: 'mcom-fin',
    name: 'M.Com. Finance',
    degree: 'PG',
    programType: 'PG',
    category: 'Commerce',
    duration: '2 Years (4 Semesters)',
    seats: '20 Seats',
    feePerSem: 20000,
    eligibility: 'B.Com or BBA degree with at least 45% aggregate marks from University of Calicut or recognized university.',
    highlights: 'Financial Derivatives, Corporate Taxation, Portfolio Theory, Financial Econometrics, and Strategic Corporate Analysis.',
    image: '/images/courses/mcom-fin.svg'
  }
];

export const BANK_TRANSFER_DETAILS = OFFICIAL_BANK_DETAILS;
