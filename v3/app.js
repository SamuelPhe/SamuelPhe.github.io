// Interaksi ringan: bahasa, navigasi mobile, filter proyek, dan penanda bagian aktif.
const translations = {
  en: {
    skip: "Skip navigation",
    "nav.quests": "Quest Log", "nav.experience": "Experience", "nav.character": "Character", "nav.inventory": "Inventory", "nav.research": "Research", "nav.contact": "Contact ↗",
    "hero.kicker": "PLAYER 001 / PONTIANAK, INDONESIA", "hero.line1": "Building systems,", "hero.line2": "one quest at a time.",
    "hero.intro": "Hi, I’m Samuel. An Information Systems and Technology student interested in understanding how software, data, and business processes work together. I learn by building, testing, and improving projects.",
    "hero.cta": "Start exploring", "hero.note": "Built from curiosity, one project at a time.", "hero.window": "PLAYER PROFILE.EXE", "hero.console": "CURRENT PLAYER", "hero.online": "ONLINE",
    "hero.role": "Information Systems & Technology Student", "hero.class": "CLASS", "hero.classValue": "LEARNER / BUILDER", "hero.location": "LOCATION", "hero.status": "STATUS", "hero.statusValue": "OPEN TO LEARNING",
    "stats.projects": "Projects & coursework", "stats.english": "English · Pearson 3 Skills", "stats.study": "Started at ITBSS", "stats.caption": "SELECT A SECTION TO CONTINUE YOUR JOURNEY",
    "quests.kicker": "QUEST LIST", "quests.title": "Quest log", "quests.intro": "A collection of personal projects, academic assignments, and collaborations. Open the available links to explore the details and source code.",
    "quests.filterLabel": "FILTER :", "quests.empty": "There are no projects in this category.", "quests.endnote": "END OF QUEST LIST · MORE TO COME",
    "filter.all": "All", "filter.personal": "Personal", "filter.academic": "Academic", "filter.research": "Research",
    "state.paused": "BUSINESS REVIEW", "state.progress": "IN DEVELOPMENT", "state.demo": "DEMO AVAILABLE", "state.academic": "ACADEMIC PROJECT", "state.published": "PUBLISHED", "state.school": "SCHOOL PROJECT", "state.assignment": "ASSIGNMENT",
    "type.personal": "Personal project", "type.personalResearch": "Personal experiment", "type.game": "Personal project · game development", "type.team4": "Team project · semester 4", "type.team3": "Team project · semester 3",
    "type.course2": "Course project · semester 2", "type.collaborative": "Collaborative research", "type.school": "School project", "type.design1": "Design assignment · semester 1", "type.practice2": "Academic practice · semester 2", "type.digital": "Digital creation · semester 3",
    "project.shiye": "A Laravel-based digital store and top-up service. Feature development is paused while business viability is evaluated through supplier prices, selling prices, payment fees, margins, and product availability.",
    "project.private": "Private repository · no public demo available.",
    "project.bukti": "A local experiment that examines transfer-receipt images and surfaces signals for human review. It supports the review process rather than automatically declaring a receipt fake.",
    "project.neon": "A browser arcade with three mini-games: an endless runner, a memory puzzle, and a reaction test. It includes personal scores, achievements, audio, and offline support through a Progressive Web App.",
    "project.krs": "A desktop application for course-registration submissions, schedule selection, timetable conflict checks, academic-advisor review, and final approval by the program head.",
    "project.ventra": "A desktop inventory application for recording products, adjusting stock, tracking incoming and outgoing goods, and viewing delivery information.",
    "project.edusched": "A web-based exam scheduling application for managing schedules, teacher activity, question files, user accounts, and reports.",
    "project.pos": "A web-based point-of-sale application with admin and cashier areas, product and stock management, sales transactions, and transaction history.",
    "project.roc": "Collaborative research evaluating cloud-storage services for IT students using Rank Order Centroid (ROC) weighting and TOPSIS ranking.",
    "project.karyaTulis": "A group project for an Indonesian language course involving team coordination, data recording and processing, and preparation of research findings.",
    "project.ktm": "An academic design assignment to create a student identity card concept.",
    "project.cyberPoster": "A poster design assignment with a cybersecurity theme.",
    "project.crud": "A practice project to build a web application with basic Create, Read, Update, and Delete functions.",
    "project.tiktok": "A TikTok filter creation project themed around ITBSS student admissions.",
    "link.github": "GitHub repository ↗", "link.demo": "Play demo ↗", "link.publication": "Read publication ↗",
    "experience.kicker": "WORK HISTORY", "experience.title": "Work experience", "experience.intro": "Operational experience has helped me understand administrative needs, data management, accuracy, and cross-functional coordination.",
    "experience.current": "CURRENT ROLE", "experience.role": "Accounting Staff", "experience.company": "PT Dangau Selaras · Hospitality industry", "experience.period": "MAY 2024 — PRESENT",
    "experience.summary": "Kubu Raya, West Kalimantan. Handling finance administration and operational tasks involving data, documents, and payment follow-ups.",
    "experience.location": "KUBU RAYA, WEST KALIMANTAN", "experience.financeTitle": "Payroll administration & banking",
    "experience.finance": "Handling payroll administration by completing payroll templates and compiling employee workday records, while recording lateness deductions based on information provided by HR. Preparing payroll summaries and payment files for processing through Qlola or at the bank teller. Also checking balances and transactions across several internet-banking accounts, downloading bank statements, and occasionally entering transactions as a Maker within assigned authority.",
    "experience.arTitle": "Accounts receivable",
    "experience.ar": "Recording and monitoring receivables, coordinating with Marketing on payment follow-ups for institutional guests, checking payment evidence, and delivering invoices to the relevant parties.",
    "experience.procurementTitle": "Procurement and INAPROC",
    "experience.procurement": "Managing product listings, processing purchases, and uploading supporting documents through e-Katalog v6 / INAPROC. Also handling purchases of electronic signatures (TTE) and electronic stamps.",
    "experience.bpjsTitle": "BPJS administration",
    "experience.bpjs": "Handling employee registration and deactivation, updating employee and salary data, administering contributions, and checking BPJS Ketenagakerjaan status through SIPP and BPJS Kesehatan through EDABU.",
    "character.kicker": "PLAYER RECORD", "character.title": "Character record",
    "character.intro": "A short profile, education background, and the topics I am currently exploring. Information is presented as it is, without made-up skill levels.",
    "character.sheet": "CHARACTER SHEET", "character.role": "Information Systems & Technology Student",
    "character.quote": "“Learning by making things, then understanding how they work.”", "character.about": "ABOUT PLAYER", "character.education": "EDUCATION",
    "about.copy": "I am an Information Systems and Technology student at Institut Teknologi dan Bisnis Sabda Setia (ITBSS). I am interested in understanding how applications are designed, how data is stored and used, and how business processes can be supported by appropriate systems. I am still developing my technical skills, so I aim to describe each project's experience and contribution proportionately.",
    "about.programLabel": "Program", "about.programValue": "Information Systems and Technology", "about.campusLabel": "Institution", "about.campusValue": "Institut Teknologi dan Bisnis Sabda Setia",
    "about.locationLabel": "Location", "about.locationValue": "Pontianak, West Kalimantan", "about.englishLabel": "English proficiency", "about.englishValue": "B1+ · Pearson 3 Skills",
    "education.itbss": "Information Systems and Technology · Expected graduation September 2028", "education.highschool": "Social Sciences (IPS)",
    "inventory.kicker": "ITEM INVENTORY", "inventory.title": "Tools & inventory",
    "inventory.intro": "Technologies and applications I have used in coursework, projects, research, and work. My experience level varies across tools.",
    "inventory.web": "Web development", "inventory.code": "Programming", "inventory.database": "Databases and development tools",
    "inventory.office": "Office and research", "inventory.creative": "Creative tools and game development",
    "inventory.note": "This list reflects tools I have used; it does not claim professional-level proficiency in every technology.",
    "research.kicker": "RESEARCH LOG", "research.title": "Publication", "research.intro": "Collaborative research experience in the field of decision-support systems.",
    "research.label": "COLLABORATIVE PUBLICATION",
    "research.paperTitle": "Decision Support System for Selecting File Storage Methods for IT Student Assignments Using the TOPSIS Method",
    "research.summary": "Collaborative research on selecting cloud-storage services for IT students using Rank Order Centroid (ROC) weighting and TOPSIS ranking.",
    "research.authors": "Co-authors: Davent Gravando, Marsha Marthalina, Samuel, and Wendy Lo.", "research.link": "Open publication / DOI",
    "contact.kicker": "LET'S CONNECT", "contact.title": "Have an idea for the next quest?",
    "contact.intro": "Open to exchanging ideas, learning together, and collaborating on technology projects.",
    "contact.email": "Send an email", "contact.links": "PLAYER LINKS", "contact.version1": "Portfolio V1",
    "footer.note": "Built with curiosity. Keep learning, keep growing."
  }
};

