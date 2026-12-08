// Interaksi ringan: bahasa, navigasi mobile, filter proyek, dan penanda bagian aktif.
const translations = {
  en: {
    skip: "Skip navigation", "brand.subtitle": "PROFILE & PORTFOLIO",
    "nav.projects": "Projects", "nav.experience": "Experience", "nav.profile": "Profile & Education", "nav.skills": "Technologies", "nav.publication": "Publication", "nav.contact": "Contact ↗",
    "hero.kicker": "ACADEMIC & PROFESSIONAL PROFILE", "hero.line1": "Connecting operational workflows,", "hero.line2": "data, and technology.",
    "hero.intro": "I am Samuel, an Information Systems and Technology student at ITBSS with professional experience supporting operational and administrative activities in the hospitality industry. I am interested in connecting business needs with digital solutions through information systems development and data processing.",
    "hero.cta": "View projects", "hero.note": "Academic background, work experience, and projects I have taken part in.", "hero.window": "PROFILE SUMMARY", "hero.console": "SUMMARY", "hero.online": "PROFILE",
    "hero.role": "Information Systems and Technology student", "hero.class": "ROLE", "hero.classValue": "STUDENT", "hero.location": "LOCATION",
    "stats.projects": "Portfolio entries", "stats.english": "English · Pearson 3 Skills", "stats.study": "Started at ITBSS in August 2024", "stats.caption": "ACADEMIC & PROFESSIONAL INFORMATION",
    "projects.kicker": "SELECTED PROJECTS", "projects.title": "Selected Projects", "projects.intro": "A selection of personal and academic software projects. Open a case study to explore each project’s context, features, technologies, and limitations.", "projects.archive": "View all projects ↗", "link.detail": "Project details ↗", "archive.kicker": "PROJECT ARCHIVE", "archive.title": "Project Archive", "archive.intro": "A broader list of personal projects, coursework, and collaborative research. Use the filters and sorting control to browse the catalogue; selected projects include dedicated case-study pages.",
    "archive.sortLabel": "SORT BY:", "archive.sortChronological": "Chronological · oldest first", "archive.sortNewest": "Newest first", "archive.sortName": "Name A–Z",
    "projects.filterLabel": "CATEGORY:", "projects.empty": "There are no projects in this category.", "projects.endnote": "END OF PROJECT LIST",
    "filter.all": "All", "filter.personal": "Personal", "filter.academic": "Academic", "filter.research": "Research",
    "state.paused": "BUSINESS REVIEW", "state.progress": "IN DEVELOPMENT", "state.demo": "DEMO AVAILABLE", "state.academic": "ACADEMIC PROJECT", "state.published": "PUBLISHED", "state.school": "SCHOOL PROJECT", "state.assignment": "ASSIGNMENT",
    "type.personal": "Personal project", "type.personalResearch": "Personal experiment", "type.game": "Personal project · game development", "type.team4": "Team project · semester 4", "type.team3": "Team project · semester 3",
    "type.course2": "Course project · semester 2", "type.collaborative": "Collaborative research · semester 4", "type.school": "School project · high school", "type.design1": "Design assignment · semester 1", "type.practice2": "Academic practice · semester 2", "type.digital": "Digital creation · semester 3",
    "projectTitle.karyaTulis": "Academic Research Paper",
    "projectTitle.ktm": "Student ID Card Design",
    "projectTitle.cyberPoster": "Cybersecurity-Themed Poster",
    "projectTitle.crud": "Web-Based CRUD Application",
    "projectTitle.pos": "POS (Point of Sale) Application",
    "projectTitle.edusched": "EduSched — Exam Scheduling System",
    "projectTitle.ventra": "Ventra — Inventory Management Application",
    "projectTitle.tiktok": "ITBSS Admissions-Themed TikTok Filter",
    "projectTitle.krs": "Course Registration (KRS) Management System",
    "projectTitle.roc": "Decision Support System for Selecting File Storage Methods for IT Students Using TOPSIS",
    "project.shiye": "A Laravel-based digital store and top-up service. Feature development is paused while business viability is evaluated through supplier prices, selling prices, payment fees, margins, and product availability.",
    "project.private": "Private repository · no public demo available.",
    "project.bukti": "A local experiment that examines transfer-receipt images and surfaces signals for human review. It supports the review process rather than automatically declaring a receipt fake.",
    "project.neon": "A browser arcade with three mini-games: an endless runner, a memory puzzle, and a reaction test. It includes personal scores, achievements, audio, and offline support through a Progressive Web App.",
    "project.krs": "A desktop application supporting student course-registration administration, from submissions and schedule selection to lecturer review, finalization, and KRS archiving.",
    "project.ventra": "An application project supporting the recording and management of inventory data.",
    "project.edusched": "A web application for managing exam schedules, question files, activity history, and PDF reports with admin and teacher roles.",
    "project.pos": "A PHP/MySQL cashier application with administrator and cashier roles, product and stock management, checkout, payment and change calculation, and transaction history.",
    "project.roc": "Collaborative research evaluating cloud-storage services for IT students using Rank Order Centroid (ROC) weighting and TOPSIS ranking.",
    "project.karyaTulis": "A group project for an Indonesian language course involving team coordination, data recording and processing, and preparation of research findings.",
    "project.ktm": "An academic design assignment to create a student identity card concept.",
    "project.cyberPoster": "A poster design assignment with a cybersecurity theme.",
    "project.crud": "A practice project to build a web application with basic Create, Read, Update, and Delete functions.",
    "project.tiktok": "A TikTok filter creation project themed around ITBSS student admissions.",
    "link.github": "GitHub repository ↗", "link.demo": "Play demo ↗", "link.publication": "Read publication ↗", "link.poster": "View poster ↗",
    "experience.kicker": "WORK EXPERIENCE", "experience.title": "Work Experience", "experience.intro": "This experience strengthened my skills in data and document handling, digital systems, transaction monitoring, and cross-team coordination to support business operations.",
    "experience.current": "PREVIOUS ROLE", "experience.role": "Accounting", "experience.company": "PT Dangau Selaras (Dangau Hotel Kubu Raya)", "experience.period": "MAY 2024 — DECEMBER 2026",
    "experience.summary": "Kubu Raya, West Kalimantan. Supported business operations through data and document management, transaction monitoring, cross-team coordination, digital procurement, and employee administration.",
    "experience.location": "KUBU RAYA · WEST KALIMANTAN", "experience.financeTitle": "Payroll Data & Documentation",
    "experience.finance": "Prepared payroll summaries using working-day and deduction information supplied by HR. Organized payroll files and supporting documents for salary payments through company internet banking (including Qlola) or bank tellers.",
    "experience.arTitle": "Payment Records & Coordination",
    "experience.ar": "Reviewed payment receipts, recorded and monitored outstanding bills, checked incoming payments against bank statements, and shared updates with relevant parties. Coordinated payment follow-ups with the Marketing team—particularly for government and institutional guests—and delivered invoices to the relevant parties.",
    "experience.procurementTitle": "Digital Procurement",
    "experience.procurement": "Created and managed product data in e-Katalog v6 / INAPROC, processed purchase transactions, and uploaded supporting documents. Also handled purchases of electronic signatures (TTE) and electronic stamps.",
    "experience.bpjsTitle": "Employee Data Administration",
    "experience.bpjs": "Handled BPJS Ketenagakerjaan administration through SIPP and BPJS Kesehatan administration through EDABU, including employee registration and deactivation, updates to employee and salary data, contribution administration, and membership-status checks.",
    "profile.kicker": "PROFILE & EDUCATION", "profile.title": "Profile & Education",
    "profile.intro": "My education background and study areas. Experience levels are described according to the work and practice I have actually done.",
    "profile.sheet": "PROFILE SUMMARY", "profile.role": "Information Systems and Technology · ITBSS",
    "profile.tagStudent": "STUDENT", "profile.tagExperience": "WORK EXPERIENCE",
    "profile.quote": "Connecting information systems studies with operational and administrative experience.", "profile.about": "PROFILE", "profile.education": "EDUCATION",
    "about.copy": "I am studying in the Information Systems and Technology program at Institut Teknologi dan Bisnis Sabda Setia (ITBSS). My coursework has introduced me to programming fundamentals, databases, systems analysis and design, UI/UX, computer networks, statistics, and research methods. I also have professional experience supporting operational and administrative processes in the hospitality industry, including data and document management, transaction monitoring, cross-team coordination, digital procurement, and employee administration. I continue to develop my technical skills through coursework, guided practice, and projects.",
    "about.profileNameLabel": "Name", "about.profileNameValue": "Samuel",
    "about.githubLabel": "GitHub username",
    "about.programLabel": "Study program", "about.programValue": "Information Systems and Technology", "about.campusLabel": "Institution", "about.campusValue": "Institut Teknologi & Bisnis Sabda Setia (ITBSS), Pontianak",
    "about.locationLabel": "Location", "about.locationValue": "Sungai Raya, West Kalimantan", "about.languagesLabel": "Languages", "about.indonesianLanguage": "Indonesian · Native", "about.englishLanguage": "English · B1+ (Pearson 3 Skills) · Duolingo score: 80", "about.mandarinLanguage": "Mandarin Chinese · Beginner · Duolingo score: 20", "about.japaneseLanguage": "Japanese · Beginner · Duolingo score: 10", "about.languageScoreNote": "Duolingo scores indicate learning progress, not CEFR certification.",
    "education.programName": "Information Systems and Technology Study Program", "education.programLevel": "Bachelor’s Degree Program (S1)", "education.itbss": "Current student · Expected completion: September 2028", "education.highschool": "Social Sciences (IPS) · Final grade: 84.92",
    "skills.kicker": "TECHNOLOGIES & SKILLS", "skills.title": "Technologies & Applications",
    "skills.intro": "Technologies and applications I have used in work, coursework, and projects. This section distinguishes direct work experience from academic practice and guided exercises.",
       "skills.workSectionTitle": "Direct work experience", "skills.workSectionIntro": "Tools and processes I used for data and document handling, transaction monitoring, digital procurement, and employee administration.",
       "skills.academicSectionTitle": "Academic practice and exploration", "skills.academicSectionIntro": "Technologies used in coursework, research, and personal projects.",
    "skills.web": "Programming & web development", "skills.code": "Programming", "skills.database": "Databases, systems analysis & networking",
    "skills.office": "Office applications & administration", "skills.creative": "Creative tools and game development", "krs.previewLabel": "UI DESIGN PREVIEW",
    "skills.note": "This list reflects tools I have used. Experience varies by technology, and much of my academic practice is still at a basic or guided level.",
    "publication.kicker": "SCIENTIFIC PUBLICATION", "publication.title": "Publication", "publication.intro": "A collaborative research publication with co-authors from ITBSS.",
    "publication.label": "COLLABORATIVE PUBLICATION",
    "publication.paperTitle": "Sistem Pendukung Keputusan Pemilihan Metode Penyimpanan File Tugas Mahasiswa IT Menggunakan Metode TOPSIS",
    "publication.summary": "The article discusses the selection of cloud-storage services for IT students using Rank Order Centroid (ROC) to weight criteria and TOPSIS to rank alternatives.",
    "publication.authors": "Co-authors: Davent Gravando, Marsha Marthalina, Samuel, and Wendy Lo.", "publication.link": "Open publication / DOI",
    "contact.kicker": "CONTACT", "contact.title": "Contact",
    "contact.intro": "Please contact me by email or visit my professional profiles and GitHub repositories.",
    "contact.email": "Send an email", "contact.links": "EXTERNAL PROFILES", "contact.version1": "Portfolio V1",
    "footer.note": "Academic and professional portfolio of Samuel.",
    "nav.certificates": "Certificates",
    "projects.disclaimer": "Note: Academic programming projects are part of my learning process. I used AI assistance, tutorials, or lecturer guidance while writing and modifying code. This list reflects project experience and participation, not independent mastery of every technology.",
    "experience.bankTitle": "Transaction Monitoring & Banking",
    "experience.bank": "Monitored incoming transactions and balances across several company internet-banking accounts, downloaded and reviewed bank statements or account movements, and occasionally entered transactions as a Maker within assigned authority. Also handled teller transactions as required.",
    "skills.officeDescription": "Previously used for administrative work and document processing. Excel tasks included formulas such as SUM, SUMIFS, IF, and COUNTIF; Word was used for document formatting, and PowerPoint for basic presentations.",
    "skills.officeLevel": "I used Excel and Google Docs independently in my previous role; experience with other applications varies.",
    "skills.workSystemsDescription": "Systems and platforms I used for data and document handling, transaction monitoring, digital procurement, and employee administration.",
    "skills.workSystemsLevel": "Direct experience using these systems as part of previous work responsibilities.",
    "skills.webDescription": "Used in academic exercises and projects. Writing and modifying code often involved AI assistance, tutorials, or lecturer guidance.",
    "skills.webLevel": "Academic practice with assistance.",
    "skills.databaseDescription": "Guided practice in creating databases and running basic queries, preparing system diagrams, and simulating networks.",
    "skills.databaseLevel": "Basic and guided practice.",
    "skills.research": "Research & data processing",
    "skills.researchDescription": "Experience includes descriptive statistics, tables and charts, introductory regression exercises, finding academic references, and preparing research reports.",
    "skills.researchLevel": "Basic practice; interpretation of regression results is still being developed.",
    "skills.design": "Digital design & creative tools",
    "skills.designDescription": "Used Figma for design exercises and gathered user input through questionnaires. CorelDRAW, Blender, Unity, and Scratch have also been used for practice or exploration.",
    "skills.designLevel": "Basic and guided practice.",
    "publication.details": "TECHBUS (Technology Business and Entrepreneurship), Vol. 4, No. 1 (2026), pp. 48–62. Published June 29, 2026.",
    "certificates.kicker": "CERTIFICATES",
    "certificates.title": "Training & Seminar Certificates",
    "certificates.intro": "Certificates previously listed in my original portfolio.",
    "certificates.english": "English Level Test (3 Skills)",
    "certificates.englishNote": "English test result: B1+.",
    "certificates.talk": "Talk Show: “Kebahagiaan, Pilihan atau Takdir?”",
    "certificates.talkNote": "Talk show participation certificate.",
    "certificates.open": "View certificate ↗",
    "label.repository": "GitHub repository",
    "label.private": "(private)",
    "skip": "Skip navigation",
    "skills.workSystems": "Operational & administrative systems",
    "link.projectFile": "View project file ↗",
    "publication.journal": "View journal page ↗",
    "skills.devtools": "Development tools",
    "skills.devtoolsDescription": "Tools used to open, run, and manage projects and repositories.",
    "skills.devtoolsLevel": "Hands-on practice while working on projects.",
  }
};

