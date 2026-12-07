export const OPERATOR = {
  fullName: 'YAMAMO JUAN ALTERICO SITUMORANG',
  shortName: 'YamamoJuan',
  handle: 'yamamojuan',
  role: 'Information Technology Student | Developer',
  tagline: 'Building systems.\nBreaking assumptions.',
  subtitle:
    'An Information Technology student exploring the intersection of backend engineering, artificial intelligence, data, and cybersecurity.',
  description:
    'I enjoy understanding how systems work behind the scenes, building practical software, and exploring the engineering decisions that make technology work.',
  email: 'yamamojuan@gmail.com',
  links: {
    github: 'https://github.com/YamamoJuan',
    linkedin: 'https://www.linkedin.com/in/yamamo-juan/',
    instagram: 'https://instagram.com/yamamojuan',
    email: 'mailto:yamamojuan@gmail.com',
  },
  profileMeta: [
    {
      key: 'EDUCATION',
      value: 'Information Technology (Undergraduate)',
      detail: 'Previously studied Computer & Network Engineering (TKJ) in vocational school.',
    },
    {
      key: 'TECHNICAL INTERESTS',
      value: 'Backend, AI/ML, Data, Networking & Security',
      detail: 'Focused on practical software architecture, retrieval pipelines, and system internals.',
    },
    {
      key: 'CURRENT FOCUS',
      value: 'Systems Engineering & Security Fundamentals',
      detail: 'Building backend services, RAG & ML workflows, and practicing CTF & protocol analysis.',
    },
    {
      key: 'DEVELOPMENT PHILOSOPHY',
      value: 'Understand the layers beneath the abstraction',
      detail: 'Prefer clear, inspectable pipelines over black-box wrappers—build to learn, test to verify.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    code: 'CAT-01',
    title: 'Backend Development',
    summary: 'Designing APIs, execution runtimes, and server-side services.',
    items: [
      { name: 'Go', context: 'Gin REST APIs, URL shortener, web-based Go CLI runtime' },
      { name: 'Python', context: 'FastAPI services, ML pipelines, document RAG workflows' },
      { name: 'Node.js', context: 'Backend services & QR-based attendance workflows' },
      { name: 'REST API Design', context: 'Request validation, schemas, webhooks & integration testing' },
    ],
  },
  {
    id: 'frontend',
    code: 'CAT-02',
    title: 'Frontend & Mobile',
    summary: 'Building responsive web interfaces and cross-platform clients.',
    items: [
      { name: 'JavaScript / TypeScript', context: 'Interactive web UIs, CLI tooling, Next.js apps' },
      { name: 'React & Next.js', context: 'Static & dynamic web applications deployed on Vercel' },
      { name: 'Tailwind CSS', context: 'Design-token driven interfaces and responsive layouts' },
      { name: 'Flutter / Dart', context: 'Android messaging client with Riverpod & WebRTC' },
    ],
  },
  {
    id: 'infra',
    code: 'CAT-03',
    title: 'Database & Infrastructure',
    summary: 'Data persistence, containerization, and Unix environments.',
    items: [
      { name: 'PostgreSQL & Supabase', context: 'Auth, Realtime, Row Level Security, storage & Edge Functions' },
      { name: 'Redis', context: 'In-memory key-value storage for fast URL redirection' },
      { name: 'Firebase', context: 'Authentication, cloud messaging (FCM) & app backend' },
      { name: 'Linux, Docker & Git', context: 'Multi-stage builds, shell workflows, version control' },
    ],
  },
  {
    id: 'ai',
    code: 'CAT-04',
    title: 'AI & Data',
    summary: 'Applied machine learning, retrieval systems, and exploratory analysis.',
    items: [
      { name: 'Retrieval-Augmented Generation', context: 'Custom PDF chunking, Sentence Transformers & FAISS indexing' },
      { name: 'Machine Learning (Scikit-learn)', context: 'Classification pipelines, GridSearchCV, ROC-AUC & F1 evaluation' },
      { name: 'Data Analysis & EDA', context: 'Cleaning, leakage prevention, feature importance & notebooks' },
      { name: 'Streamlit', context: 'Interactive ML & RAG web interfaces for model inspection' },
    ],
  },
  {
    id: 'security',
    code: 'CAT-05',
    title: 'Networking & Security',
    summary: 'Foundational security analysis, protocols, and hands-on CTF learning.',
    items: [
      { name: 'Networking Fundamentals', context: 'Vocational TKJ background, traffic & protocol inspection' },
      { name: 'Protocol & Payload Analysis', context: 'EMVCo QRIS structural parsing and CRC validation' },
      { name: 'Security Tooling Basics', context: 'Exploring Wireshark, Nmap, Burp Suite & Linux environments' },
      { name: 'CTF Exploration', context: 'Learning binary exploitation, appsec patterns & problem solving' },
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI / ML',
  'Backend',
  'Security & Infra',
  'Fullstack',
  'Mobile',
  'Data',
];

export const PROJECTS = [
  {
    id: 'OP-01',
    slug: 'kas-ai',
    name: 'Kas-AI',
    subtitle: 'Document RAG Assistant with Verifiable Citations',
    category: 'AI / ML',
    categories: ['AI / ML', 'Data'],
    featured: true,
    visualType: 'rag',
    description:
      'A document-based Retrieval-Augmented Generation assistant that lets users upload PDF files and ask questions in natural language, returning grounded answers with document name and page-number citations.',
    challenge:
      'Built the full RAG pipeline directly—without LangChain or LlamaIndex—using PDF extraction, chunking, 384-dim Sentence Transformers embeddings, and FAISS CPU indexing so every retrieval step stays inspectable and debuggable.',
    stack: ['Python', 'Streamlit', 'FAISS', 'Sentence Transformers', 'RAG'],
    repo: 'https://github.com/YamamoJuan/kas-ai',
    live: null,
  },
  {
    id: 'OP-02',
    slug: 'qris-lab',
    name: 'QRIS Lab',
    subtitle: 'EMVCo Merchant-Presented Payload Inspector CLI',
    category: 'Security & Infra',
    categories: ['Security & Infra', 'Backend'],
    featured: true,
    visualType: 'protocol',
    description:
      'A terminal-based research CLI for reading, dissecting, comparing, and structurally validating Indonesian QRIS payloads following the EMVCo Merchant-Presented Mode specification.',
    challenge:
      'Parsing TLV (Tag-Length-Value) structures, distinguishing static vs. dynamic QRIS fields (merchant name, NMID, nominal), and verifying CRC-16 integrity while enforcing clear educational security boundaries.',
    stack: ['TypeScript', 'Node.js', 'CLI', 'EMVCo / TLV', 'CRC Validation'],
    repo: 'https://github.com/YamamoJuan/qris-lab',
    live: null,
  },
  {
    id: 'OP-03',
    slug: 'chatter',
    name: 'Chatter',
    subtitle: 'One-to-One Messaging & WebRTC Voice Client',
    category: 'Mobile',
    categories: ['Mobile', 'Fullstack'],
    featured: true,
    visualType: 'webrtc',
    description:
      'An Android one-to-one messaging application built with Flutter and Supabase, supporting username sign-up, realtime chat, paginated PostgreSQL history, and WebRTC voice calling.',
    challenge:
      'Enforcing Row Level Security (RLS) across every PostgreSQL table, coordinating WebRTC signaling over Supabase with Edge Functions for TURN credentials, and verifying backend behavior against a live Supabase test suite.',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL', 'WebRTC'],
    repo: 'https://github.com/YamamoJuan/chatter',
    live: null,
  },
  {
    id: 'OP-04',
    slug: 'telco-health-connect',
    name: 'Telco Health Connect',
    subtitle: 'Simulated Payment Gateway & Security Audit Service',
    category: 'Backend',
    categories: ['Backend', 'Security & Infra'],
    featured: false,
    visualType: 'api',
    description:
      'An educational simulated third-party payment integration service demonstrating secure payment processing patterns, webhook handling, schema validation, and containerized deployment.',
    challenge:
      'Structuring isolated payment and security modules in FastAPI with Pydantic validation, automated Pytest/HTTPX suites for webhooks and health checks, security audit documentation, and multi-stage Docker builds.',
    stack: ['Python', 'FastAPI', 'Pydantic', 'Pytest', 'Docker'],
    repo: 'https://github.com/YamamoJuan/telco-health-connect',
    live: null,
  },
  {
    id: 'OP-05',
    slug: 'gocli-simulator',
    name: 'Go CLI Simulator',
    subtitle: 'Browser-Based Go Execution Terminal',
    category: 'Fullstack',
    categories: ['Fullstack', 'Backend'],
    featured: false,
    visualType: 'terminal',
    preview: '/image/preview-gocli.svg',
    description:
      'A web-based terminal simulator for writing and running Go code directly in the browser, featuring an integrated gonano text editor, command history, and keyboard shortcuts.',
    challenge:
      'Handling multi-line Go code execution with automatic fmt package imports, capturing stdout/stderr streams cleanly, and enforcing a 15-second execution timeout on the backend.',
    stack: ['Go', 'JavaScript', 'HTML/CSS', 'Web Terminal'],
    repo: 'https://github.com/YamamoJuan/gocli-simulator',
    live: 'https://gocli-simulator.vercel.app',
  },
  {
    id: 'OP-06',
    slug: 'student-performance-predictor',
    name: 'Student Performance Predictor',
    subtitle: 'End-to-End Academic Classification Pipeline',
    category: 'Data',
    categories: ['Data', 'AI / ML'],
    featured: false,
    visualType: 'ml',
    description:
      'An end-to-end machine learning workflow predicting a student’s final math performance tier (Low, Medium, High) from 30 demographic, study, and lifestyle attributes in the UCI Student Performance dataset.',
    challenge:
      'Explicitly excluding intermediate grades (G1 and G2) to prevent target data leakage so the model genuinely evaluates pre-exam demographic and behavioral signals.',
    stack: ['Python', 'Scikit-learn', 'Jupyter', 'Streamlit', 'EDA'],
    repo: 'https://github.com/YamamoJuan/student-performance-predictor',
    live: 'https://student-performance-predictor-9.streamlit.app/',
  },
  {
    id: 'OP-07',
    slug: 'smoking-health-risk',
    name: 'Smoking Health Risk',
    subtitle: '10-Year CHD Risk Classification App (ID)',
    category: 'Data',
    categories: ['Data', 'AI / ML'],
    featured: false,
    visualType: 'ml',
    description:
      'An Indonesian-language health risk estimation app built on the Framingham Heart Study dataset, featuring data cleaning, EDA, model comparison, hyperparameter tuning, and an interactive Streamlit UI.',
    challenge:
      'Comparing classification models with GridSearchCV across ROC-AUC, F1, Recall, and Precision while surfacing feature importance and clear non-diagnostic statistical disclaimers.',
    stack: ['Python', 'Scikit-learn', 'GridSearchCV', 'Streamlit', 'Jupyter'],
    repo: 'https://github.com/YamamoJuan/smoking-health-risk',
    live: 'https://smoking-health-risk-1.streamlit.app/',
  },
  {
    id: 'OP-08',
    slug: 'go-url-shortener',
    name: 'Go URL Shortener',
    subtitle: 'Low-Latency Link Shortening API',
    category: 'Backend',
    categories: ['Backend', 'Security & Infra'],
    featured: false,
    visualType: 'api',
    description:
      'A lightweight URL shortening service built with Go, Gin, and Redis for creating compact short links and resolving redirects with minimal overhead.',
    challenge:
      'Designing a clean Gin REST API backed by Redis key-value persistence for fast lookup and redirection.',
    stack: ['Go', 'Gin', 'Redis', 'REST API'],
    repo: 'https://github.com/YamamoJuan/go-url-shortener',
    live: null,
  },
  {
    id: 'OP-09',
    slug: 'filedrop',
    name: 'FileDrop',
    subtitle: 'Temporary Drag-and-Drop File Sharing',
    category: 'Fullstack',
    categories: ['Fullstack'],
    featured: false,
    visualType: 'fullstack',
    preview: '/image/preview-filedrop.svg',
    description:
      'A temporary file-sharing web application with drag-and-drop uploads and ephemeral storage management powered by Next.js and Supabase.',
    challenge:
      'Coordinating client-side upload states with Supabase Storage policies and temporary file lifecycle management.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/YamamoJuan/filedrop',
    live: 'https://sharingfilesementara.vercel.app',
  },
  {
    id: 'OP-10',
    slug: 'qr-absensi',
    name: 'QR Absensi',
    subtitle: 'QR-Code Attendance Recording System',
    category: 'Fullstack',
    categories: ['Fullstack', 'Backend'],
    featured: false,
    visualType: 'fullstack',
    preview: '/image/preview-qrabsensi.svg',
    description:
      'A QR-code-based attendance system enabling quick check-ins via QR scanning, backed by a Node.js server and Supabase database.',
    challenge:
      'Streamlining QR scan verification and attendance record persistence with minimal latency during check-in flows.',
    stack: ['Node.js', 'JavaScript', 'Supabase', 'QR Code'],
    repo: 'https://github.com/YamamoJuan/qr-absensi',
    live: 'https://absenpakaiqr.vercel.app',
  },
];

export const BACKGROUND_LOGS = {
  timeline: [
    {
      id: 'LOG-01',
      type: 'EDUCATION',
      period: 'Present',
      title: 'Information Technology — Undergraduate Student',
      organization: 'Higher Education',
      description:
        'Pursuing an undergraduate degree in Information Technology with hands-on projects across backend engineering, machine learning, data analysis, mobile development, and cybersecurity.',
    },
    {
      id: 'LOG-02',
      type: 'EXPERIENCE',
      period: 'July – September 2025',
      title: 'Warehouse Intern',
      organization: 'Telkom Akses Metro Lampung',
      description:
        'Completed an internship at Telkom Akses Metro Lampung supporting warehouse operations and telecommunications infrastructure logistics.',
    },
    {
      id: 'LOG-03',
      type: 'EDUCATION',
      period: 'Vocational Foundation',
      title: 'Computer and Network Engineering (TKJ)',
      organization: 'Vocational High School (SMK)',
      description:
        'Built foundational skills in computer hardware, Linux administration, routing/switching concepts, and network troubleshooting.',
    },
  ],
  certifications: [
    {
      id: 'CERT-01',
      title: 'Google AI Professional Certificate',
      issuer: 'Google',
      focus: 'Applied AI fundamentals, workflow design, and responsible AI practices.',
    },
    {
      id: 'CERT-02',
      title: 'AI for Data Analysis, Research & Insights',
      issuer: 'AI Fundamentals & Applied Tracks',
      focus: 'Foundational coursework covering data analysis, research workflows, insights generation, and core AI concepts.',
    },
  ],
};

export const SECURITY_RESEARCH = {
  intro:
    'I approach cybersecurity from an engineering curiosity perspective—studying how protocols, binaries, networks, and applications behave under stress so I can build more resilient systems.',
  tracks: [
    {
      id: 'SEC-01',
      tag: 'PROTOCOL',
      status: 'ACTIVE STUDY',
      title: 'Payment & Payload Structure Dissection',
      notes:
        'Built QRIS Lab to inspect EMVCo Merchant-Presented Mode TLV payloads, compare static vs. dynamic structures, and validate CRC checksums in an educational CLI.',
      repo: 'https://github.com/YamamoJuan/qris-lab',
    },
    {
      id: 'SEC-02',
      tag: 'BINARY',
      status: 'LEARNING',
      title: 'CTF & Binary Exploitation Fundamentals',
      notes:
        'Exploring how memory layout, stack frames, and low-level program execution work through introductory CTF exercises and hands-on technical problem solving.',
      repo: null,
    },
    {
      id: 'SEC-03',
      tag: 'APPSEC',
      status: 'APPLIED',
      title: 'API Validation & Access Control Patterns',
      notes:
        'Practicing Row Level Security (RLS) policies in Supabase/PostgreSQL (Chatter) and documenting webhook & payment security patterns with automated tests (Telco Health Connect).',
      repo: 'https://github.com/YamamoJuan/telco-health-connect',
    },
    {
      id: 'SEC-04',
      tag: 'LINUX & NET',
      status: 'FOUNDATION',
      title: 'Linux Environments & Network Analysis',
      notes:
        'Building on a TKJ vocational networking background while practicing packet inspection, host discovery, and web proxy basics using Wireshark, Nmap, and Burp Suite.',
      repo: null,
    },
  ],
};

export const TOPOLOGY_NODES = [
  {
    id: 'core',
    label: 'SENTINEL // JUAN',
    sub: 'IT Student & Builder',
    x: 220,
    y: 165,
    primary: true,
    details: 'Central engineering workspace bridging backend systems, applied AI, and security fundamentals.',
    tech: ['Go', 'Python', 'TypeScript', 'Linux'],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    sub: 'Go · FastAPI · Redis',
    x: 88,
    y: 68,
    details: 'REST APIs, execution sandboxes, webhook validation, and low-latency Redis caching.',
    tech: ['Go CLI Simulator', 'Telco Health Connect', 'Go URL Shortener'],
  },
  {
    id: 'ai',
    label: 'AI / DATA',
    sub: 'RAG · FAISS · Sklearn',
    x: 356,
    y: 72,
    details: 'Transparent PDF RAG pipelines with citations and leak-free Scikit-learn classification models.',
    tech: ['Kas-AI', 'Student Performance Predictor', 'Smoking Health Risk'],
  },
  {
    id: 'security',
    label: 'SECURITY',
    sub: 'EMVCo · Linux · CTF',
    x: 364,
    y: 256,
    details: 'Protocol dissection, CRC validation, RLS access control, and ongoing CTF & binary exploration.',
    tech: ['QRIS Lab', 'RLS Policies', 'CTF Fundamentals'],
  },
  {
    id: 'clients',
    label: 'CLIENTS',
    sub: 'Next.js · Flutter · WebRTC',
    x: 82,
    y: 258,
    details: 'Responsive web interfaces and cross-platform mobile apps with realtime messaging & WebRTC.',
    tech: ['Chatter', 'FileDrop', 'QR Absensi'],
  },
];