const languageButtons = Array.from(document.querySelectorAll("[data-language]"));
const translatable = Array.from(document.querySelectorAll("[data-i18n]"));
const menuToggle = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");
const siteNav = document.querySelector("#site-nav");

function updateMenuLabel(language) {
  if (!menuToggle) return;
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-label", language === "en"
    ? (isOpen ? "Close navigation" : "Open navigation")
    : (isOpen ? "Tutup navigasi" : "Buka navigasi"));
}

function setLanguage(language) {
  const selected = language === "en" ? "en" : "id";
  const dictionary = translations[selected] || {};

  // Hanya mengganti teks elemen yang memang ditandai, bukan HTML di dalamnya.
  translatable.forEach((element) => {
    const translated = dictionary[element.dataset.i18n];
    if (selected === "en" && typeof translated === "string") {
      element.textContent = translated;
    } else if (selected === "id" && element.dataset.originalText !== undefined) {
      element.textContent = element.dataset.originalText;
    }
  });

  // Simpan teks awal dari HTML Indonesia agar tombol bahasa dapat kembali dengan akurat.
  translatable.forEach((element) => {
    if (element.dataset.originalText === undefined) {
      element.dataset.originalText = element.textContent;
    }
  });

  document.documentElement.lang = selected;
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === selected));
  });
  updateMenuLabel(selected);
  document.title = selected === "en" ? "SAMUEL — Pixel Portfolio" : "SAMUEL — Portofolio Pixel";
  document.querySelector(".skip-link")?.setAttribute("href", "#main");
  updateProjectCount();
  try { localStorage.setItem("portfolio-language-v3", selected); } catch (_) { /* Preferensi bahasa opsional. */ }
}

