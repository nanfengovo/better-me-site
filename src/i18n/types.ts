export type Locale = 'zh' | 'en';

export interface SiteCopy {
  lang: Locale;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    brandName: string;
    compare: string;
    trust: string;
    journey: string;
    developers: string;
    author: string;
    faq: string;
    download: string;
    tryOnline: string;
    switchLang: string;
    switchLangHref: string;
    cmdHint: string;
    menuOpen: string;
    menuClose: string;
    drawerCaption: string;
  };
  manifesto: {
    clauses: string[];
    stats: { value: string; label: string }[];
  };
  showcase: {
    sectionTitle: string;
    items: {
      id: 'guard' | 'write' | 'atlas' | 'interview' | 'desktop';
      num: string;
      shortLabel: string;
      title: string;
      desc: string;
      footnote?: string;
    }[];
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    switchThemeNight: string;
    switchThemeDawn: string;
    cardTierObsidian: string;
    cardTierIvory: string;
    scrollStatement: string;
    scrollSubstatement: string;
    dockTitle: string;
    dockSubtitle: string;
    primaryCtaMacArm: string;
    primaryCtaMacIntel: string;
    primaryCtaWin: string;
    primaryCtaLinux: string;
    primaryCtaMobile: string;
    secondaryCta: string;
    watchDemoCta: string;
    metaPrefix: string;
    metaFree: string;
    metaPlatforms: string;
    metaOtherLink: string;
    metaIntelLink: string;
    mobileCopied: string;
    mobileHint: string;
    mobileEmailCta: string;
    mobileEmailSubject: string;
    mobileEmailBodyPrefix: string;
    mobileCopyCta: string;
    mobileCopiedBtn: string;
    windowTitle: string;
  };
  launchVideo: {
    title: string;
    subtitle: string;
    close: string;
    duration: string;
  };
  groundingDemo: {
    header: string;
    factBaseLabel: string;
    verifiedChip: string;
    pendingChip: string;
    aiLabel: string;
    line1Prefix: string;
    line1FakeNum: string;
    line1BlockedMsg: string;
    line2Prefix: string;
    line2RealNum: string;
    line2VerifiedMsg: string;
    footnote: string;
    replay: string;
  };
  guard: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  write: {
    eyebrow: string;
    heading: string;
    subheading: string;
    anchors: { tag: string; text: string }[];
  };
  orbital: {
    eyebrow: string;
    heading: string;
    subheading: string;
    dragHint: string;
    clickHint: string;
    openDetailBtn: string;
    modalClose: string;
    modalPrev: string;
    modalNext: string;
    items: {
      id: 'guard' | 'inventory' | 'write' | 'atlas' | 'interview' | 'today' | 'desktop';
      num: string;
      shortLabel: string;
      title: string;
      caption: string;
      detailLead: string;
      bullets: string[];
      tag: string;
    }[];
  };
  atlas: {
    eyebrow: string;
    heading: string;
    subheading: string;
    windowTitle: string;
    disclaimer: string;
    anchors: { tag: string; text: string }[];
  };
  steps: {
    eyebrow: string;
    heading: string;
    cards: {
      id: 'step-1' | 'step-4' | 'step-5';
      num: string;
      title: string;
      desc: string;
      tag: string;
      imageAlt: string;
    }[];
  };
  atsCompare: {
    visualLabel: string;
    parserLabel: string;
    sliderAriaLabel: string;
    hint: string;
  };
  commuteDial: {
    title: string;
    badge: string;
    salaryLabel: string;
    rentLabel: string;
    disposableLabel: string;
    hourlyLabel: string;
    hourlyUnit: string;
    currency: string;
    footnote: string;
    tiers: {
      minutes: 15 | 30 | 45 | 60;
      label: string;
      rent: number;
      roundTripHours: number;
    }[];
  };
  trust: {
    eyebrow: string;
    heading: string;
    subheading: string;
    diagram: {
      step1: string;
      step2Title: string;
      step2Verified: string;
      step2Pending: string;
      step3: string;
      step4Title: string;
      step4Desc: string;
      step5: string;
    };
    pillars: {
      badge: string;
      title: string;
      desc: string;
      tags: string;
    }[];
  };
  desktop: {
    eyebrow: string;
    heading: string;
    subheading: string;
    perfChip: string;
    features: {
      title: string;
      desc: string;
      chip?: string;
    }[];
    shortcutsWindowTitle: string;
    shellWindowTitle: string;
    shellPlaceholderTitle: string;
    shellPlaceholderDesc: string;
    keycapsTitle: string;
    keycapsHint: string;
    keycaps: {
      combo: string;
      label: string;
      detail: string;
      opensPalette?: boolean;
    }[];
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    footerHint: string;
    close: string;
    items: {
      id: string;
      group: string;
      label: string;
      keywords: string;
      action: 'scroll' | 'feature' | 'download-native' | 'app' | 'lang';
      target?: string;
    }[];
  };
  compare: {
    eyebrow: string;
    heading: string;
    subheading: string;
    atmosphereHint: string;
    tierOceanLabel: string;
    tierOceanMeta: string;
    tierAmberLabel: string;
    tierAmberMeta: string;
    highlights: {
      badge: string;
      lead: string;
      desc: string;
    }[];
    colDimension: string;
    colOther: string;
    colBetterMe: string;
    rows: {
      dimension: string;
      other: string;
      betterMe: string;
    }[];
  };
  developers: {
    eyebrow: string;
    summary: string;
    summaryHint: string;
    ecosystemNote: string;
    items: {
      chip: string;
      title: string;
      desc: string;
    }[];
  };
  author: {
    eyebrow: string;
    heading: string;
    name: string;
    handle: string;
    role: string;
    bio: string;
    note: string;
    githubLabel: string;
    issuesLabel: string;
    releasesLabel: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  download: {
    eyebrow: string;
    heading: string;
    subheading: string;
    versionLabel: string;
    changelogLabel: string;
    shaLabel: string;
    downloadBtn: string;
    recommendedTag: string;
    cards: {
      id: 'mac-arm' | 'mac-x64' | 'win-x64' | 'linux-x64';
      title: string;
      arch: string;
      format: string;
      note: string;
    }[];
  };
  installGuide: {
    close: string;
    titlePrefix: string;
    subtitle: string;
    copyBtn: string;
    copiedBtn: string;
    shaTitle: string;
    mac: {
      steps: string[];
      damagedTip: string;
      damagedCmd: string;
      gatekeeperTip: string;
      shaCmd: string;
    };
    win: {
      steps: string[];
      smartScreenTip: string;
      shaCmd: string;
    };
    linux: {
      steps: string[];
      chmodCmd: string;
      shaCmd: string;
    };
  };
  footer: {
    copyright: string;
    github: string;
    changelog: string;
    tryOnline: string;
    switchLang: string;
    switchLangHref: string;
  };
}
