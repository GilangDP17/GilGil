document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("pillNav");
  const navItems = document.querySelectorAll(".pill-nav .nav-item");
  const navItemsContainer = document.querySelector(".pill-nav .nav-items");
  const navBrand = document.querySelector(".pill-nav .nav-brand");

  if (!nav) {
    console.warn("Navbar tidak ditemukan.");
    return;
  }

  function handleScroll() {
    if (window.pageYOffset > 50) {
      nav.classList.add("scrolled");
      nav.classList.remove("expanded", "menu-open");
      if (navItemsContainer) navItemsContainer.classList.remove("show");
    } else {
      nav.classList.remove("scrolled", "expanded");
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (navBrand) {
    navBrand.addEventListener("click", (e) => {
      if (nav.classList.contains("scrolled")) {
        e.preventDefault();
        const isExpanded = nav.classList.toggle("expanded");
        if (window.innerWidth <= 900 && navItemsContainer) {
          navItemsContainer.classList.toggle("show", isExpanded);
        }
      } else if (window.innerWidth <= 900 && navItemsContainer) {
        e.preventDefault();
        nav.classList.toggle("menu-open");
        navItemsContainer.classList.toggle("show");
      }
    });
  }

  nav.addEventListener("click", (e) => {
    if (nav.classList.contains("scrolled") && !nav.classList.contains("expanded")) {
      if (!e.target.closest(".nav-item")) {
        e.preventDefault();
        e.stopPropagation();
        nav.classList.add("expanded");
        if (window.innerWidth <= 900 && navItemsContainer) {
          navItemsContainer.classList.add("show");
        }
      }
    } else if (window.innerWidth <= 900 && !nav.classList.contains("scrolled")) {
      if (!e.target.closest(".nav-items") && !e.target.closest(".nav-brand")) {
        nav.classList.toggle("menu-open");
        if (navItemsContainer) navItemsContainer.classList.toggle("show");
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) {
      nav.classList.remove("expanded", "menu-open");
      if (navItemsContainer) navItemsContainer.classList.remove("show");
    }
  });

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      nav.classList.remove("expanded", "menu-open");
      if (navItemsContainer) navItemsContainer.classList.remove("show");

      const href = item.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.getElementById(href.substring(1));
        if (target) {
          const offset = nav.classList.contains("scrolled") ? 76 : nav.offsetHeight + 24;
          window.scrollTo({
            top: target.offsetTop - offset,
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
        nav.classList.remove("menu-open");
        if (navItemsContainer) navItemsContainer.classList.remove("show");
      }
    }, 200);
  });
});
