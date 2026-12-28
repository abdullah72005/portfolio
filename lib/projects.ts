import type { Lang } from "./i18n";

/*
  Every number here was counted from git or GitHub in December 2026.
  Keep them dated, and keep the "team" facts: they say what was mine and what was not.
*/

export type Study = {
  title: string;
  lede: string;
  facts: [label: string, value: string][];
  link?: { label: string; href: string };
  /** Files are public/<slug>/<file>-<lang>.webp and <file>-<lang>-phone.webp. The first one is shown large. */
  shots?: { items: { file: string; alt: string }[]; caption: string };
  figure?: { alt: string; caption: string };
  problem: { heading: string; body: string };
  /** Instead of "What I did", when the section describes the system and not just my part. */
  workHeading?: string;
  work: { title: string; body: string }[];
  flow?: { steps: { title: string; note: string }[]; caption: string };
};

export type Project = {
  slug: string;
  year: string;
  stack: string[];
  /** Shown on the home page. Every project is on /projects. */
  featured?: boolean;
  copy: Record<Lang, { name: string; category: string; summary: string; study: Study }>;
};

export const projects: Project[] = [
  {
    slug: "sanatry",
    year: "2025",
    featured: true,
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "Docker", "pytest", "Newman", "Playwright", "Vitest", "GitHub Actions"],
    copy: {
      en: {
        name: "Sanatry",
        category: "Education SaaS",
        summary:
          "Attendance, scheduling and payments for education centers in Egypt. I work on the backend, and I've filed most of the issues in its tracker.",
        study: {
          title: "Sanatry",
          lede: "Attendance, scheduling and payments for education centers in Egypt. I work on the backend, and I've filed most of the issues in its tracker.",
          facts: [
            ["Role", "Backend and QA"],
            ["Team", "Five developers"],
            ["Since", "June 2025"],
            ["My share", "460 of 2,090 commits, December 2026"],
          ],
          link: { label: "Open Sanatry", href: "https://app.sanatry.com" },
          shots: {
            items: [
              { file: "att", alt: "Attendance page of a class in Sanatry: eight students, five paid 300 EGP and three will pay later." },
              { file: "fin", alt: "Sanatry finance dashboard with profit, income, refunds, expenses and the teachers' share." },
              { file: "audit", alt: "Sanatry activity log: who recorded which payment, and when." },
            ],
            caption:
              "Sanatry running with made-up students and money. When a student pays at the door, it has to come out right in the finance page and in the log of who did what. My work is mostly behind these screens.",
          },
          figure: {
            alt: "Chart of the 1,035 issues I filed on Sanatry between August 2025 and December 2026, stacked by week.",
            caption:
              "One square for each of the 1,035 issues I filed between August 2025 and December 2026. The snail is on the oldest one that was still open when I drew this.",
          },
          problem: {
            heading: "Every center shares one database",
            body: "A receptionist at one center must never see a student from another. Every payment is split between the teacher and the center, and the two halves have to add up. Two people can mark the same student present at the same moment, and that student still has to be charged once.",
          },
          work: [
            {
              title: "An audit log nobody can edit",
              body: "I built the first version. It records each change with who made it and how it ended, and the model itself refuses updates and deletes.",
            },
            {
              title: "Absence messages on WhatsApp",
              body: "When a student misses a class, their parent gets a WhatsApp message. Failed messages are retried, nobody gets the same one twice, and a parent who replies STOP gets no more.",
            },
            {
              title: "Monthly invoices and teacher bills",
              body: "I added monthly invoicing and rebuilt the finance, invoice and teacher bill screens around it.",
            },
            {
              title: "A full pass over the database",
              body: "I went through the schema and the queries, then added check constraints on money, new indexes and a time limit on every query. I also moved the CI tests from SQLite to a real Postgres, which turned up three bugs SQLite had been hiding.",
            },
            {
              title: "Login tokens with their own key",
              body: "Tokens are signed with a key separate from Django's, so either one can be changed without touching the other. The server refuses to start in production without it.",
            },
            {
              title: "Tests that use the API like a client would",
              body: "I helped build a Newman suite that runs the whole API in Docker against a throwaway Postgres. In July 2026 that was 426 requests and 916 checks.",
            },
            {
              title: "Browser tests with Playwright",
              body: "They go through login, permissions, attendance, finance and student records in a real browser, on desktop and mobile. Under them are more than 1,300 frontend tests in Vitest, most of them mine.",
            },
            {
              title: "CI that says what broke",
              body: "The backend tests run as parallel jobs, and the API, frontend and browser runs leave JUnit results, so a failed check points at the test that failed.",
            },
          ],
        },
      },
      ar: {
        name: "Sanatry",
        category: "Education SaaS",
        summary:
          "سيستم حضور وجداول ومدفوعات للسناتر في مصر. شغال على الـbackend، ومعظم الـissues اللي على المشروع أنا اللي فاتحها.",
        study: {
          title: "Sanatry",
          lede: "سيستم حضور وجداول ومدفوعات للسناتر في مصر. شغال على الـbackend، ومعظم الـissues اللي على المشروع أنا اللي فاتحها.",
          facts: [
            ["دوري", "Backend و QA"],
            ["التيم", "5 developers"],
            ["من إمتى", "يونيو 2025"],
            ["شغلي منه", "460 commit من 2,090، لحد ديسمبر 2026"],
          ],
          link: { label: "افتح Sanatry", href: "https://app.sanatry.com" },
          shots: {
            items: [
              { file: "att", alt: "صفحة حضور حصة على Sanatry: 8 طلبة، 5 دفعوا 300 جنيه و3 هيدفعوا بعدين." },
              { file: "fin", alt: "الـfinance dashboard في Sanatry: الأرباح والإيرادات والـrefunds والمصاريف ونصيب المدرسين." },
              { file: "audit", alt: "الـactivity log في Sanatry: مين سجّل كل دفعة وإمتى." },
            ],
            caption:
              "ده Sanatry بطلبة وفلوس مش حقيقيين. لما طالب يدفع على الباب، المبلغ لازم يبان صح في صفحة الـfinance وفي الـlog اللي بيقول مين عمل إيه. شغلي أغلبه ورا الشاشات دي.",
          },
          figure: {
            alt: "رسم للـ1,035 issue اللي فتحتها على Sanatry من أغسطس 2025 لديسمبر 2026، متقسمة بالأسابيع.",
            caption:
              "كل مربع issue من الـ1,035 اللي فتحتهم من أغسطس 2025 لديسمبر 2026. الحلزون واقف على أقدم واحدة كانت لسه مفتوحة وأنا بعمل الرسمة.",
          },
          problem: {
            heading: "كل السناتر على database واحدة",
            body: "موظف الاستقبال في سنتر ماينفعش يشوف طالب من سنتر تاني. وكل دفعة بتتقسم بين المدرس والسنتر، ولازم الحسبة تقفل بالمليم. وممكن اتنين يسجلوا حضور نفس الطالب في نفس اللحظة، وبرضه لازم يتحاسب مرة واحدة بس.",
          },
          work: [
            {
              title: "Audit log محدش يقدر يعدّل فيه",
              body: "عملت أول نسخة منه. بيسجّل كل تغيير، ومين عمله، وخلص على إيه، والـmodel نفسه بيرفض أي update أو delete.",
            },
            {
              title: "رسايل الغياب على WhatsApp",
              body: "لما طالب يغيب، ولي أمره بتوصله رسالة على WhatsApp. الرسالة اللي ماتبعتتش بتتبعت تاني، ومحدش بتجيله نفس الرسالة مرتين، واللي يرد بـSTOP مش بيوصله حاجة بعدها.",
            },
            {
              title: "فواتير شهرية وحساب المدرسين",
              body: "ضفت الفواتير الشهرية، وعملت شاشات الـfinance والفواتير وحساب المدرسين من جديد عليها.",
            },
            {
              title: "مراجعة للـdatabase من أولها لآخرها",
              body: "عدّيت على الـschema والـqueries، وبعدها ضفت check constraints على الفلوس و indexes جديدة و timeout لكل query. ونقلت الـtests في الـCI من SQLite لـPostgres حقيقي، فظهرت 3 bugs كان SQLite مداريها.",
            },
            {
              title: "الـlogin tokens ليها key لوحدها",
              body: "الـtokens بتتعمل لها sign بـkey غير بتاعة Django، فتقدر تغيّر أي واحدة فيهم من غير ما تلمس التانية. ومن غيرها الـserver مش بيقوم في الـproduction أصلًا.",
            },
            {
              title: "Tests بتستخدم الـAPI زي أي client",
              body: "شاركت في بناء Newman suite بتشغّل الـAPI كله جوه Docker على Postgres مؤقت. في يوليو 2026 كانت 426 request و 916 check.",
            },
            {
              title: "Browser tests بـPlaywright",
              body: "بتعدّي على الـlogin والـpermissions والحضور والـfinance وبيانات الطلبة في browser حقيقي، على الكمبيوتر والموبايل. وتحتها أكتر من 1,300 frontend test بـVitest، معظمهم بتوعي.",
            },
            {
              title: "CI بيقول إيه اللي وقع",
              body: "الـbackend tests بتشتغل في jobs على التوازي، والـAPI والـfrontend والـbrowser runs بيطلّعوا JUnit results، فلو حاجة وقعت بتعرف أنهي test على طول.",
            },
          ],
        },
      },
    },
  },
  {
    slug: "sift",
    year: "2026",
    featured: true,
    stack: ["Python", "pytest", "Playwright", "Jest", "Docker", "GitHub Actions", "JUnit XML"],
    copy: {
      en: {
        name: "SIFT",
        category: "Graduation project",
        summary:
          "Reads a failed CI run and works out which failures share one cause, so you chase the causes instead of every red test.",
        study: {
          title: "SIFT",
          lede: "Reads a failed CI run and works out which failures share one cause. Then it ranks the commits that could be behind them, and tests its own guess.",
          facts: [
            ["Type", "Graduation project, with a team"],
            ["Where", "Helwan University, class of 2027"],
            ["My part", "Reading and checking the results"],
            ["Code", "Private"],
          ],
          problem: {
            heading: "One bug, many red tests",
            body: "One broken function can fail a unit test, turn an API call into a 500 and leave a browser test waiting until it times out. That looks like three bugs. The opposite happens too: two different bugs give the same error message, and fixing the first one hides the second.",
          },
          workHeading: "How it decides",
          work: [
            {
              title: "It reads what CI already saved",
              body: "SIFT works from the result files of pytest, Jest, node:test and Playwright, so nobody has to change their tests. If part of the run never uploaded, the report says so. A missing test is not a passing test.",
            },
            {
              title: "A high score isn't enough",
              body: "A small model scores how likely each pair of failures is to share a cause. To join a group, a failure has to match everything already in it, and there has to be a specific clue, like the same failing function. The same error code on its own doesn't count.",
            },
            {
              title: "It tests its own guess",
              body: "It takes the suspect commit out in a throwaway Docker copy and runs the failing tests again. If one passes and another still fails the same way, they never had the same cause, and SIFT splits them up.",
            },
            {
              title: "It says when it doesn't know",
              body: "Failures it can't place stay on the list as unresolved. Flaky tests get their own section. Nothing is called a proven root cause.",
            },
          ],
          flow: {
            steps: [
              { title: "Collect", note: "Result files from CI" },
              { title: "Check", note: "What ran, what's missing" },
              { title: "Group", note: "Failures with one cause" },
              { title: "Rank", note: "Commits to suspect" },
              { title: "Probe", note: "Remove one, run again" },
              { title: "Report", note: "HTML and a PR comment" },
            ],
            caption: "The analysis runs on a normal CPU, with no network and no paid API.",
          },
        },
      },
      ar: {
        name: "SIFT",
        category: "مشروع تخرج",
        summary: "بيقرا CI run فشل، ويعرف أنهي failures سببها واحد، فتدوّر على السبب بدل ما تجري ورا كل test أحمر.",
        study: {
          title: "SIFT",
          lede: "بيقرا CI run فشل، ويعرف أنهي failures سببها واحد. وبعدين بيرتّب الـcommits اللي ممكن تكون السبب، ويجرّب تخمينه بنفسه.",
          facts: [
            ["النوع", "مشروع تخرج مع تيم"],
            ["فين", "جامعة حلوان، دفعة 2027"],
            ["دوري", "قراية النتايج والتأكد منها"],
            ["الكود", "Private"],
          ],
          problem: {
            heading: "Bug واحدة، و tests كتير حمرا",
            body: "Function واحدة بايظة ممكن توقّع unit test، وتخلّي API call يرجّع 500، وتسيب browser test مستني لحد ما يعمل timeout. شكلهم 3 bugs وهما واحدة. والعكس بيحصل برضه: اتنين bugs مختلفين بنفس الـerror message، وتصليح الأولى بيداري التانية.",
          },
          workHeading: "بيقرر إزاي",
          work: [
            {
              title: "بيقرا اللي الـCI حفظه أصلًا",
              body: "SIFT بيشتغل على الـresult files بتاعة pytest و Jest و node:test و Playwright، فمحدش محتاج يغيّر الـtests بتاعته. ولو جزء من الـrun ماترفعش، الـreport بيقول كده. الـtest الناقص مش test ناجح.",
            },
            {
              title: "الـscore العالي مش كفاية",
              body: "فيه model صغير بيدّي score لكل اتنين failures، على قد احتمال إن سببهم واحد. وعشان failure يدخل group لازم يطابق كل اللي فيها، ويبقى فيه دليل محدد، زي نفس الـfunction اللي وقعت. نفس الـerror code لوحده مش دليل.",
            },
            {
              title: "بيجرّب تخمينه بنفسه",
              body: "بيشيل الـcommit المشكوك فيه في نسخة Docker مؤقتة، ويشغّل تاني الـtests اللي فشلت. لو واحد نجح والتاني لسه بيفشل بنفس الشكل، يبقى سببهم ماكانش واحد، و SIFT بيفصلهم عن بعض.",
            },
            {
              title: "لما مايعرفش بيقول",
              body: "الـfailures اللي مش عارف يحطها فين بتفضل في الليستة unresolved. والـflaky tests ليها قسم لوحدها. ومفيش حاجة بيتقال عليها root cause مؤكد.",
            },
          ],
          flow: {
            steps: [
              { title: "بيجمّع", note: "الـresult files من الـCI" },
              { title: "بيراجع", note: "إيه اشتغل وإيه ناقص" },
              { title: "بيعمل groups", note: "failures سببها واحد" },
              { title: "بيرتّب", note: "الـcommits المشكوك فيها" },
              { title: "بيجرّب", note: "يشيل واحد ويشغّل تاني" },
              { title: "بيطلّع report", note: "HTML و PR comment" },
            ],
            caption: "الـanalysis بيشتغل على CPU عادي، من غير network ولا API بفلوس.",
          },
        },
      },
    },
  },
  {
    slug: "lawsaas",
    year: "2026",
    featured: true,
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Celery", "Postman", "Newman", "Docker", "GitHub Actions"],
    copy: {
      en: {
        name: "LawSaaS",
        category: "Legal SaaS",
        summary:
          "Case management for law firms, in Arabic and English. I designed the backend service layer, worked on billing and exports, and did the QA.",
        study: {
          title: "LawSaaS",
          lede: "Case management for law firms: cases, court dates, documents and fees, in Arabic and English. I designed the backend service layer, worked on billing and exports, and did the QA.",
          facts: [
            ["Role", "Backend and QA"],
            ["Team", "Small team"],
            ["When", "June to September 2026"],
            ["Code", "Private"],
          ],
          problem: {
            heading: "Who is allowed to see what",
            body: "Head lawyers, junior lawyers and clients all work on the same cases. A junior's note stays private until the head lawyer approves it, and a client sees only what has been opened to them. One wrong permission shows a client something their lawyer never meant to send.",
          },
          work: [
            {
              title: "The service layer",
              body: "I architected the Django and DRF service layer: 65 API routes, deployed to more than five law firms.",
            },
            {
              title: "Billing that charges once",
              body: "Billing and expense approvals run in atomic transactions with row locks, and a guard stops the same work from being billed twice.",
            },
            {
              title: "Exports that clean up after themselves",
              body: "CSV exports run in Celery. Each one checks what the user is allowed to see, stops if it takes too long, and its file is deleted on a schedule.",
            },
            {
              title: "One API test suite in place of several",
              body: "The old suites overlapped and failed at random, so I replaced them with one: 272 requests and 660 checks across all 11 backend apps, on a real Postgres. Two of those apps had no API tests before. The team has added to it since.",
            },
            {
              title: "An audit of notes and documents",
              body: "I went through that module before launch and wrote 23 regression tests for it: who can open a file, what happens to documents when a note is deleted, and what happens when two people approve the same one at once.",
            },
            {
              title: "Fixes along the way",
              body: "Mostly small ones. A missing file that crashed the download page, a notifications button that could fire twice, and settings that kept the production container from working.",
            },
          ],
        },
      },
      ar: {
        name: "LawSaaS",
        category: "Legal SaaS",
        summary: "إدارة قضايا لمكاتب المحاماة، عربي وإنجليزي. صممت الـservice layer بتاعة الـbackend، واشتغلت على الـbilling والـexports، وعملت الـQA.",
        study: {
          title: "LawSaaS",
          lede: "إدارة قضايا لمكاتب المحاماة: القضايا والجلسات والمستندات والأتعاب، عربي وإنجليزي. صممت الـservice layer بتاعة الـbackend، واشتغلت على الـbilling والـexports، وعملت الـQA.",
          facts: [
            ["دوري", "Backend و QA"],
            ["التيم", "تيم صغير"],
            ["إمتى", "من يونيو لسبتمبر 2026"],
            ["الكود", "Private"],
          ],
          problem: {
            heading: "مين مسموح له يشوف إيه",
            body: "المحامي الكبير والمحامين الصغيرين والموكلين كلهم على نفس القضايا. ملاحظة المحامي الصغير بتفضل private لحد ما الكبير يوافق عليها، والموكل مابيشوفش غير اللي اتفتح له. Permission واحدة غلط توري الموكل حاجة محاميه ماكانش ناوي يبعتها.",
          },
          work: [
            {
              title: "الـservice layer",
              body: "عملت الـarchitecture بتاعة الـservice layer بـDjango و DRF. فيها 65 API route، وشغالة في أكتر من 5 مكاتب محاماة.",
            },
            {
              title: "Billing مابيحاسبش مرتين",
              body: "الـbilling والموافقة على المصاريف شغالين بـatomic transactions و row locks، وفيه guard بيمنع إن نفس الشغل يتحاسب عليه مرتين.",
            },
            {
              title: "Exports بتنضّف وراها",
              body: "الـCSV exports شغالة بـCelery. كل export بيتأكد الأول اليوزر مسموح له يشوف إيه، وبيقف لو طوّل، والملف بيتمسح لوحده بعد كده.",
            },
            {
              title: "API test suite واحدة بدل كذا واحدة",
              body: "الـsuites القديمة كانت مكررة وبتفشل عشوائي، فاستبدلتها كلها بواحدة: 272 request و 660 check على الـ11 app بتوع الـbackend، وعلى Postgres حقيقي. اتنين منهم ماكانش ليهم API tests خالص. والتيم زوّد عليها من ساعتها.",
            },
            {
              title: "مراجعة للملاحظات والمستندات",
              body: "راجعت الجزء ده قبل الـlaunch وكتبت له 23 regression test: مين يقدر يفتح الملف، والمستندات بيحصل لها إيه لما الملاحظة تتمسح، وإيه اللي بيحصل لو اتنين وافقوا على نفس المستند في نفس اللحظة.",
            },
            {
              title: "تصليحات على الماشي",
              body: "أغلبها صغيرة: ملف ناقص كان بيوقّع صفحة الـdownload، وزرار notifications ممكن يتنفذ مرتين، و settings كانت مانعة الـproduction container يشتغل.",
            },
          ],
        },
      },
    },
  },
  {
    slug: "open-arabic-clipper",
    year: "2026",
    stack: ["Python", "FastAPI", "Celery", "PostgreSQL", "Redis", "faster-whisper", "FFmpeg", "Next.js", "Docker"],
    copy: {
      en: {
        name: "Open Arabic Clipper",
        category: "Video pipeline",
        summary:
          "Takes a long Arabic video, transcribes it, finds the moments that stand on their own and renders them as short vertical clips.",
        study: {
          title: "Open Arabic Clipper",
          lede: "Takes a long Arabic video, transcribes it, finds the moments that stand on their own and renders them as short vertical clips. I stopped working on it.",
          facts: [
            ["Role", "Solo project"],
            ["Since", "September 2026"],
            ["Tests", "2,200+"],
            ["Status", "No longer worked on"],
          ],
          link: { label: "Code on GitHub", href: "https://github.com/abdullah72005/open_arabic_clipper" },
          problem: {
            heading: "Long jobs die halfway",
            body: "Transcribing hours of video is slow. On the way, a worker can crash, the queue can deliver the same task twice, and two large models can fill the memory. Starting over each time would make it useless, so most of the work went into surviving that.",
          },
          work: [
            {
              title: "One worker per job",
              body: "A worker claims a job with a single database update that also raises a version number. Every later write checks that number, so a worker that froze and woke up can't overwrite the one that replaced it.",
            },
            {
              title: "Finished work stays finished",
              body: "Each stage takes a fingerprint of its inputs. If it matches the last successful run, the stage is skipped, so a restart doesn't transcribe the same video again.",
            },
            {
              title: "One heavy model at a time",
              body: "Whisper and the local language model take turns through a lock in Redis. If a worker loses the lock, no heavy job can start until it's certain the old model has left memory.",
            },
            {
              title: "Arabic is not one dialect",
              body: "A plain rule-based detector picks the dialect first. Egyptian corrections only run on Egyptian speech, and names, links and numbers are left exactly as they were.",
            },
          ],
          flow: {
            steps: [
              { title: "Ingest", note: "Upload or link" },
              { title: "Transcribe", note: "faster-whisper" },
              { title: "Correct", note: "By dialect" },
              { title: "Find moments", note: "Scored and ranked" },
              { title: "Plan the clip", note: "Checked before use" },
              { title: "Render", note: "FFmpeg, with captions" },
            ],
            caption: "The first four stages run on their own. I start the last two for each clip I want.",
          },
        },
      },
      ar: {
        name: "Open Arabic Clipper",
        category: "Video pipeline",
        summary: "بياخد فيديو عربي طويل، يعمل له transcription، ويلاقي اللحظات اللي تتفهم لوحدها، ويطلّعها clips قصيرة بالطول.",
        study: {
          title: "Open Arabic Clipper",
          lede: "بياخد فيديو عربي طويل، يعمل له transcription، ويلاقي اللحظات اللي تتفهم لوحدها، ويطلّعها clips قصيرة بالطول. وقّفت شغل عليه.",
          facts: [
            ["دوري", "لوحدي"],
            ["من إمتى", "سبتمبر 2026"],
            ["Tests", "أكتر من 2,200"],
            ["الحالة", "واقف"],
          ],
          link: { label: "الكود على GitHub", href: "https://github.com/abdullah72005/open_arabic_clipper" },
          problem: {
            heading: "الـjobs الطويلة بتموت في النص",
            body: "الـtranscription لساعات من الفيديو بطيء. وفي السكة ممكن worker يقع، أو الـqueue تبعت نفس الـtask مرتين، أو اتنين models كبار يملوا الـmemory. لو هيبدأ من الأول كل مرة يبقى مالوش لازمة، فمعظم الشغل راح في إنه يستحمل ده.",
          },
          work: [
            {
              title: "Worker واحد لكل job",
              body: "الـworker بيحجز الـjob بـdatabase update واحد بيزوّد معاه version number. وأي write بعد كده بيتأكد من الرقم ده، فلو worker هنّج ورجع تاني، مايقدرش يكتب فوق اللي أخد مكانه.",
            },
            {
              title: "اللي خلص خلص",
              body: "كل stage بتاخد fingerprint للـinputs بتاعتها. لو زي آخر run ناجح، بنعدّي الـstage، فالـrestart مش بيعمل transcription لنفس الفيديو تاني.",
            },
            {
              title: "Model تقيل واحد في المرة",
              body: "Whisper والـlocal language model بياخدوا الدور بـlock في Redis. لو worker ضاع منه الـlock، مفيش job تقيلة بتبدأ غير لما نتأكد إن الـmodel القديم خرج من الـmemory.",
            },
            {
              title: "العربي مش لهجة واحدة",
              body: "فيه detector بسيط rule-based بيحدد اللهجة الأول. التصحيحات المصري بتشتغل على الكلام المصري بس، والأسامي واللينكات والأرقام بتفضل زي ما هي.",
            },
          ],
          flow: {
            steps: [
              { title: "بياخد الفيديو", note: "Upload أو لينك" },
              { title: "Transcription", note: "faster-whisper" },
              { title: "بيصحّح", note: "حسب اللهجة" },
              { title: "بيلاقي اللحظات", note: "بـscore وترتيب" },
              { title: "بيخطط الـclip", note: "بيتراجع قبل ما يتستخدم" },
              { title: "Render", note: "FFmpeg بالـcaptions" },
            ],
            caption: "أول 4 مراحل بيشتغلوا لوحدهم. آخر اتنين بشغّلهم بنفسي لكل clip عايزه.",
          },
        },
      },
    },
  },
];
