(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const archiveToggle = document.getElementById("archiveToggle");
  const archivePanel = document.getElementById("archivePanel");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Tema gelap / terang tersimpan di localStorage
  const savedTheme = localStorage.getItem("vixh-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("vixh-theme", next);
    });
  }

  // Menu mobile
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Filter kategori proyek
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Toggle arsip repositori lainnya
  if (archiveToggle && archivePanel) {
    archiveToggle.addEventListener("click", () => {
      const isOpen = !archivePanel.hidden;
      archivePanel.hidden = isOpen;
      archiveToggle.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  // Animasi muncul halus saat scroll
  const revealEls = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // Partikel pixel debu tipis (menghormati prefers-reduced-motion)
  const canvas = document.getElementById("ambientCanvas");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dots = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(48, Math.max(22, Math.floor((width * height) / 36000)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() > 0.72 ? 2.5 : 1.5,
        vy: -(0.08 + Math.random() * 0.18),
        vx: (Math.random() - 0.5) * 0.1,
        alpha: 0.18 + Math.random() * 0.42,
        accent: Math.random() > 0.86,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute("data-theme") === "light";

      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -4) {
          d.y = height + 4;
          d.x = Math.random() * width;
        }
        if (d.x < -4) d.x = width + 4;
        if (d.x > width + 4) d.x = -4;

        ctx.fillStyle = d.accent
          ? `rgba(225, 29, 72, ${d.alpha})`
          : isLight
            ? `rgba(17, 19, 25, ${d.alpha * 0.65})`
            : `rgba(243, 244, 246, ${d.alpha * 0.75})`;
        ctx.fillRect(Math.round(d.x), Math.round(d.y), d.size, d.size);
      }

      requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
  }
})();
