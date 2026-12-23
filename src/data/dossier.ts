/* ==========================================================================
   dossier.ts - CV data for SECTOR 03 // DOSSIER.
   Sources: LinkedIn (experience, certifications) and the GitHub profile.
   ========================================================================== */

/** Set to a file in /public (e.g. '/cv-affan-shahzada.pdf') to show the download button. */
export const CV_URL = '';

export interface ExperienceRow {
  period: string;
  role: string;
  org: string;
}

export const EXPERIENCE: ExperienceRow[] = [
  { period: '2026 - NOW', role: 'Mobile App Developer', org: 'BENGKEL KODING' },
  { period: '2026 - NOW', role: 'Research Assistant', org: 'BENGKEL KODING' },
  { period: '2026 - NOW', role: 'Flutter Developer', org: 'DIAN NUSWANTORO COMPUTER CLUB' },
  { period: '2023', role: 'Internship Trainee', org: 'NEXA, SEMARANG' }
];

export const EDUCATION: ExperienceRow[] = [
  { period: '2024 - NOW', role: 'Informatics Engineering', org: 'DIAN NUSWANTORO UNIVERSITY' }
];

export interface SpecRow {
  key: string;
  value: string;
}

export const STACK: SpecRow[] = [
  { key: 'CORE', value: 'Flutter / Dart' },
  { key: 'STATE', value: 'BLoC / Clean Architecture' },
  { key: 'DATA', value: 'Supabase / REST / Hive' },
  { key: 'AI', value: 'Gemini / ONNX Runtime / Ollama' },
  { key: 'NATIVE', value: 'Kotlin / Compose / Rust' },
  { key: 'SECURITY', value: 'OWASP MASVS' }
];

export interface CertRow {
  name: string;
  issuer: string;
  year: string;
}

/* Full list from LinkedIn, newest first. The CCNA SRWE entry is listed
   twice there (Cisco and Cisco Networking Academy); it appears once here. */
export const CERTIFICATIONS: CertRow[] = [
  { name: 'CCNA: Introduction to Networks', issuer: 'CISCO', year: '2026' },
  { name: 'Networking Devices and Initial Configuration', issuer: 'CISCO', year: '2026' },
  { name: 'Networking Basics', issuer: 'CISCO', year: '2026' },
  { name: 'Introduction to Cybersecurity', issuer: 'CISCO', year: '2026' },
  { name: 'Machine Learning Capstone', issuer: 'COURSERA', year: '2026' },
  { name: 'Exploratory Data Analysis for Machine Learning', issuer: 'IBM', year: '2025' },
  { name: 'Supervised Machine Learning: Regression', issuer: 'IBM', year: '2025' },
  { name: 'Supervised Machine Learning: Classification', issuer: 'IBM', year: '2025' },
  { name: 'Unsupervised Machine Learning', issuer: 'IBM', year: '2025' },
  { name: 'Memulai Pemrograman dengan Dart', issuer: 'DICODING', year: '2024' },
  { name: 'Pemrograman Dart: Pemula sampai Mahir', issuer: 'UDEMY', year: '2024' },
  { name: 'KKNI Level II: Computer and Network Engineering', issuer: 'BNSP', year: '2024' },
  { name: 'JavaScript Dasar', issuer: 'SKILVUL', year: '2023' },
  { name: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'CISCO', year: '2022' },
  { name: 'Java Fundamentals', issuer: 'ORACLE', year: '2022' },
  { name: 'Cyber Security Training', issuer: 'ADINUSA', year: '2022' },
  { name: 'Intro to Coding', issuer: 'SKILVUL', year: '2022' },
  { name: 'CSS Dasar (Gold)', issuer: 'SKILVUL', year: '2022' },
  { name: 'IT Essentials: PC Hardware and Software', issuer: 'CISCO', year: '2021' }
];

export const CONTACT = [
  { label: 'EMAIL', href: 'mailto:affanshahzada86@gmail.com', external: false },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/affanshahzada/', external: true },
  { label: 'GITHUB', href: 'https://github.com/AffanShz', external: true }
];