if (menuToggle && siteHeader) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    siteHeader.classList.toggle("nav-open", !open);
    menuToggle.setAttribute("aria-expanded", String(!open));
    updateMenuLabel(document.documentElement.lang);
  });
  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteHeader.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded", "false");
      updateMenuLabel(document.documentElement.lang);
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      siteHeader.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded", "false");
      updateMenuLabel(document.documentElement.lang);
    }
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const projectCards = Array.from(document.querySelectorAll("[data-category]"));
const emptyState = document.querySelector("#empty-state");
const projectCount = document.querySelector("#project-count");
let activeFilter = "all";

function updateProjectCount() {
  if (!projectCount) return;
  const visibleCount = projectCards.filter((card) => !card.hidden).length;
  projectCount.textContent = String(visibleCount).padStart(2, "0") + " / 13 ITEMS";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const visible = activeFilter === "all" || card.dataset.category === activeFilter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    if (emptyState) emptyState.hidden = visibleCount !== 0;
    updateProjectCount();
  });
});

// Sorot tautan navigasi sesuai bagian yang sedang dibaca.
const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const visibleSections = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });
    const current = Array.from(visibleSections)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
    if (!current) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === "#" + current.id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });
  observedSections.forEach((section) => observer.observe(section));
}

const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());

// Ambil preferensi bahasa terakhir; jika belum ada, gunakan Bahasa Indonesia.
let savedLanguage = "id";
try {
  const preference = localStorage.getItem("portfolio-language-v3");
  if (preference === "en") savedLanguage = "en";
} catch (_) { /* Penyimpanan dapat dinonaktifkan browser. */ }
setLanguage(savedLanguage);
