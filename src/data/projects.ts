/* ==========================================================================
   projects.ts - Tactical Project Archive & Dossiers.
   Single source of truth: add a project here and the work grid regenerates
   at build time. AffanShz Creative Portfolio.
   ========================================================================== */

export type ProjectDomain = 'mobile' | 'desktop' | 'web';

export interface Project {
  n: string;
  title: string;
  category: string;
  domain: ProjectDomain;
  year: string;
  status: string;
  stack: string[];
  desc: string;
  url: string;
  linkLabel?: string;
  img?: string;
  imgWidth?: number;
  imgHeight?: number;
}

export const PROJECTS: Project[] = [
  {
    n: '001',
    title: 'AGRINOVA',
    category: 'AGRITECH / FLUTTER / AI',
    domain: 'mobile',
    year: '2026',
    status: 'SOURCE',
    stack: ['Flutter', 'BLoC', 'Gemini AI', 'AES-256 Hive'],
    desc: 'Smart farming mobile app for Indonesian farmers with real-time weather alerts, AI crop disease detection, Gemini assistant, and AES-256 Hive cache.',
    url: 'https://github.com/AffanShz/Agrinova',
    img: '/assets/work/petani_maju_v2.webp',
    imgWidth: 650,
    imgHeight: 434
  },
  {
    n: '002',
    title: 'DCC MOBILE',
    category: 'FLUTTER / BLOC / SUPABASE',
    domain: 'mobile',
    year: '2026',
    status: 'SOURCE',
    stack: ['Flutter', 'BLoC', 'Supabase', 'REST API'],
    desc: 'Dinus Career Center: official UDINUS career app for job listings, real-time application tracking, career events, and CV management on Supabase.',
    url: 'https://github.com/AffanShz/Dinus-Career-Center-Mobile',
    img: '/assets/work/dcc_v2.webp',
    imgWidth: 650,
    imgHeight: 401
  },
  {
    n: '003',
    title: 'NOKTAH',
    category: 'WINDOWS / RUST / EGUI',
    domain: 'desktop',
    year: '2026',
    status: 'RELEASES',
    stack: ['Rust', 'egui / eframe', 'Win32 API'],
    desc: 'Interactive top-edge notch overlay for Windows 10/11 built in native Rust (egui/eframe) for music, tasks, focus timer, weather, and AI chat.',
    url: 'https://github.com/AffanShz/noktah'
  },
  {
    n: '004',
    title: 'SINELUME',
    category: 'ANDROID / APK RELEASES',
    domain: 'mobile',
    year: '2026',
    status: 'RELEASES',
    stack: ['Android', 'Media3 ExoPlayer', 'OTA APK'],
    desc: 'Public APK release and OTA update channel for the SineLume Android media player built around Media3 ExoPlayer, PiP, watchlists, and subtitles.',
    url: 'https://github.com/AffanShz/Sinelume-Releases/releases',
    linkLabel: 'Android releases'
  },
  {
    n: '005',
    title: 'LOCAL-LLM',
    category: 'DESKTOP / FLUTTER / OLLAMA',
    domain: 'desktop',
    year: '2026',
    status: 'SOURCE',
    stack: ['Flutter', 'Riverpod', 'Ollama', 'SQLite'],
    desc: 'LocalMind: Windows desktop chat client for local Ollama models built with Flutter, Riverpod, streaming responses, and persistent SQLite history.',
    url: 'https://github.com/AffanShz/Local-LLM'
  },
  {
    n: '006',
    title: 'MAHASISWA APP',
    category: 'DESKTOP / TYPESCRIPT / SQLITE',
    domain: 'desktop',
    year: '2026',
    status: 'SOURCE',
    stack: ['TypeScript', 'SQLite', 'Repository Pattern'],
    desc: 'Student records desktop CRUD app with TypeScript frontend and local SQLite persistence using repository patterns.',
    url: 'https://github.com/AffanShz/mahasiswa-app-tauri'
  },
  {
    n: '007',
    title: 'AGRINOVA WEB',
    category: 'WEB / ASTRO / TAILWIND',
    domain: 'web',
    year: '2026',
    status: 'SOURCE',
    stack: ['Astro', 'Tailwind CSS 4', 'Static SSR'],
    desc: 'Marketing landing page for the AgriNova smart-farming app, built with Astro and Tailwind CSS 4 featuring scan demos and feature sections.',
    url: 'https://github.com/AffanShz/AgriNova-Landing-page'
  }
];
