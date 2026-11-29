// Tandai tautan navbar sesuai bagian halaman yang sedang terlihat.
(() => {
  const links = Array.from(
    document.querySelectorAll('nav[aria-label^="Navigasi"] a[href^="#"]')
  );
  const targets = links
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (!links.length || !targets.length) return;

  // Perbarui penanda visual dan atribut aksesibilitas secara bersamaan.
  function setActiveSection(section) {
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${section?.id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if (typeof IntersectionObserver === "function") {
    const visibleSections = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      });

      // Section yang paling dekat dengan garis fokus menjadi item aktif.
      const current = Array.from(visibleSections).sort(
        (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top
      )[0];

      if (current) setActiveSection(current);
    }, { rootMargin: "-22% 0px -68% 0px", threshold: 0 });

    targets.forEach((target) => observer.observe(target));
  } else if (typeof window !== "undefined") {
    // Fallback untuk browser yang belum mendukung IntersectionObserver.
    const updateActiveSection = () => {
      const focusLine = window.scrollY + window.innerHeight * 0.3;
      const passed = targets.filter(
        (target) => target.getBoundingClientRect().top + window.scrollY <= focusLine
      );
      const current = passed[passed.length - 1];
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();
  }
})();
