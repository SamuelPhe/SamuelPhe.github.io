// Keep the small-screen menu usable without adding a UI dependency.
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

// Escape closes the mobile menu, matching the expected keyboard behaviour.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Keep the footer year current without hard-coding it into the page.
const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());
