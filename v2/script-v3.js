// Atur menu layar kecil tanpa menambahkan dependency UI.
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function closeMenu() {
  siteHeader?.classList.remove("nav-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  siteHeader.classList.toggle("nav-open", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Atur proyek tambahan setelah JavaScript siap; tanpa JavaScript semua karya tetap terlihat.
const projectMoreButton = document.querySelector("[data-project-more]");
const extraProjects = document.querySelectorAll("[data-project-extra]");

if (projectMoreButton && extraProjects.length) {
  let expanded = false;
  const label = projectMoreButton.querySelector("[data-more-label]");
  const arrow = projectMoreButton.querySelector(".project-more-arrow");

  function updateProjectVisibility() {
    // Sembunyikan atau tampilkan kelompok proyek tambahan.
    extraProjects.forEach((project) => {
      project.hidden = !expanded;
    });

    projectMoreButton.setAttribute("aria-expanded", String(expanded));
    projectMoreButton.setAttribute(
      "aria-label",
      expanded ? "Sembunyikan proyek tambahan" : "Tampilkan proyek lainnya"
    );

    if (label) label.textContent = expanded ? "Less" : "More";
    if (arrow) arrow.textContent = expanded ? "↑" : "↓";
  }

  // Tombol baru muncul jika JavaScript tersedia dan siap menangani interaksi.
  projectMoreButton.hidden = false;
  updateProjectVisibility();

  projectMoreButton.addEventListener("click", () => {
    expanded = !expanded;
    updateProjectVisibility();
  });
}

// Tombol Escape menutup menu agar navigasi tetap nyaman digunakan dengan keyboard.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Perbarui tahun di footer secara otomatis.
const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());