const languageButtons = Array.from(document.querySelectorAll("[data-language]"));
const translatable = Array.from(document.querySelectorAll("[data-i18n]"));

// Simpan semua teks awal sebelum ada terjemahan yang diterapkan.
translatable.forEach((element) => {
  if (element.dataset.originalText === undefined) {
    element.dataset.originalText = element.textContent;
  }
});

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

// Format month/year labels using the currently selected interface language.
function updateLocalizedDates(language) {
  const formatter = new Intl.DateTimeFormat(language === "en" ? "en" : "id", {
    month: "long", year: "numeric", timeZone: "UTC"
  });

  document.querySelectorAll("[data-date-start][data-date-end]").forEach((element) => {
    const formatMonth = (value) => {
      const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value || "");
      if (!match) return null;
      return formatter.format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1)));
    };
    const start = formatMonth(element.dataset.dateStart);
    const end = formatMonth(element.dataset.dateEnd);
    if (start && end) element.textContent = `${start} — ${end}`;
  });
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


  document.documentElement.lang = selected;
  updateLocalizedDates(selected);
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === selected));
  });
  updateMenuLabel(selected);
  const titleElement = document.querySelector("title");
  const localizedTitle = selected === "en" ? titleElement?.dataset.titleEn : titleElement?.dataset.titleId;
  document.title = localizedTitle || (selected === "en" ? "Samuel — Profile & Portfolio" : "Samuel — Profil & Portofolio");
  document.querySelector(".skip-link")?.setAttribute("href", "#main");
  updateProjectCount();
  try { localStorage.setItem("portfolio-language-v2", selected); } catch (_) { /* Preferensi bahasa opsional. */ }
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
const projectSort = document.querySelector("#project-sort");
const projectList = document.querySelector("#project-list");
const originalProjectOrder = new Map(projectCards.map((card,index)=>[card,index]));
let activeFilter = "all";

