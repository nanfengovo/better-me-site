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
    journey: string;
    trust: string;
    faq: string;
    download: string;
    tryOnline: string;
    switchLang: string;
    switchLangHref: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCtaMacArm: string;
    primaryCtaMacIntel: string;
    primaryCtaWin: string;
    primaryCtaLinux: string;
    primaryCtaMobile: string;
    secondaryCta: string;
    metaPrefix: string;
    metaFree: string;
    metaPlatforms: string;
    metaOtherLink: string;
    metaIntelLink: string;
    mobileCopied: string;
    badges: string[];
    windowTitle: string;
  };
  pain: {
    eyebrow: string;
    heading: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  journey: {
    eyebrow: string;
    heading: string;
    subheading: string;
    acts: {
      step: string;
      title: string;
      subtitle: string;
      bullets: string[];
      windowTitle: string;
      disclaimer?: string;
      phoneUseTag?: string;
      phoneUseTitle?: string;
      phoneUseDesc?: string;
      placeholderTitle?: string;
      placeholderDesc?: string;
      extraAlts?: string[];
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
      title: string;
      desc: string;
    }[];
  };
  desktop: {
    eyebrow: string;
    heading: string;
    subheading: string;
    features: {
      title: string;
      desc: string;
    }[];
    shortcutsWindowTitle: string;
    shellPlaceholderTitle: string;
    shellPlaceholderDesc: string;
  };
  compare: {
    eyebrow: string;
    heading: string;
    colDimension: string;
    colOther: string;
    colBetterMe: string;
    rows: {
      dimension: string;
      other: string;
      betterMe: string;
    }[];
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
