document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const preloader = document.getElementById("preloader");

  if (preloader) {
    const startedAt = performance.now();
    let finishScheduled = false;
    let fallbackTimer;

    function finishPreloader() {
      if (finishScheduled) return;
      finishScheduled = true;
      window.clearTimeout(fallbackTimer);

      const minimumDuration = reduceMotion ? 0 : 1300;
      const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));
      window.setTimeout(() => {
        preloader.classList.add("is-hidden");
        document.body.classList.remove("is-loading");
        document.body.removeAttribute("aria-busy");
        window.setTimeout(() => preloader.remove(), 500);
      }, remaining);
    }

    document.body.classList.add("is-loading");
    document.body.setAttribute("aria-busy", "true");
    fallbackTimer = window.setTimeout(finishPreloader, 2600);

    if (document.readyState === "complete") {
      finishPreloader();
    } else {
      window.addEventListener("load", finishPreloader, { once: true });
    }
  }

  const themeToggles = document.querySelectorAll(".nav-theme-toggle");

  function setContentTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeToggles.forEach((toggle) => {
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
      );

      const themeIcon = toggle.querySelector(".nav-theme-icon");
      const themeLabel = toggle.querySelector(".nav-theme-label");
      if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
      if (themeLabel) themeLabel.textContent = isDark ? "Mode terang" : "Mode gelap";
    });
  }

  setContentTheme("light");
  themeToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      setContentTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  });

  /* =========================================
     TYPING ANIMATION
     ========================================= */
  const roles = [
    "Cyber Security Enthusiast",
    "Network Engineering Student",
    "Web Developer",
  ];
  const typingEl = document.getElementById("typing");

  if (typingEl) {
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    (function tick() {
      const word = roles[roleIdx];
      typingEl.textContent = word.slice(0, charIdx);

      if (!deleting && charIdx === word.length) {
        deleting = true;
        return setTimeout(tick, 1500);
      }

      if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }

      charIdx += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 45 : 85);
    })();
  }

  /* =========================================
     SCROLL PROGRESS & FOOTER YEAR
     ========================================= */
  const progressBar = document.getElementById("progress");

  window.addEventListener(
    "scroll",
    () => {
      if (!progressBar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const pct = maxScroll > 0 ? (doc.scrollTop / maxScroll) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================
     SCROLL REVEAL + COUNTERS
     ========================================= */
  function activateReveal(el) {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";
    el.classList.add("is-visible");

    el.querySelectorAll("[data-n]").forEach((numEl) => {
      const target = Number(numEl.dataset.n);
      if (!Number.isFinite(target)) return;

      if (reduceMotion) {
        numEl.textContent = `${target}+`;
        return;
      }

      let current = 0;
      const timer = setInterval(() => {
        current++;
        numEl.textContent = `${current}+`;
        if (current >= target) clearInterval(timer);
      }, 110);
    });
  }

  const staggerGroups = document.querySelectorAll(
    ".about-pillars, .projects-grid, .skills-grid, .journey-grid, .cert-grid"
  );
  staggerGroups.forEach((group) => {
    Array.from(group.children).forEach((item, index) => {
      item.classList.add("scroll-item");
      item.style.setProperty("--scroll-item-delay", `${(index % 3) * 100}ms`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal, .scroll-item");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(activateReveal);
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          activateReveal(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* =========================================
     FILTER SERTIFIKAT
     ========================================= */
  const certFilters = document.querySelectorAll(".cert-filter");
  const certCards = document.querySelectorAll(".cert-card");

  certFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      certFilters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      certCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  /* =========================================
     LIGHTBOX MODAL (SERTIFIKAT & PROYEK)
     ========================================= */
  const modal = document.getElementById("certModal");
  const modalImg = document.getElementById("certModalImage");
  const modalFallback = document.getElementById("certImageFallback");
  const modalCategory = document.getElementById("certModalCategory");
  const modalTitle = document.getElementById("certModalTitle");
  const modalIssuer = document.getElementById("certModalIssuer");
  const modalDate = document.getElementById("certModalDate");
  const modalIssuerRow = document.getElementById("certIssuerRow");
  const modalDateRow = document.getElementById("certDateRow");
  const modalDesc = document.getElementById("certModalDescription");
  const openImageLink = document.getElementById("certOpenImage");

  function openModal({ category, title, issuer, date, desc, image, linkLabel }) {
    if (!modal) return;

    if (modalCategory) modalCategory.textContent = category || "DETAIL";
    if (modalTitle) modalTitle.textContent = title || "";
    if (modalDesc) modalDesc.textContent = desc || "";

    if (modalIssuerRow && modalIssuer) {
      modalIssuerRow.style.display = issuer ? "flex" : "none";
      modalIssuer.textContent = issuer || "";
    }

    if (modalDateRow && modalDate) {
      modalDateRow.style.display = date ? "flex" : "none";
      modalDate.textContent = date || "";
    }

    if (modalImg && modalFallback) {
      modalImg.style.display = "none";
      modalFallback.style.display = "flex";

      if (image) {
        modalImg.onload = () => {
          modalImg.style.display = "block";
          modalFallback.style.display = "none";
        };
        modalImg.onerror = () => {
          modalImg.style.display = "none";
          modalFallback.style.display = "flex";
        };
        modalImg.src = image;
      } else {
        modalImg.removeAttribute("src");
      }
    }

    if (openImageLink) {
      if (image) {
        openImageLink.href = image;
        openImageLink.textContent = linkLabel || "Buka gambar ↗";
        openImageLink.hidden = false;
      } else {
        openImageLink.hidden = true;
      }
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  certCards.forEach((card) => {
    const trigger = () => {
      openModal({
        category: card.dataset.categoryName || "SERTIFIKASI",
        title: card.dataset.title,
        issuer: card.dataset.issuer,
        date: card.dataset.date,
        desc: card.dataset.description,
        image: card.dataset.image,
        linkLabel: "Buka gambar sertifikat ↗",
      });
    };

    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll(".proj-card").forEach((card) => {
    const trigger = () => {
      openModal({
        category: card.dataset.projCategory || "PROYEK",
        title: card.dataset.projTitle,
        issuer: card.dataset.projTags ? `Teknologi: ${card.dataset.projTags}` : "",
        date: "",
        desc: card.dataset.projDesc,
        image: card.dataset.projImage,
        linkLabel: "Buka pratinjau proyek ↗",
      });
    };

    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll("[data-close-cert]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
