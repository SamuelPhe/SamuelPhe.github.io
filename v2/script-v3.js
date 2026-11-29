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

// Tombol Escape menutup menu agar navigasi tetap nyaman digunakan dengan keyboard.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Perbarui tahun di footer secara otomatis.
const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());
