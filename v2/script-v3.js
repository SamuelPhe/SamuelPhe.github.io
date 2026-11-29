// Menu mobile, scroll-spy navbar, daftar proyek, dan bahasa halaman.
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function updateMenuLabel() {
  if (!menuToggle) return;
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const isEnglish = document.documentElement.lang === "en";

  menuToggle.setAttribute(
    "aria-label",
    isEnglish
      ? (isOpen ? "Close navigation" : "Open navigation")
      : (isOpen ? "Tutup navigasi" : "Buka navigasi")
  );
}

function closeMenu() {
  siteHeader?.classList.remove("nav-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  updateMenuLabel();
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  siteHeader?.classList.toggle("nav-open", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  updateMenuLabel();
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Tautan navbar berubah aktif saat section terkait melewati area fokus layar.
const sectionLinks = Array.from(siteNav?.querySelectorAll('a[href^="#"]') ?? []);
const observedSections = sectionLinks
  .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
  .filter(Boolean);

function setActiveSection(section) {
  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${section?.id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

if (typeof IntersectionObserver === "function" && observedSections.length) {
  const visibleSections = new Set();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });

    const current = Array.from(visibleSections).sort(
      (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top
    )[0];

    if (current) setActiveSection(current);
  }, { rootMargin: "-22% 0px -68% 0px", threshold: 0 });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

// Proyek tambahan disembunyikan hanya setelah JavaScript siap.
const projectMoreButton = document.querySelector("[data-project-more]");
const extraProjects = document.querySelectorAll("[data-project-extra]");

if (projectMoreButton && extraProjects.length) {
  let expanded = false;
  const label = projectMoreButton.querySelector("[data-more-label]");
  const arrow = projectMoreButton.querySelector(".project-more-arrow");

  function updateProjectVisibility() {
    extraProjects.forEach((project) => {
      project.hidden = !expanded;
    });

    projectMoreButton.setAttribute("aria-expanded", String(expanded));
    projectMoreButton.setAttribute(
      "aria-label",
      document.documentElement.lang === "en"
        ? (expanded ? "Hide additional projects" : "Show more projects")
        : (expanded ? "Sembunyikan proyek tambahan" : "Tampilkan proyek lainnya")
    );

    if (label) {
      label.textContent = document.documentElement.lang === "en"
        ? (expanded ? "Less" : "More")
        : (expanded ? "Lihat lebih sedikit" : "Lihat lainnya");
    }

    if (arrow) arrow.textContent = expanded ? "↑" : "↓";
  }

  projectMoreButton.hidden = false;
  updateProjectVisibility();

  projectMoreButton.addEventListener("click", () => {
    expanded = !expanded;
    updateProjectVisibility();
  });
}

// Terjemahan Inggris untuk teks isi utama; HTML tetap menyediakan teks Indonesia.
const english = {
  "brand.caption": "PORTFOLIO · 2026",
  "nav.work": "Work",
  "nav.experience": "Experience",
  "nav.about": "About",
  "nav.toolkit": "Tools",
  "nav.research": "Research",
  "nav.contact": "Contact ↗",
  "hero.eyebrow": "INFORMATION SYSTEMS AND TECHNOLOGY STUDENT · PONTIANAK",
  "hero.headingFirst": "Building software.",
  "hero.headingSecond": "Understanding systems.",
  "hero.intro": "I am Samuel, an Information Systems and Technology student at ITBSS. I enjoy understanding how software, data, and processes work together. I learn by building, testing, and improving projects.",
  "hero.cta": "Explore projects",
  "profile.title": "PROFILE SUMMARY",
  "profile.focusLabel": "AREAS I EXPLORE",
  "profile.focusTitle": "Software & information systems.",
  "profile.focusText": "Developing skills through projects, work, and collaboration.",
  "profile.studyLabel": "Study",
  "profile.studyValue": "Information Systems and Technology · ITBSS",
  "profile.workLabel": "Work",
  "profile.workValue": "Accounting Staff · PT Dangau Selaras",
  "profile.locationLabel": "Location",
  "profile.locationValue": "Pontianak, Indonesia",
  "profile.interestLabel": "Interests",
  "profile.interestValue": "Software · Systems · Data",
  "hero.note": "Learning through projects and real-world experience.",
  "work.kicker": "01 / SELECTED WORK",
  "work.title": "Selected projects",
  "work.intro": "Personal projects, team assignments, and academic experiments. Each entry explains its context and contribution without presenting team work as individual work.",
  "project.type.personal": "Personal project",
  "project.status.paused": "Business viability review · development paused",
  "project.shiye.description": "A Laravel-based digital store and top-up service. Feature development is paused while business viability is evaluated through supplier prices, selling prices, payment fees, margins, and product availability.",
  "project.type.personalResearch": "Personal research",
  "project.status.development": "In development",
  "project.bukti.description": "A local experiment that examines transfer-receipt images and surfaces signals for human review. It supports the review process rather than automatically declaring a receipt fake.",
  "project.type.game": "Personal project · game development",
  "project.status.demo": "Demo available",
  "project.neon.description": "A browser arcade with three mini-games: an endless runner, a memory puzzle, and a reaction test. It includes personal scores, achievements, audio, and offline support through a Progressive Web App.",
  "project.type.team4": "Team project · semester 4",
  "project.status.academic": "Academic project",
  "project.krs.description": "A desktop application for course-registration submissions, schedule selection, timetable conflict checks, academic-advisor review, and final approval by the program head.",
  "project.type.team3": "Team project · semester 3",
  "project.ventra.description": "A desktop inventory application for recording products, adjusting stock, tracking incoming and outgoing goods, and viewing delivery information.",
  "project.edusched.description": "A web-based exam scheduling application for managing schedules, teacher activity, question files, user accounts, and reports.",
  "project.type.course2": "Course project · semester 2",
  "project.pos.description": "A web-based point-of-sale application with admin and cashier areas, product and stock management, sales transactions, and transaction history.",
  "project.type.collaborative": "Collaborative research",
  "project.status.published": "Published",
  "project.roc.description": "Collaborative research evaluating cloud-storage services for IT students using Rank Order Centroid (ROC) weighting and TOPSIS ranking.",
  "project.link.github": "GitHub repository ↗",
  "project.link.demo": "Play demo ↗",
  "project.link.publication": "Read publication ↗",
  "project.more": "More",
  "project.type.school": "School project",
  "project.karyaTulis.description": "A group project for an Indonesian language course involving team coordination, data recording and processing, and preparation of research findings.",
  "project.type.design1": "Design assignment · semester 1",
  "project.ktm.description": "An academic design assignment to create a student identity card concept.",
  "project.cyberPoster.description": "A poster design assignment with a cybersecurity theme.",
  "project.crud.description": "A practice project to build a web application with basic Create, Read, Update, and Delete functions.",
  "project.type.digital": "Digital creation · semester 3",
  "project.tiktok.description": "A TikTok filter creation project themed around ITBSS student admissions.",
  "experience.kicker": "02 / EXPERIENCE",
  "experience.title": "Work experience",
  "experience.intro": "Operational experience has helped me understand administrative needs, data management, accuracy, and cross-functional coordination.",
  "experience.roleLabel": "CURRENT ROLE",
  "experience.role": "Accounting Staff",
  "experience.period": "MAY 2024 — PRESENT",
  "experience.company": "PT Dangau Selaras · Hospitality industry",
  "experience.summary": "Kubu Raya, West Kalimantan. Handling finance administration and operational tasks involving data, documents, and payment follow-ups.",
  "experience.finance.title": "Finance and banking",
  "experience.finance.description": "Preparing payroll summaries based on working days and HR-provided deductions, preparing payment files through Qlola or bank tellers, checking account balances and transactions, and downloading bank statements. Occasionally entering transactions as a Maker within assigned access rights.",
  "experience.ar.title": "Accounts receivable",
  "experience.ar.description": "Recording and monitoring receivables, coordinating with Marketing on payment follow-ups for institutional guests, checking payment evidence, and delivering invoices to the relevant parties.",
  "experience.procurement.title": "Procurement and INAPROC",
  "experience.procurement.description": "Managing product listings, processing purchases, and uploading supporting documents through e-Katalog v6 / INAPROC. Also handling purchases of electronic signatures (TTE) and electronic stamps.",
  "experience.bpjs.title": "BPJS administration",
  "experience.bpjs.description": "Handling employee registration and deactivation, updating employee and salary data, administering contributions, and checking BPJS Ketenagakerjaan status through SIPP and BPJS Kesehatan through EDABU.",
  "about.kicker": "03 / PROFILE",
  "about.title": "About me",
  "about.intro": "Alongside work and projects, I am building a foundation in information technology through coursework, practice, and collaboration.",
  "about.copy": "I am an Information Systems and Technology student at Institut Teknologi dan Bisnis Sabda Setia (ITBSS). I am interested in understanding how applications are designed, how data is stored and used, and how business processes can be supported by appropriate systems. I am still developing my technical skills, so I aim to describe each project's experience and contribution proportionately.",
  "about.programLabel": "Program",
  "about.programValue": "Information Systems and Technology",
  "about.campusLabel": "Institution",
  "about.campusValue": "Institut Teknologi dan Bisnis Sabda Setia",
  "about.locationValue": "Pontianak, West Kalimantan",
  "about.englishLabel": "English proficiency",
  "about.englishValue": "B1+ · Pearson 3 Skills",
  "education.itbss": "Information Systems and Technology · Expected graduation September 2028",
  "education.highschool": "Social Sciences (IPS)",
  "toolkit.kicker": "04 / TECHNOLOGY",
  "toolkit.title": "Tools I have used",
  "toolkit.intro": "Technologies and applications I have used in coursework, projects, research, and work. My experience level varies across tools.",
  "toolkit.web": "Web development",
  "toolkit.programming": "Programming",
  "toolkit.database": "Databases and development tools",
  "toolkit.office": "Office and research",
  "toolkit.creative": "Creative tools and game development",
  "toolkit.note": "This list reflects tools I have used; it does not claim professional-level proficiency in every technology.",
  "research.kicker": "05 / RESEARCH",
  "research.title": "Publication",
  "research.intro": "Collaborative research experience in the field of decision support systems.",
  "research.paperTitle": "Decision Support System for Selecting a File Storage Method for IT Students' Assignment Files Using TOPSIS",
  "research.summary": "Collaborative research on selecting cloud-storage services for IT students using Rank Order Centroid (ROC) weighting and TOPSIS ranking.",
  "research.authors": "Co-authors: Davent Gravando, Marsha Marthalina, Samuel, and Wendy Lo.",
  "research.link": "Read publication / DOI ↗",
  "contact.kicker": "06 / CONTACT",
  "contact.title": "Let's connect.",
  "contact.intro": "Open to exchanging ideas, learning together, and collaborating on technology projects.",
  "contact.cta": "Send email",
  "footer.note": "Built with curiosity."
};

const englishAria = {
  "language.switch": "Choose language",
  "nav.label": "Main navigation",
  "profile.label": "Profile summary",
  "contact.linksLabel": "External profiles"
};

const languageButtons = Array.from(document.querySelectorAll("[data-language-switch]"));
const originalTexts = new WeakMap();
const originalAriaLabels = new WeakMap();

function setLanguage(language) {
  const nextLanguage = language === "en" ? "en" : "id";
  document.documentElement.lang = nextLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (!originalTexts.has(element)) originalTexts.set(element, element.textContent);
    element.textContent = nextLanguage === "en"
      ? (english[element.dataset.i18n] ?? originalTexts.get(element))
      : originalTexts.get(element);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    if (!originalAriaLabels.has(element)) {
      originalAriaLabels.set(element, element.getAttribute("aria-label") || "");
    }

    element.setAttribute(
      "aria-label",
      nextLanguage === "en"
        ? (englishAria[element.dataset.i18nAria] ?? originalAriaLabels.get(element))
        : originalAriaLabels.get(element)
    );
  });

  languageButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.languageSwitch === nextLanguage)
    );
  });

  document.title = nextLanguage === "en"
    ? "SAMUEL — Portfolio"
    : "SAMUEL — Portofolio";

  updateMenuLabel();

  if (projectMoreButton) {
    const expanded = projectMoreButton.getAttribute("aria-expanded") === "true";
    const label = projectMoreButton.querySelector("[data-more-label]");

    projectMoreButton.setAttribute(
      "aria-label",
      nextLanguage === "en"
        ? (expanded ? "Hide additional projects" : "Show more projects")
        : (expanded ? "Sembunyikan proyek tambahan" : "Tampilkan proyek lainnya")
    );

    if (label) {
      label.textContent = nextLanguage === "en"
        ? (expanded ? "Less" : "More")
        : (expanded ? "Lihat lebih sedikit" : "Lihat lainnya");
    }
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.languageSwitch));
});

// Bahasa default Indonesia; pengunjung dapat beralih tanpa memuat ulang halaman.
setLanguage("id");

// Escape menutup menu untuk pengguna keyboard.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Tahun footer mengikuti tahun saat halaman dibuka.
const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());
