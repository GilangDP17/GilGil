document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("pillNav");
  const navItems = document.querySelectorAll(".pill-nav .nav-item");
  const navToggle = document.querySelector(".pill-nav .nav-menu-toggle");
  const navSchedule = document.querySelector(".pill-nav .nav-schedule");
  const navBrand = document.querySelector(".pill-nav .nav-brand");
  const getNavLabels = () => document.documentElement.lang === "en"
    ? { open: "Open menu", close: "Close menu", home: "Gilang, back to home", navigation: "Open navigation" }
    : { open: "Buka menu", close: "Tutup menu", home: "Gilang, kembali ke beranda", navigation: "Buka navigasi" };

  if (!nav) {
    console.warn("Navbar tidak ditemukan.");
    return;
  }

  function closeMenu() {
    nav.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
    const labels = getNavLabels();
    navToggle?.setAttribute("aria-label", labels.open);
    if (nav.classList.contains("scrolled")) {
      navBrand?.setAttribute("aria-expanded", "false");
      navBrand?.setAttribute("aria-label", labels.navigation);
    } else {
      navBrand?.removeAttribute("aria-expanded");
      navBrand?.setAttribute("aria-label", labels.home);
    }
  }

  window.addEventListener("portfolio-language-change", closeMenu);
  function handleScroll() {
    const isScrolled = window.pageYOffset > 50;
    const wasScrolled = nav.classList.contains("scrolled");
    nav.classList.toggle("scrolled", isScrolled);
    if (isScrolled !== wasScrolled) {
      closeMenu();
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  navToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    const labels = getNavLabels();
    navToggle.setAttribute("aria-label", isOpen ? labels.close : labels.open);
  });

  navBrand?.addEventListener("click", (e) => {
    if (!nav.classList.contains("scrolled")) return;
    e.preventDefault();
    const isOpen = nav.classList.toggle("menu-open");
    navBrand.setAttribute("aria-expanded", String(isOpen));
    const labels = getNavLabels();
    navBrand.setAttribute("aria-label", isOpen ? labels.close : labels.navigation);
  });

  navSchedule?.addEventListener("click", closeMenu);

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) {
      closeMenu();
    }
  });

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      closeMenu();

      const href = item.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.getElementById(href.substring(1));
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 24;
          window.scrollTo({
            top: Math.max(0, top),
            behavior: "smooth",
          });
        }
      }
    });
  });

  const sections = document.querySelectorAll(
    "#beranda, #tentang, #proyek, #Skills, #pengalaman, #sertifikat, #kontak"
  );

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navItems.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      {
        threshold: 0.25,
        rootMargin: "-90px 0px -45% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    }, 200);
  });
});
