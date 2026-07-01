export type Lang = "en" | "ar";

export type ProjectCopy = {
  num: string;
  name: string;
  category: string;
  year: string;
  href: string;
  problem: string;
  stack: string[];
};

export type CaseStudyCopy = {
  navCaseLabel: string;
  navSource: string;
  kicker: string;
  title: string[];
  titleAccent: string;
  lede: string;
  meta: { role: string; timeline: string; domain: string; status: string };
  metaValues: { role: string; timeline: string; domain: string; status: string };
  visualCaption: string;
  problemLabel: string;
  problemHeadline: string;
  problemBody: string;
  approachLabel: string;
  steps: { n: string; title: string; body: string }[];
  lifecycleLabel: string;
  pipeline: { tag: string; title: string; note: string }[];
  pipelineCaption: string;
  outcomeLabel: string;
  stats: { value: string; label: string }[];
  stackLabel: string;
  stack: string[];
  nextProjectLabel: string;
  nextProjectTitle: string;
  allWork: string;
};

export type Dictionary = {
  dir: "ltr" | "rtl";
  nav: { projects: string; about: string; skills: string; contact: string };
  githubLabel: string;
  linkedinLabel: string;
  hero: {
    eyebrow: string;
    roleList: string[];
    engineer: string;
    tagline: string;
    scroll: string;
  };
  selectedWork: { heading: string; viewAll: string; viewCaseStudy: string };
  projects: ProjectCopy[];
  about: { label: string; bio: string };
  skills: {
    heading: string;
    lead: { pre: string; em: string; mid1: string; strong1: string; mid2: string; strong2: string; mid3: string; strong3: string; mid4: string; strong4: string; end: string };
    helpHint: string;
    dragHint: string;
    tryHint: string;
    skillDefs: string[];
  };
  contact: {
    label: string;
    headingLine1: string;
    headingLine2: string;
    headingAccent: string;
    copyDefault: string;
    copyDone: string;
    footerLeft: string;
    footerRight: string;
  };
  projectsPage: {
    backHome: string;
    title: string;
    countSuffix: string;
    subtitle: string;
    ctaHeading: string;
    ctaLink: string;
  };
  caseStudy: CaseStudyCopy;
  langToggleLabel: string;
};

