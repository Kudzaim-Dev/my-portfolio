(() => {
  const nav = document.querySelector(".glass-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const filterItems = Array.from(document.querySelectorAll(".filter-bar li"));
  const hero = document.querySelector(".hero");

  const revealTargets = [
    ".hero-content",
    ".about-image",
    ".about-text",
    ".skill-item",
    ".portfolio-section",
    ".project-card",
    ".btn-dark",
    ".btn-quote"
  ];

  const sections = navLinks
    .map((link) => link.getAttribute("href"))
    .filter((href) => href && href.startsWith("#") && href.length > 1)
    .map((href) => document.querySelector(href))
    .filter(Boolean);

  const smoothScrollTo = (target) => {
    const navHeight = nav ? nav.offsetHeight : 0;
    const y = target.getBoundingClientRect().top + window.scrollY - navHeight + 6;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      const target = document.querySelector(href);
      if (!target) {
        return;
      }

      event.preventDefault();
      smoothScrollTo(target);
    });
  });

  const setActiveLink = () => {
    const scrollPoint = window.scrollY + (nav ? nav.offsetHeight : 0) + 40;
    let currentId = "";

    sections.forEach((section) => {
      const start = section.offsetTop;
      const end = start + section.offsetHeight;
      if (scrollPoint >= start && scrollPoint < end) {
        currentId = `#${section.id}`;
      }
    });

    navLinks.forEach((link) => {
      const isHome = link.getAttribute("href") === "#";
      const shouldBeActive = currentId
        ? link.getAttribute("href") === currentId
        : isHome && window.scrollY < 120;
      link.classList.toggle("active", shouldBeActive);
    });
  };

  const handleNavScrollState = () => {
    if (!nav) {
      return;
    }
    nav.classList.toggle("scrolled", window.scrollY > 16);
  };

  const handleParallax = () => {
    if (!hero) {
      return;
    }
    const y = Math.min(window.scrollY * 0.25, 180);
    hero.style.backgroundPosition = `center calc(50% + ${y}px)`;
  };

  const revealNodes = revealTargets.flatMap((selector) =>
    Array.from(document.querySelectorAll(selector))
  );
  const uniqueRevealNodes = Array.from(new Set(revealNodes));

  uniqueRevealNodes.forEach((node) => node.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18 }
    );

    uniqueRevealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    uniqueRevealNodes.forEach((node) => node.classList.add("is-visible"));
  }

  filterItems.forEach((item) => {
    item.addEventListener("click", () => {
      filterItems.forEach((pill) => pill.classList.remove("active"));
      item.classList.add("active");
    });
  });

  const onScroll = () => {
    handleNavScrollState();
    setActiveLink();
    handleParallax();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", setActiveLink);

  onScroll();
})();