// Chronological metadata is set on archive cards; homepage cards do not need sorting.
function sortProjectCards() {
  if (!projectSort || !projectList) return;
  const mode = projectSort.value;
  const sortedCards = [...projectCards].sort((a,b) => {
    if (mode === "name") {
      const aName = a.querySelector("h3")?.textContent.trim() || "";
      const bName = b.querySelector("h3")?.textContent.trim() || "";
      return aName.localeCompare(bName,"id",{sensitivity:"base"})
        || originalProjectOrder.get(a)-originalProjectOrder.get(b);
    }

    const difference = Number(a.dataset.period || 0)-Number(b.dataset.period || 0);
    return (mode === "newest" ? -difference : difference)
      || originalProjectOrder.get(a)-originalProjectOrder.get(b);
  });
  projectList.append(...sortedCards);
}

if (projectSort) {
  projectSort.addEventListener("change",sortProjectCards);
  sortProjectCards();
}

function updateProjectCount() {
  if (!projectCount) return;
  const visibleCount = projectCards.filter((card) => !card.hidden).length;
  const totalKey = activeFilter === "all"
    ? "total"
    : `total${activeFilter[0].toUpperCase()}${activeFilter.slice(1)}`;
  const configuredTotal = Number(projectCount.dataset[totalKey]);
  // Homepage totals describe the full category; archive totals fall back to its complete card list.
  const totalCount = configuredTotal || (activeFilter === "all"
    ? projectCards.length
    : projectCards.filter((card) => card.dataset.category === activeFilter).length);
  const unit = document.documentElement.lang === "en" ? "PROJECTS" : "PROYEK";
  projectCount.textContent = `${String(visibleCount).padStart(2, "0")} / ${String(totalCount).padStart(2, "0")} ${unit}`;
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

// Sorot menu aktif berdasarkan bagian yang sudah melewati garis baca di bawah header.
const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const brandLink = document.querySelector('.brand[href="#top"]');
const trackedLinks = brandLink ? [...navLinks,brandLink] : navLinks;
const observedSections = trackedLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateActiveNavigation() {
  if (!observedSections.length) return;

  // Gunakan posisi piksel agar area deteksi tidak menjadi kosong pada layar desktop.
  const readingLine = (siteHeader?.offsetHeight || 0) + 110;
  const atPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = atPageBottom && navLinks.length
    ? document.querySelector(navLinks[navLinks.length - 1].getAttribute("href"))
    : null;

  if (!current) {
    const passedSections = observedSections
      .map((section) => ({ section, top: section.getBoundingClientRect().top }))
      .filter((item) => item.top <= readingLine)
      .sort((a,b) => a.top - b.top);
    current = passedSections[passedSections.length - 1]?.section || observedSections[0];
  }

  trackedLinks.forEach((link) => {
    const active = link.getAttribute("href") === "#"+current.id;
    link.classList.toggle("is-active",active);
    if (active) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll",updateActiveNavigation,{passive:true});
window.addEventListener("resize",updateActiveNavigation);
updateActiveNavigation();

const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());

// Ambil preferensi bahasa terakhir; jika belum ada, gunakan Bahasa Indonesia.
let savedLanguage = "id";
try {
  const preference = localStorage.getItem("portfolio-language-v2") || localStorage.getItem("portfolio-language-v3");
  if (preference === "en") savedLanguage = "en";
} catch (_) { /* Penyimpanan dapat dinonaktifkan browser. */ }
setLanguage(savedLanguage);