const en: Dictionary = {
  dir: "ltr",
  nav: { projects: "Projects", about: "About", skills: "Skills", contact: "Contact" },
  githubLabel: "GitHub ↗",
  linkedinLabel: "LinkedIn ↗",
  hero: {
    eyebrow: "Abdullah Hesham",
    roleList: ["Backend", "QA & Test", "Full-Stack", "DevOps", "Frontend"],
    engineer: "Engineer",
    tagline:
      "Backend & QA engineer who treats reliability as a feature — designing APIs, hardening systems with tests, and shipping the infrastructure underneath.",
    scroll: "Scroll",
  },
  selectedWork: {
    heading: "Selected Work",
    viewAll: "View all projects →",
    viewCaseStudy: "View case study →",
  },
  projects: [
    {
      num: "01",
      name: "Multitenant RBAC SaaS",
      category: "SaaS Platform",
      year: "2025",
      href: "/projects/rbac-saas",
      problem:
        "One platform, many education centers — each with isolated data, branch hierarchies, and role-scoped permissions down to the action level.",
      stack: ["Django", "DRF", "PostgreSQL", "Redis", "Docker"],
    },
    {
      num: "02",
      name: "Clinic Management System",
      category: "Healthcare",
      year: "2024",
      href: "/projects/rbac-saas",
      problem:
        "Appointments, patient records, and billing for a multi-doctor practice — with audit trails and zero double-booking.",
      stack: ["Django", "DRF", "PostgreSQL", "Celery"],
    },
    {
      num: "03",
      name: "API Test Automation Suite",
      category: "QA / Tooling",
      year: "2024",
      href: "/projects/rbac-saas",
      problem:
        "Contract and regression coverage across 120+ endpoints, wired into CI so a broken response shape never reaches staging.",
      stack: ["Python", "Pytest", "Postman", "GitHub Actions"],
    },
    {
      num: "04",
      name: "Logistics Dispatch API",
      category: "Backend / Infra",
      year: "2023",
      href: "/projects/rbac-saas",
      problem:
        "Real-time order routing and driver assignment under load, with idempotent writes and graceful retries.",
      stack: ["Flask", "PostgreSQL", "Docker", "AWS"],
    },
  ],
  about: {
    label: "02 — About",
    bio: "I'm a software engineer who started in QA — which taught me to distrust happy paths and design systems that survive the messy real world. Today I architect backends in Django and DRF, automate testing across hundreds of endpoints, containerize and ship with Docker and CI, and bring it all to life with a clean Next.js frontend. Backend depth, frontend taste.",
  },
  skills: {
    heading: "Skills",
    lead: {
      pre: "In pursuit of ",
      em: "reliable systems",
      mid1: ", I went from ",
      strong1: "testing",
      mid2: " other people's code to ",
      strong2: "architecting",
      mid3: " backends in Django & DRF, ",
      strong3: "containerizing",
      mid4: " services with Docker and CI, and shipping them on ",
      strong4: "AWS",
      end: " — then tying it together with a clean Next.js frontend.",
    },
    helpHint: "I can help with ↘",
    dragHint: "drag & fling ↙",
    tryHint: "Try me",
    skillDefs: [
      "Python", "Django", "DRF", "Flask", "PostgreSQL", "MySQL", "Redis", "Docker",
      "CI/CD", "GitHub Actions", "AWS", "Linux", "Nginx", "Next.js", "JavaScript",
      "Pytest", "Postman", "Celery", "Java", "PHP", "Git",
    ],
  },
  contact: {
    label: "04 — Contact",
    headingLine1: "Let's build",
    headingLine2: "something",
    headingAccent: "solid",
    copyDefault: "[ click to copy ]",
    copyDone: "[ copied ✓ ]",
    footerLeft: "© 2026 Abdullah Hesham",
    footerRight: "Backend · QA · DevOps · Built to last",
  },
  projectsPage: {
    backHome: "← Back home",
    title: "All Projects",
    countSuffix: "/ problems solved",
    subtitle:
      "Backend-first systems work — APIs, data models, and infrastructure built to survive production, not just a demo.",
    ctaHeading: "Have a system that needs building?",
    ctaLink: "Get in touch →",
  },
  caseStudy: {
    navCaseLabel: "Case Study / 01",
    navSource: "Source ↗",
    kicker: "Multitenant SaaS — 2025",
    title: ["Multitenant ", " SaaS"],
    titleAccent: "RBAC",
    lede: "A single platform serving multiple education centers — each with fully isolated data, branch hierarchies, and permissions scoped down to the individual action.",
    meta: { role: "Role", timeline: "Timeline", domain: "Domain", status: "Status" },
    metaValues: {
      role: "Backend Lead · Sole Engineer",
      timeline: "2025 · 4 months",
      domain: "Education / B2B",
      status: "Live in production",
    },
    visualCaption: "// product screenshot — tenant admin dashboard",
    problemLabel: "01 — The Problem",
    problemHeadline: "Education centers running multiple branches needed one system — but their data could never mix.",
    problemBody: "A teacher at one branch must never see another's students. An owner needs everything; a receptionist needs just enough. Off-the-shelf RBAC libraries assumed a single tenant and a flat list of roles — neither held up against branch hierarchies, shared staff, and the requirement that a single leaked record would break trust with every customer.",
    approachLabel: "02 — Approach",
    steps: [
      { n: "01", title: "Tenant isolation at the query layer", body: "Every model is scoped by tenant through a base manager — so isolation is the default, not something each endpoint has to remember. No view can accidentally return another tenant's rows." },
      { n: "02", title: "Hierarchical, branch-aware roles", body: "Owner → Branch Manager → Staff, resolved against the requesting user's branch subtree. A manager sees their branches and everything beneath them, nothing sideways." },
      { n: "03", title: "Action-level permissions", body: "Not just “can edit students” but “can edit students in branches you manage” — enforced in DRF permission classes plus object-level checks on every mutation." },
      { n: "04", title: "Audit everything", body: "Each mutating action writes an immutable audit row: who, what, when, and which tenant. Trust is the product; the log is how you prove it." },
    ],
    lifecycleLabel: "03 — Request Lifecycle",
    pipeline: [
      { tag: "in", title: "Request", note: "Authenticated API call" },
      { tag: "mw", title: "Tenant middleware", note: "Resolves tenant + branch scope once" },
      { tag: "orm", title: "Scoped queryset", note: "Base manager filters by tenant" },
      { tag: "authz", title: "DRF permission", note: "Role + object-level check" },
      { tag: "log", title: "Audit log", note: "Immutable write on mutation" },
    ],
    pipelineCaption: "tenant resolved once, at the edge → every queryset inherits the scope → no endpoint can opt out of isolation.",
    outcomeLabel: "04 — Outcome",
    stats: [
      { value: "5", label: "Centers · 20+ branches onboarded" },
      { value: "<80ms", label: "Permission resolution at p95" },
      { value: "0", label: "Cross-tenant data incidents" },
      { value: "120+", label: "Endpoints under one permission layer" },
    ],
    stackLabel: "05 — Stack",
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "Docker", "GitHub Actions", "AWS (ECS / RDS)", "Nginx", "Pytest"],
    nextProjectLabel: "Next project →",
    nextProjectTitle: "Clinic Management System",
    allWork: "← All work",
  },
  langToggleLabel: "AR",
};

