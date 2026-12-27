export type Lang = "en" | "ar";

export type Dictionary = {
  dir: "ltr" | "rtl";
  nav: { projects: string; about: string; skills: string; contact: string };
  githubLabel: string;
  linkedinLabel: string;
  hero: {
    eyebrow: string;
    roleList: string[];
    engineer: string;
    title: string;
    tagline: string;
    scroll: string;
  };
  selectedWork: { heading: string; viewAll: string; viewCaseStudy: string };
  about: { label: string; bio: string };
  skills: {
    heading: string;
    lead: string;
    helpHint: string;
    dragHint: string;
    dragHintTouch: string;
    tryHint: string;
    skillDefs: string[];
  };
  contact: {
    label: string;
    headingLine1: string;
    headingLine2: string;
    headingAccent: string;
    copyDefault: string;
    copyTouch: string;
    copyDone: string;
    footerLeft: string;
    footerRight: string;
  };
  projectsPage: {
    backHome: string;
    title: string;
    subtitle: string;
    ctaHeading: string;
    ctaLink: string;
  };
  study: { work: string; flow: string; stack: string; next: string; all: string };
  langToggleLabel: string;
};

const en: Dictionary = {
  dir: "ltr",
  nav: { projects: "Projects", about: "About", skills: "Skills", contact: "Contact" },
  githubLabel: "GitHub ↗",
  linkedinLabel: "LinkedIn ↗",
  hero: {
    eyebrow: "Abdullah Hesham",
    roleList: ["Backend", "Software", "QA", "DevOps"],
    engineer: "Engineer",
    title: "Backend and QA engineer",
    tagline: "I build the backend, then I go looking for what's wrong with it.",
    scroll: "Projects",
  },
  selectedWork: {
    heading: "Selected Work",
    viewAll: "View all projects →",
    viewCaseStudy: "View case study →",
  },
  about: {
    label: "02 — About",
    bio: "Backend and QA, mostly Python. I build systems and test them, and I test what other people build too. I've filed more than a thousand issues over the past year, so my team is probably sick of me. Cairo, graduating 2027.",
  },
  skills: {
    heading: "Skills",
    lead: "Mostly Python. Django and FastAPI on top of PostgreSQL and Redis, tested with pytest, Newman and Playwright, and shipped with Docker, GitHub Actions and AWS.",
    helpHint: "I can help with ↘",
    dragHint: "drag & fling ↙",
    dragHintTouch: "hold & fling ↙",
    tryHint: "Try me",
    skillDefs: [
      "Python", "Django", "DRF", "FastAPI", "Flask", "SQLAlchemy", "PostgreSQL", "MySQL", "Oracle", "Redis", "Celery",
      "pytest", "Vitest", "Postman", "Newman", "Playwright", "Docker", "GitHub Actions", "AWS", "Linux", "Nginx", "Git",
      "JavaScript", "TypeScript", "React", "Next.js", "React Native", "Java", "C++", "PHP",
    ],
  },
  contact: {
    label: "04 — Contact",
    headingLine1: "Got a backend",
    headingLine2: "to build or",
    headingAccent: "break?",
    copyDefault: "[ click to copy ]",
    copyTouch: "[ tap to copy ]",
    copyDone: "[ copied ✓ ]",
    footerLeft: "© 2026 Abdullah Hesham",
    footerRight: "Cairo, Egypt",
  },
  projectsPage: {
    backHome: "← Back home",
    title: "All Projects",
    subtitle: "What I built, what I tested, and which parts were mine.",
    ctaHeading: "Have something like this?",
    ctaLink: "Get in touch →",
  },
  study: {
    work: "What I did",
    flow: "How it runs",
    stack: "Built with",
    next: "Next project",
    all: "All projects",
  },
  langToggleLabel: "AR",
};

const ar: Dictionary = {
  dir: "rtl",
  nav: { projects: "المشاريع", about: "عني", skills: "المهارات", contact: "كلمني" },
  githubLabel: "GitHub ↗",
  linkedinLabel: "LinkedIn ↗",
  hero: {
    eyebrow: "عبدالله هشام",
    roleList: ["Backend", "Software", "QA", "DevOps"],
    engineer: "مهندس",
    title: "مهندس Backend و QA",
    tagline: "ببني الـbackend، وبعدين أقعد أدوّر على اللي غلط فيه.",
    scroll: "المشاريع",
  },
  selectedWork: {
    heading: "من شغلي",
    viewAll: "شوف كل المشاريع ←",
    viewCaseStudy: "شوف التفاصيل ←",
  },
  about: {
    label: "٠٢ — عني",
    bio: "Backend و QA، ومعظم شغلي Python. ببني systems وبعملها testing، وبعمل testing لشغل غيري كمان. فتحت أكتر من ألف issue في السنة اللي فاتت، فغالبًا التيم زهق مني. من القاهرة، وهتخرّج في 2027.",
  },
  skills: {
    heading: "المهارات",
    lead: "شغلي أغلبه Python. بستخدم Django و FastAPI على PostgreSQL و Redis، والـtesting بـpytest و Newman و Playwright، والـdeployment بـDocker و GitHub Actions و AWS.",
    helpHint: "أقدر أساعدك في ↙",
    dragHint: "اسحب وارمي ↘",
    dragHintTouch: "امسك وارمي ↘",
    tryHint: "جرّبني",
    skillDefs: [
      "Python", "Django", "DRF", "FastAPI", "Flask", "SQLAlchemy", "PostgreSQL", "MySQL", "Oracle", "Redis", "Celery",
      "pytest", "Vitest", "Postman", "Newman", "Playwright", "Docker", "GitHub Actions", "AWS", "Linux", "Nginx", "Git",
      "JavaScript", "TypeScript", "React", "Next.js", "React Native", "Java", "C++", "PHP",
    ],
  },
  contact: {
    label: "٠٤ — كلمني",
    headingLine1: "عندك backend",
    headingLine2: "عايز يتبني أو",
    headingAccent: "يتكسر؟",
    copyDefault: "[ دوس للنسخ ]",
    copyTouch: "[ دوس للنسخ ]",
    copyDone: "[ اتنسخ ✓ ]",
    footerLeft: "© 2026 عبدالله هشام",
    footerRight: "القاهرة، مصر",
  },
  projectsPage: {
    backHome: "→ ارجع للرئيسية",
    title: "كل المشاريع",
    subtitle: "بنيت إيه، وعملت testing لإيه، وأنهي جزء كان شغلي.",
    ctaHeading: "عندك حاجة شبه كده؟",
    ctaLink: "كلمني ←",
  },
  study: {
    work: "عملت إيه",
    flow: "بيشتغل إزاي",
    stack: "الـStack",
    next: "المشروع اللي بعده",
    all: "كل المشاريع",
  },
  langToggleLabel: "EN",
};

export const dictionaries: Record<Lang, Dictionary> = { en, ar };
