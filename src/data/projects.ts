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
    stack: ['Flutter', 'BLoC', 'Supabase', 'Gemini', 'ONNX Runtime', 'AES-256 Hive'],
    desc: 'Offline-first app for Indonesian farmers. Weather and pest-risk alerts, crop disease scanning, a Gemini assistant, a farm calendar, and a pesticide catalog that works without signal.',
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
    desc: 'The official UDINUS career center app. Job listings, live application tracking, career events, and CV management, backed by Supabase.',
    url: 'https://github.com/AffanShz/Dinus-Career-Center-Mobile',
    img: '/assets/work/dcc_v2.webp',
    imgWidth: 650,
    imgHeight: 401
  },
  {
    n: '003',
    title: 'LOCAL-LLM',
    category: 'DESKTOP / FLUTTER / OLLAMA',
    domain: 'desktop',
    year: '2026',
    status: 'SOURCE',
    stack: ['Flutter', 'Riverpod', 'Ollama', 'SQLite'],
    desc: 'LocalMind, a Windows chat client for local Ollama models. Built with Flutter and Riverpod, with streaming replies and chat history saved in SQLite.',
    url: 'https://github.com/AffanShz/Local-LLM',
    img: '/assets/work/local_llm.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '004',
    title: 'LUNA MOBILE',
    category: 'FLUTTER / BLOC / AI ASSISTANT',
    domain: 'mobile',
    year: '2026',
    status: 'PRIVATE',
    stack: ['Flutter', 'BLoC', 'ObjectBox', 'Gemini', 'Groq Whisper'],
    desc: 'Campus AI assistant for UDINUS with a 3D avatar. Voice and chat Q&A with speech-to-text, text-to-speech, voice activity detection, and local RAG on ObjectBox. 237 automated tests.',
    url: '',
    img: '/assets/work/luna.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '005',
    title: 'NEXA DRIVER',
    category: 'FLUTTER / BLOC / FLEET',
    domain: 'mobile',
    year: '2026',
    status: 'PRIVATE',
    stack: ['Flutter', 'BLoC', 'Dio', 'flutter_map', 'ML Kit OCR', 'FCM'],
    desc: 'Driver app for the Nexa fleet tracker. Trip assignments, live GPS tracking on OpenStreetMap, photo proof uploads, fuel receipt OCR, and push notifications. 15 BLoCs across 11 modules.',
    url: '',
    img: '/assets/work/nexa.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '006',
    title: 'TRUSTWORK',
    category: 'WEB3 / FLUTTER / ESCROW',
    domain: 'mobile',
    year: '2026',
    status: 'SOURCE',
    stack: ['Flutter', 'BLoC', 'Clean Architecture', 'web3dart', 'Supabase', 'Pinata IPFS'],
    desc: 'Milestone escrow app on Ethereum Sepolia. The client locks funds on-chain, releases each milestone to the worker on approval, and can open a dispute for an arbiter. Deliverable proofs are stored on IPFS.',
    url: 'https://github.com/AffanShz/TrustWork-Web3-Escrow-Mobile',
    img: '/assets/work/trustwork.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '007',
    title: 'NOKTAH',
    category: 'WINDOWS / RUST / EGUI',
    domain: 'desktop',
    year: '2026',
    status: 'RELEASES',
    stack: ['Rust', 'egui / eframe', 'Windows API'],
    desc: 'A notch overlay for Windows 10/11 written in Rust. Music controls with synced lyrics, a focus timer, tasks, an .ics calendar, weather, and AI chat. Public v2.0.0 release.',
    url: 'https://github.com/AffanShz/noktah',
    img: '/assets/work/noktah.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '008',
    title: 'SINELUME',
    category: 'ANDROID / KOTLIN / COMPOSE',
    domain: 'mobile',
    year: '2026',
    status: 'RELEASES',
    stack: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'WorkManager'],
    desc: 'Media app for Android phones and Android TV. Media3 playback with picture-in-picture, offline downloads, Indonesian and English subtitles, watchlists, and AniList/Trakt sync. Public APKs with OTA updates.',
    url: 'https://github.com/AffanShz/Sinelume-Releases/releases',
    linkLabel: 'Android releases',
    img: '/assets/work/sinelume.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '009',
    title: 'AGRINOVA WEB',
    category: 'WEB / ASTRO / TAILWIND',
    domain: 'web',
    year: '2026',
    status: 'SOURCE',
    stack: ['Astro', 'Tailwind CSS 4', 'TypeScript'],
    desc: 'Landing page for the AgriNova app: feature overview, offline mode, how it works, and the APK download. Static HTML with no client-side JavaScript.',
    url: 'https://github.com/AffanShz/AgriNova-Landing-page',
    img: '/assets/work/agrinova_web.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '010',
    title: 'MAHASISWA APP',
    category: 'DESKTOP / TYPESCRIPT / SQLITE',
    domain: 'desktop',
    year: '2026',
    status: 'SOURCE',
    stack: ['TypeScript', 'SQLite', 'Repository Pattern'],
    desc: 'Desktop app for managing student records, with a TypeScript frontend and local SQLite storage behind a repository layer.',
    url: 'https://github.com/AffanShz/mahasiswa-app-tauri',
    img: '/assets/work/mahasiswa.webp',
    imgWidth: 1300,
    imgHeight: 868
  },
  {
    n: '011',
    title: 'LUNA BUZZER',
    category: 'WEB / REACT / SOCIAL MEDIA',
    domain: 'web',
    year: '2026',
    status: 'PRIVATE',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Redis'],
    desc: 'Social media workspace for campus PR teams, part of the Luna ecosystem. Plan and schedule posts on one calendar, collect content ideas, answer comments and messages, and see what people ask Luna.',
    url: '',
    img: '/assets/work/luna_buzzer.webp',
    imgWidth: 1300,
    imgHeight: 868
  }
];
