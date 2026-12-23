(() => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".primary-nav a");
  const sectionLinks = document.querySelectorAll('.primary-nav a[href^="#"]:not(.nav-cta)');
  const sections = [...document.querySelectorAll("main section[id]")];

  const closeMenu = () => {
    if (!header || !toggle) return;
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };

  if (header && toggle) {
    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  const updateActiveNav = () => {
    let currentId = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 150) currentId = section.id;
    });
    sectionLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  let navFrame = null;
  window.addEventListener("scroll", () => {
    if (navFrame) return;
    navFrame = window.requestAnimationFrame(() => {
      updateActiveNav();
      navFrame = null;
    });
  }, { passive: true });
  updateActiveNav();

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -4% 0px", threshold: 0.01 });

  revealItems.forEach((item) => revealObserver.observe(item));

  const revealAll = () => revealItems.forEach((item) => item.classList.add("is-visible"));

  window.addEventListener("scroll", () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (nearBottom) revealAll();
  }, { passive: true });

  window.addEventListener("beforeprint", revealAll);
})();
