document.addEventListener("DOMContentLoaded", () => {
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
     CUSTOM CURSOR (CRAFTO SIGNATURE)
     ========================================= */
  const cursor = document.getElementById("customCursor");
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (cursor && isFinePointer && !reduceMotion) {
    const dotWrap = cursor.querySelector(".cursor-dot-wrap");
    const ringWrap = cursor.querySelector(".cursor-ring-wrap");
    const label = cursor.querySelector(".cursor-label");

    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    let initialized = false;
    let lastTime = performance.now();

    document.body.classList.add("has-custom-cursor");

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!initialized) {
          dotX = ringX = mouseX;
          dotY = ringY = mouseY;
          initialized = true;
        }

        cursor.classList.add("is-visible");
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-visible");
    });

    (function renderCursor(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (initialized) {
        const dotEase = 1 - Math.exp(-34 * dt);
        const ringEase = 1 - Math.exp(-13 * dt);

        dotX += (mouseX - dotX) * dotEase;
        dotY += (mouseY - dotY) * dotEase;
        ringX += (mouseX - ringX) * ringEase;
        ringY += (mouseY - ringY) * ringEase;

        if (dotWrap) {
          dotWrap.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
        }
        if (ringWrap) {
          ringWrap.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
      }

      requestAnimationFrame(renderCursor);
    })(lastTime);

    document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const mode = el.dataset.cursor || "hover";
        if (mode === "view") {
          cursor.classList.add("is-view");
          cursor.classList.remove("is-hover");
          if (label) label.textContent = el.dataset.cursorText || "LIHAT";
        } else {
          cursor.classList.add("is-hover");
          cursor.classList.remove("is-view");
        }
      });

      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-hover", "is-view");
      });
    });
  }

  /* =========================================
     HERO PORTRAIT PARALLAX HOVER
     ========================================= */
  const photo = document.getElementById("photo");

  if (photo && !reduceMotion && isFinePointer) {
    window.addEventListener(
      "mousemove",
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * -10;
        photo.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg)`;
      },
      { passive: true }
    );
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
     SCROLL REVEAL + SKILL BARS + COUNTERS
     ========================================= */
  function activateReveal(el) {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";
    el.classList.add("is-visible");

    el.querySelectorAll(".skill-bar-item").forEach((item) => {
      const target = Number(item.dataset.p) || 0;
      const fill = item.querySelector(".skill-fill");
      const pctEl = item.querySelector(".skill-percent");

      if (fill) {
        fill.style.width = `${target}%`;
      }

      if (!pctEl) return;
      if (reduceMotion || target === 0) {
        pctEl.textContent = `${target}%`;
        return;
      }

      let current = 0;
      const step = Math.max(1, Math.ceil(target / 45));
      const timer = setInterval(() => {
        current = Math.min(target, current + step);
        pctEl.textContent = `${current}%`;
        if (current >= target) clearInterval(timer);
      }, 24);
    });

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

  const revealEls = document.querySelectorAll(".reveal");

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
