import type { SiteCopy } from './types';

export const en: SiteCopy = {
  lang: 'en',
  seo: {
    title: 'BetterMe — Evidence-Grounded AI Career Desktop OS',
    description:
      'Turn real experience into verified career assets. From career inventory, non-fabricating resume writing, and 3D Job Atlas commute modeling to mock interviews—100% local-first and free to download.',
    ogTitle: 'BetterMe — Evidence-Grounded AI Career Desktop OS',
    ogDescription:
      'One FactBase driving 119 resume layouts, 3D Job Atlas, read-only phone-use capture, and bilingual mock interviews. Your data never leaves your computer.',
  },
  nav: {
    journey: 'Workflow',
    trust: 'Why Trust It',
    faq: 'FAQ',
    download: 'Download',
    tryOnline: 'Try Online',
    switchLang: '简体中文',
    switchLangHref: '',
  },
  hero: {
    eyebrow: 'Local-First · Evidence-Grounded Career Workspace',
    titleLine1: 'AI that never invents your past',
    titleLine2: 'From resume to offer, in one desktop app',
    subtitle:
      'Organize real experience into a verified FactBase first, then project tailored Chinese and English resumes, compare commute isochrones and post-rent income in 3D, and practice verbatim mock interviews. Everything stays on your machine.',
    primaryCtaMacArm: 'Download for macOS (Apple Silicon)',
    primaryCtaMacIntel: 'Download for macOS (Intel)',
    primaryCtaWin: 'Download for Windows (x64)',
    primaryCtaLinux: 'Download for Linux (AppImage)',
    primaryCtaMobile: 'Download Desktop App on PC',
    secondaryCta: 'Try Online (Browser Preview)',
    metaPrefix: 'Latest',
    metaFree: 'Free forever',
    metaPlatforms: 'macOS / Windows / Linux',
    metaOtherLink: 'All installers',
    metaIntelLink: 'Intel Mac',
    mobileCopied: 'Link copied — open on your computer to download',
    badges: ['Completely Free', '100% Local-First', 'Bring Your Own Model · Offline Ready'],
    windowTitle: 'BetterMe · Resume Studio',
  },
  pain: {
    eyebrow: 'Why We Built BetterMe',
    heading: 'Three broken promises of typical AI resume tools',
    items: [
      {
        title: 'Hallucinated metrics that collapse in interviews',
        desc: 'Most tools let an LLM invent “+40% performance” out of thin air. BetterMe isolates unverified notes and blocks any novel number introduced during AI rewrites, inserting [X] placeholders instead.',
      },
      {
        title: 'Template lock-in and scattered job tabs',
        desc: 'Switching layouts breaks edits, job links go stale, and comparing commute time against rent takes endless spreadsheets. BetterMe projects every resume from one FactBase and unifies search, prep, and tracking.',
      },
      {
        title: 'Uploading sensitive career history to someone else’s cloud',
        desc: 'Your work history, compensation targets, and interview notes are deeply personal. BetterMe stores everything locally in SQLite and IndexedDB and even works offline via Ollama.',
      },
    ],
  },
  journey: {
    eyebrow: 'The End-to-End Job Search Journey',
    heading: 'Five connected acts from real experience to signed offer',
    subheading: 'Instead of one generic chat box, every stage has a dedicated workspace.',
    acts: [
      {
        step: 'Act 1 · Inventory',
        title: 'Gather what you truly built before writing a line',
        subtitle: 'Career Inventory Interview + Single Source of Truth (FactBase)',
        bullets: [
          'Walk through past drafts and projects with guided inventory interviews, including hold-to-speak local Mandarin transcription (audio never leaves your device).',
          'Store verified metrics and causal context once in FactBase—unverified claims stay strictly isolated, and editing once updates every projected resume.',
          'Hiding an item for a tailored application only changes that view while keeping your FactBase intact.',
        ],
        windowTitle: 'Career Inventory & FactBase',
      },
      {
        step: 'Act 2 · Write Resumes',
        title: 'Polish your wording without ever inventing a number',
        subtitle: '119 Layouts · Non-Fabricating Copilot · One-Click English ATS',
        bullets: [
          'Includes 119 resume layouts, 60fps drag-and-drop reordering, live A4 page-break guides, click-to-edit from the paper, and an instant Visual | ATS Parser toggle.',
          'The inline writing copilot tightens phrasing and logic while scaffolding missing metrics with [X] prompts instead of fabricating figures.',
          'Switch into English ATS mode (ats-en) with a built-in checklist, and export PDF, DOCX, Markdown, RenderCV YAML, JSON Resume, or a self-contained offline HTML portfolio (with PII redacted by default).',
        ],
        windowTitle: 'Resume Studio · 119 Layouts & Writing Copilot',
      },
      {
        step: 'Act 3 · Explore Jobs',
        title: 'See real offices, commute rings, and official openings in 3D',
        subtitle: '3D Job Atlas · Commute & Rent Net Value · Read-Only Device Mirror',
        bullets: [
          '4-tier office reverse lookup (supporting batch verification up to 200 jobs) paired with 15 / 30 / 45 / 60-minute transit isochrones, multi-target housing sweet spots, nearby environment radar, and post-rent disposable income / effective hourly wage comparisons.',
          'Includes a China-MNC controller perspective and a curated 15-employer official ATS pack (supporting Workday, Eightfold PCS, Workable, SmartRecruiters, and Greenhouse), with zero-fabrication JD signals for headcount vs. vendor, hybrid days, and English environment.',
          'Real-device mirror & phone-use visual collector (macOS iPhone Mirroring or Android adb + scrcpy, ~708ms/screen local Vision OCR): strictly read-only collection across BOSS Zhipin, 51JOB, Liepin, LinkedIn, and Zhaopin—blocking apply/message writes and pausing for human control on logins or CAPTCHAs.',
        ],
        windowTitle: '3D Job Atlas · Commute Isochrones & Device Mirror',
        phoneUseTag: 'Device Mirror · Read-Only',
        phoneUseTitle: 'Device Mirror Demo Video Coming Soon',
        phoneUseDesc:
          'Visually read job details from your own mirrored phone screen across BOSS Zhipin, 51JOB, Liepin, LinkedIn, and Zhaopin—pausing immediately for you on logins or CAPTCHAs and importing only after review.',
        disclaimer:
          'Collection is strictly read-only and operated directly by you on your own device; platform names and trademarks belong to their respective owners, and BetterMe is not affiliated with them.',
      },
      {
        step: 'Act 4 · Interview Prep',
        title: 'Drill with bilingual mock interviews grounded in your resume',
        subtitle: 'Verbatim Answer Diagnostics · Practice Workshop · Offline Ready',
        bullets: [
          'Run Chinese or English technical and behavioral mock interviews tailored to your target JD and verified FactBase.',
          'Receive line-by-line diagnostics quoting your exact answer verbatim to pinpoint missing evidence or weak structure.',
          'Send any weak answer directly into the Practice Workshop for targeted drills—compatible with local Ollama models.',
        ],
        windowTitle: 'AI Career Advisor & Practice Workshop',
      },
      {
        step: 'Act 5 · Stay in Flow',
        title: 'Open the app each morning and know your exact next move',
        subtitle: 'Today & Goals Hub · Follow-Ups · 20-Node Autopilot',
        bullets: [
          'The zero-auto-LLM Today & Goals Hub summarizes FactBase readiness, pending tasks, due retests, and active applications at a glance.',
          'Compare ad-hoc offers and compensation packages inside a restricted QuickJS sandbox, while keeping all application notes in one local hub.',
          'Orchestrate repeatable job-search steps with the 20-node Autopilot Studio—logins, CAPTCHAs, and final submissions always remain strictly human-in-the-loop.',
        ],
        windowTitle: 'Today & Goals Hub · 20-Node Autopilot',
      },
    ],
  },
  trust: {
    eyebrow: 'Built for Verifiable Trust',
    heading: 'No hallucinations, no cloud lock-in, no silent actions',
    subheading: 'Truthfulness is enforced in code—not just promised in a prompt.',
    diagram: {
      step1: 'Your Real Experience',
      step2Title: 'Single FactBase',
      step2Verified: '✓ Verified Metrics',
      step2Pending: '⚠ Unverified Quarantine',
      step3: 'AI Phrasing Polish',
      step4Title: 'Grounding Guard',
      step4Desc: 'Blocks novel numbers and inserts [X] scaffolds',
      step5: 'Traceable Resume & Export',
    },
    pillars: [
      {
        title: '100% Local-First Storage',
        desc: 'Profiles, FactBase, saved jobs, and interview logs live in local SQLite and IndexedDB with multi-tenant isolation, checkpoints, JSON Resume portability, and an optional local MCP Server for your IDE.',
      },
      {
        title: 'Bring Your Own Model—or Go Offline',
        desc: 'Connect DeepSeek, OpenAI, or Gemini API keys, link an existing ChatGPT account, or run completely offline with local Ollama. Editing, all 119 templates, and exports work even with zero AI configured.',
      },
      {
        title: 'Human Control at Every Boundary',
        desc: 'Device mirroring blocks write actions at the lowest layer, FactBase changes require line-by-line approval, and sign-ins, CAPTCHAs, and submissions always stay in your hands.',
      },
    ],
  },
  desktop: {
    eyebrow: 'Desktop Craft',
    heading: 'A native-feeling workspace built for speed',
    subheading: 'More than a wrapped webpage: bundled local services with 6.72× faster cold-start p50, full keyboard navigation, and light/dark themes.',
    features: [
      {
        title: 'macOS Sequoia-Style Desktop Shell',
        desc: 'Dynamic aerial wallpapers, desktop widgets, Windowed Launchpad, and a freely resizable Agent sidebar.',
      },
      {
        title: '⌘K Command Palette & Keycap Recorder',
        desc: 'Jump across workspaces, switch themes, or export without lifting your hands; rebind any shortcut with conflict detection.',
      },
      {
        title: 'Ice-Crystal Daylight & Obsidian Dark',
        desc: 'Follows your system appearance automatically—crisp paper readability by day, focused contrast for 3D maps at night.',
      },
    ],
    shortcutsWindowTitle: 'System Settings · Keyboard Shortcuts',
    shellPlaceholderTitle: 'Sequoia Desktop Shell Video Coming Soon',
    shellPlaceholderDesc: 'A short desktop recording showcasing dynamic wallpapers, widgets, Launchpad, and resizable sidebars will be added here.',
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Typical AI Resume Builders vs. BetterMe',
    colDimension: 'Capability',
    colOther: 'Typical AI Resume Tools',
    colBetterMe: 'BetterMe Desktop',
    rows: [
      {
        dimension: 'Data Ownership',
        other: 'Locked in third-party cloud accounts with opaque retention',
        betterMe: '100% local on your machine with standard JSON Resume export',
      },
      {
        dimension: 'Factual Integrity',
        other: 'Models invent metrics that fail technical screening',
        betterMe: 'Unverified notes isolated; novel numbers blocked with [X] prompts',
      },
      {
        dimension: 'Layouts & Export',
        other: 'A handful of rigid layouts; switching templates breaks formatting',
        betterMe: '119 layouts + one-click English ATS projected from one FactBase',
      },
      {
        dimension: 'Job Discovery',
        other: 'Flat job lists and manual spreadsheet math for commute & rent',
        betterMe: '3D Job Atlas office lookup, transit isochrones & post-rent net value',
      },
      {
        dimension: 'Interview & Tracking',
        other: 'Stops after PDF export; forces you into disconnected tabs',
        betterMe: 'Verbatim bilingual mock interviews → targeted drills → Today Hub',
      },
    ],
  },
  faq: {
    eyebrow: 'Before You Download',
    heading: 'Frequently Asked Questions',
    items: [
      {
        q: 'Is BetterMe really free?',
        a: 'Yes. Both the desktop app and the browser preview are free to download and use. AI features use a Bring-Your-Own-Model setup (DeepSeek, OpenAI, or Gemini API keys, your ChatGPT account, or local Ollama completely offline). Editing, all 119 templates, deterministic ATS diagnostics, and all export formats work even without configuring any AI.',
      },
      {
        q: 'Where is my resume data stored, and is it used to train models?',
        a: 'Your profile, FactBase, saved opportunities, and interview notes stay locally on your device in SQLite and IndexedDB. BetterMe has no central server collecting your resumes. Only the snippets you explicitly authorize during an AI task are sent to the model provider you configured—or stay 100% on-device with Ollama.',
      },
      {
        q: 'What if macOS says the app is “damaged” or from an “unidentified developer”?',
        a: 'Current macOS builds use ad-hoc signing without commercial Apple notarization. If Gatekeeper says the developer cannot be verified, open System Settings → Privacy & Security and click “Open Anyway”. If macOS reports the app is damaged, run one command in Terminal: xattr -cr /Applications/BetterMe.app (clicking Download on this page shows a copyable guide).',
      },
      {
        q: 'What about the blue SmartScreen prompt on Windows?',
        a: 'Because Windows installers are not yet commercially code-signed, Windows Defender SmartScreen will show a warning on first launch. Click “More info” and then “Run anyway” to install, and optionally verify the published SHA-256 checksum first.',
      },
      {
        q: 'Which operating systems and architectures are supported?',
        a: 'macOS (Apple Silicon arm64 and Intel x64 via .dmg), Windows (x64 via -setup.exe), and Linux (x64, glibc ≥ 2.34 via .AppImage).',
      },
      {
        q: 'What does Real-Device Mirror (phone-use) require?',
        a: 'It is completely optional. On macOS, iPhone Mirroring requires Apple Continuity plus Screen Recording and Accessibility permissions. On Android, it uses local adb and scrcpy. Collection is strictly read-only and never auto-applies or sends messages.',
      },
      {
        q: 'How can I verify the downloaded installer checksum?',
        a: 'Every release includes SHA256SUMS-*.txt files. Run shasum -a 256 <filename> on macOS/Linux or certutil -hashfile <filename> SHA256 on Windows and compare the hash with the matching SHA256SUMS file.',
      },
    ],
  },
  download: {
    eyebrow: 'Free Desktop Download',
    heading: 'Put your career OS back on your own computer',
    subheading: 'Pick the installer for your OS. Every build ships with SHA-256 checksums.',
    versionLabel: 'Version',
    changelogLabel: 'Release notes',
    shaLabel: 'SHA256SUMS',
    downloadBtn: 'Download',
    recommendedTag: 'Best for this device',
    cards: [
      {
        id: 'mac-arm',
        title: 'macOS · Apple Silicon',
        arch: 'M1 / M2 / M3 / M4 (arm64)',
        format: '.dmg installer',
        note: 'Includes full local services and iPhone Mirroring support',
        fallbackSize: '~140 MB',
      },
      {
        id: 'mac-x64',
        title: 'macOS · Intel',
        arch: 'Intel (x64)',
        format: '.dmg installer',
        note: 'For Intel-based Mac computers',
        fallbackSize: '~145 MB',
      },
      {
        id: 'win-x64',
        title: 'Windows',
        arch: 'Windows 10 / 11 (x64)',
        format: '-setup.exe installer',
        note: 'Custom install path & Android device mirroring ready',
        fallbackSize: '~120 MB',
      },
      {
        id: 'linux-x64',
        title: 'Linux',
        arch: 'x64 (glibc ≥ 2.34)',
        format: '.AppImage portable binary',
        note: 'Mark executable and run directly',
        fallbackSize: '~130 MB',
      },
    ],
  },
  installGuide: {
    close: 'Close',
    titlePrefix: 'Downloading',
    subtitle: 'Current installers are not commercially code-signed yet. If your OS shows a security prompt on first launch, follow these steps:',
    copyBtn: 'Copy command',
    copiedBtn: 'Copied',
    shaTitle: 'Verify Checksum (Optional)',
    mac: {
      steps: [
        'Open the downloaded .dmg file and drag BetterMe into your Applications folder.',
        'If macOS blocks the first launch, follow the prompt that matches what you see:',
      ],
      damagedTip: 'If macOS says the app “is damaged and can’t be opened”: paste and run this command in Terminal, then open BetterMe again.',
      damagedCmd: 'xattr -cr /Applications/BetterMe.app',
      gatekeeperTip: 'If macOS says it is from an “unidentified developer”: open System Settings → Privacy & Security and click “Open Anyway”.',
      shaCmd: 'shasum -a 256 ~/Downloads/BetterMe-*.dmg',
    },
    win: {
      steps: [
        'Run the downloaded BetterMe-*-setup.exe installer.',
        'If Windows Defender SmartScreen displays “Windows protected your PC”:',
      ],
      smartScreenTip: 'Click “More info” beneath the warning text, then click “Run anyway” at the bottom right to proceed.',
      shaCmd: 'certutil -hashfile BetterMe-setup.exe SHA256',
    },
    linux: {
      steps: [
        'Grant execute permission to the downloaded .AppImage and launch it from your terminal:',
      ],
      chmodCmd: 'chmod +x BetterMe-*.AppImage && ./BetterMe-*.AppImage',
      shaCmd: 'sha256sum BetterMe-*.AppImage',
    },
  },
  footer: {
    copyright: '© BetterMe · Local-First Career OS',
    github: 'Releases & Site Repo',
    changelog: 'Release Notes',
    tryOnline: 'Try Online',
    switchLang: '简体中文',
    switchLangHref: '',
  },
};