const ar: Dictionary = {
  dir: "rtl",
  nav: { projects: "المشاريع", about: "نبذة", skills: "المهارات", contact: "تواصل" },
  githubLabel: "GitHub ↗",
  linkedinLabel: "LinkedIn ↗",
  hero: {
    eyebrow: "عبدالله هشام",
    roleList: ["باك إند", "اختبار الجودة", "فُل ستاك", "ديف أوبس", "فرونت إند"],
    engineer: "مهندس",
    tagline:
      "مهندس باك إند وضمان جودة يتعامل مع الموثوقية كميزة أساسية — يصمم واجهات برمجية، ويحصّن الأنظمة بالاختبارات، وينشر البنية التحتية وراء كل ذلك.",
    scroll: "مرر للأسفل",
  },
  selectedWork: {
    heading: "أعمال مختارة",
    viewAll: "عرض كل المشاريع ←",
    viewCaseStudy: "عرض دراسة الحالة ←",
  },
  projects: [
    {
      num: "01",
      name: "نظام SaaS متعدد المستأجرين لإدارة الصلاحيات",
      category: "منصة SaaS",
      year: "2025",
      href: "/projects/rbac-saas",
      problem:
        "منصة واحدة لعدة مراكز تعليمية — لكل مركز بياناته المعزولة، وتسلسل هرمي للفروع، وصلاحيات مرتبطة بالدور وصولًا إلى مستوى الإجراء نفسه.",
      stack: ["Django", "DRF", "PostgreSQL", "Redis", "Docker"],
    },
    {
      num: "02",
      name: "نظام إدارة العيادات",
      category: "الرعاية الصحية",
      year: "2024",
      href: "/projects/rbac-saas",
      problem:
        "مواعيد وسجلات مرضى وفواتير لعيادة متعددة الأطباء — مع سجل تدقيق كامل ومنع تام لتضارب الحجوزات.",
      stack: ["Django", "DRF", "PostgreSQL", "Celery"],
    },
    {
      num: "03",
      name: "حزمة أتمتة اختبار الواجهات البرمجية",
      category: "ضمان الجودة / أدوات",
      year: "2024",
      href: "/projects/rbac-saas",
      problem:
        "تغطية اختبارات العقود والانحدار لأكثر من 120 نقطة نهاية، مربوطة بخط CI بحيث لا تصل أي استجابة معطوبة إلى بيئة الإنتاج التجريبية.",
      stack: ["Python", "Pytest", "Postman", "GitHub Actions"],
    },
    {
      num: "04",
      name: "واجهة برمجية لإدارة اللوجستيات",
      category: "الخلفية / البنية التحتية",
      year: "2023",
      href: "/projects/rbac-saas",
      problem:
        "توجيه طلبات فوري وتوزيع سائقين تحت الضغط، مع كتابات آمنة من التكرار وإعادة محاولة ذكية عند الفشل.",
      stack: ["Flask", "PostgreSQL", "Docker", "AWS"],
    },
  ],
  about: {
    label: "٠٢ — نبذة",
    bio: "أنا مهندس برمجيات بدأت مسيرتي في ضمان الجودة — وهو ما علّمني ألا أثق بالمسارات المثالية، وأن أصمم أنظمة تصمد أمام واقع العالم الفوضوي. اليوم أُصمم أنظمة الخلفية بلغة Django و DRF، وأؤتمت الاختبارات عبر مئات نقاط النهاية، وأُحزّم وأنشر باستخدام Docker و CI، وأُجسّد كل ذلك بواجهة أمامية نظيفة بـ Next.js. عمق في الخلفية، وذوق في الواجهة.",
  },
  skills: {
    heading: "المهارات",
    lead: {
      pre: "سعيًا وراء ",
      em: "أنظمة موثوقة",
      mid1: "، انتقلت من ",
      strong1: "اختبار",
      mid2: " أكواد الآخرين إلى ",
      strong2: "تصميم",
      mid3: " أنظمة خلفية بـ Django و DRF، و",
      strong3: "تحزيم",
      mid4: " الخدمات باستخدام Docker و CI، ونشرها على ",
      strong4: "AWS",
      end: " — ثم ربط كل ذلك بواجهة أمامية نظيفة بـ Next.js.",
    },
    helpHint: "يمكنني المساعدة في ↙",
    dragHint: "اسحب وارمِ ↘",
    tryHint: "جرّبني",
    skillDefs: [
      "Python", "Django", "DRF", "Flask", "PostgreSQL", "MySQL", "Redis", "Docker",
      "CI/CD", "GitHub Actions", "AWS", "Linux", "Nginx", "Next.js", "JavaScript",
      "Pytest", "Postman", "Celery", "Java", "PHP", "Git",
    ],
  },
  contact: {
    label: "٠٤ — تواصل",
    headingLine1: "لنبنِ",
    headingLine2: "شيئًا",
    headingAccent: "متينًا",
    copyDefault: "[ اضغط للنسخ ]",
    copyDone: "[ تم النسخ ✓ ]",
    footerLeft: "© 2026 عبدالله هشام",
    footerRight: "باك إند · ضمان جودة · DevOps · مبني ليدوم",
  },
  projectsPage: {
    backHome: "→ العودة للرئيسية",
    title: "كل المشاريع",
    countSuffix: "/ مشكلة تم حلها",
    subtitle:
      "أعمال أنظمة تركز على الخلفية أولًا — واجهات برمجية ونماذج بيانات وبنية تحتية مبنية لتصمد في الإنتاج، لا لمجرد عرض تجريبي.",
    ctaHeading: "لديك نظام يحتاج إلى بناء؟",
    ctaLink: "تواصل معنا ←",
  },
  caseStudy: {
    navCaseLabel: "دراسة حالة / ٠١",
    navSource: "المصدر ↗",
    kicker: "منصة SaaS متعددة المستأجرين — 2025",
    title: ["نظام SaaS متعدد المستأجرين لإدارة ", ""],
    titleAccent: "الصلاحيات",
    lede: "منصة واحدة تخدم عدة مراكز تعليمية — لكل منها بياناته المعزولة بالكامل، وتسلسل هرمي للفروع، وصلاحيات محددة وصولًا إلى مستوى الإجراء الفردي.",
    meta: { role: "الدور", timeline: "المدة الزمنية", domain: "المجال", status: "الحالة" },
    metaValues: {
      role: "قائد فريق الخلفية · مهندس منفرد",
      timeline: "2025 · 4 أشهر",
      domain: "التعليم / B2B",
      status: "قيد التشغيل الفعلي",
    },
    visualCaption: "// لقطة شاشة للمنتج — لوحة تحكم المستأجر",
    problemLabel: "٠١ — المشكلة",
    problemHeadline: "المراكز التعليمية متعددة الفروع احتاجت نظامًا واحدًا — لكن بياناتها لا يمكن أن تختلط أبدًا.",
    problemBody: "لا يجب أن يرى معلم في أحد الفروع طلاب فرع آخر أبدًا. المالك يحتاج رؤية كل شيء؛ موظف الاستقبال يحتاج فقط ما يكفيه. مكتبات إدارة الصلاحيات الجاهزة افترضت مستأجرًا واحدًا وقائمة أدوار مسطحة — ولم تصمد أمام التسلسل الهرمي للفروع، والموظفين المشتركين، ومتطلب أن أي سجل واحد مسرّب قد يهدم الثقة مع كل عميل.",
    approachLabel: "٠٢ — المنهجية",
    steps: [
      { n: "٠١", title: "عزل المستأجرين على مستوى الاستعلام", body: "كل نموذج بيانات مقيّد بالمستأجر عبر مدير أساسي — فالعزل هو الافتراضي، لا شيء يحتاج كل نقطة نهاية أن تتذكره. لا يمكن لأي واجهة أن تُرجع صفوف مستأجر آخر بالخطأ." },
      { n: "٠٢", title: "أدوار هرمية مرتبطة بالفروع", body: "مالك ← مدير فرع ← موظف، يُحلّ وفق شجرة الفروع الخاصة بالمستخدم الطالب. المدير يرى فروعه وكل ما تحتها، ولا شيء جانبيًا." },
      { n: "٠٣", title: "صلاحيات على مستوى الإجراء", body: "ليس فقط “يمكنه تعديل الطلاب” بل “يمكنه تعديل طلاب الفروع التي يديرها” — مطبّقة في فئات صلاحيات DRF بالإضافة إلى فحوصات على مستوى الكائن في كل عملية تعديل." },
      { n: "٠٤", title: "تدقيق كل شيء", body: "كل إجراء تعديلي يكتب سجل تدقيق غير قابل للتغيير: من، وماذا، ومتى، ولأي مستأجر. الثقة هي المنتج؛ والسجل هو دليلها." },
    ],
    lifecycleLabel: "٠٣ — دورة حياة الطلب",
    pipeline: [
      { tag: "in", title: "الطلب", note: "استدعاء API موثّق" },
      { tag: "mw", title: "طبقة وسيطة للمستأجر", note: "تحدد نطاق المستأجر والفرع مرة واحدة" },
      { tag: "orm", title: "استعلام مقيّد", note: "المدير الأساسي يفلتر حسب المستأجر" },
      { tag: "authz", title: "صلاحية DRF", note: "فحص الدور + فحص على مستوى الكائن" },
      { tag: "log", title: "سجل تدقيق", note: "كتابة غير قابلة للتغيير عند كل تعديل" },
    ],
    pipelineCaption: "يُحلّ المستأجر مرة واحدة عند الحافة ← كل استعلام يرث هذا النطاق ← لا يمكن لأي نقطة نهاية أن تتجاوز العزل.",
    outcomeLabel: "٠٤ — النتيجة",
    stats: [
      { value: "5", label: "مراكز · أكثر من 20 فرعًا مُفعّلة" },
      { value: "<80ms", label: "زمن تحليل الصلاحيات عند p95" },
      { value: "0", label: "حوادث تسرّب بيانات بين المستأجرين" },
      { value: "+120", label: "نقطة نهاية تحت طبقة صلاحيات واحدة" },
    ],
    stackLabel: "٠٥ — التقنيات",
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "Docker", "GitHub Actions", "AWS (ECS / RDS)", "Nginx", "Pytest"],
    nextProjectLabel: "المشروع التالي ←",
    nextProjectTitle: "نظام إدارة العيادات",
    allWork: "→ كل الأعمال",
  },
  langToggleLabel: "EN",
};

export const dictionaries: Record<Lang, Dictionary> = { en, ar };
