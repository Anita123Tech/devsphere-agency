document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const navMenu = document.getElementById("navMenu");
  const navToggle = document.getElementById("navToggle");
  const themeToggle = document.getElementById("themeToggle");
  const year = document.getElementById("year");
  const backTop = document.getElementById("backTop");
  const toast = document.getElementById("toast");

  const path = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
  const pageMap = { index: "home", about: "about", services: "services", portfolio: "portfolio", contact: "contact" };
  const currentPage = pageMap[path] || "home";

  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === currentPage);
  });

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
  };

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const animateCounter = (counter) => {
    if (counter.dataset.animated === "true") return;
    counter.dataset.animated = "true";

    const target = parseFloat(counter.dataset.count);
    const decimals = parseInt(counter.dataset.decimals || "0", 10);
    const suffix = counter.dataset.suffix || "";
    const prefix = counter.dataset.prefix || "";
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      const formatted = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);

      counter.textContent = `${prefix}${formatted}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(tick);
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  const initRevealObserver = (container) => {
    const elements = container.querySelectorAll(".reveal");
    elements.forEach((el) => revealObserver.observe(el));
  };

  const initCounterObserver = (container) => {
    const counters = container.querySelectorAll("[data-count]");
    counters.forEach((counter) => counterObserver.observe(counter));
  };

  const initFilterButtons = (container) => {
    const filterButtons = container.querySelectorAll(".filter-btn");
    const caseCards = container.querySelectorAll(".case-card");

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        caseCards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  };

  const initFaqAccordion = (container) => {
    const faqItems = container.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");

      question.addEventListener("click", () => {
        const parentSection = item.closest(".section");
        const localFaqs = parentSection ? parentSection.querySelectorAll(".faq-item") : faqItems;

        localFaqs.forEach((other) => {
          if (other !== item) other.classList.remove("active");
        });

        item.classList.toggle("active");
      });
    });
  };

  const initContactForm = (container) => {
    const contactForm = container.querySelector("#contactForm") || document.getElementById("contactForm");

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const setError = (field, message) => {
      const group = field.closest(".form-group");
      const error = group.querySelector(".error-message");
      group.classList.toggle("invalid", Boolean(message));
      error.textContent = message;
    };

    if (contactForm) {
      const requiredFields = contactForm.querySelectorAll("[data-required]");

      requiredFields.forEach((field) => {
        field.addEventListener("input", () => setError(field, ""));
        field.addEventListener("change", () => setError(field, ""));
      });

      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let valid = true;

        requiredFields.forEach((field) => {
          const value = field.value.trim();

          if (!value) {
            setError(field, "This field is required.");
            valid = false;
            return;
          }

          if (field.type === "email" && !isValidEmail(value)) {
            setError(field, "Please enter a valid email address.");
            valid = false;
            return;
          }

          setError(field, "");
        });

        if (!valid) {
          showToast("Please complete all required fields correctly.");
          return;
        }

        contactForm.reset();
        showToast("Thank you! DevSphere will contact you within 24 hours.");
      });
    }
  };

  const revealPageTop = (page) => {
    const visibleReveals = page.querySelectorAll(".reveal");
    visibleReveals.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        setTimeout(() => el.classList.add("is-visible"), index * 35);
      }
    });
  };

  const activePage = document.querySelector(`.page[data-page="${currentPage}"]`) || document.querySelector(".page");

  if (activePage) {
    activePage.classList.add("active");
    initRevealObserver(activePage);
    initCounterObserver(activePage);
    initFilterButtons(activePage);
    initFaqAccordion(activePage);
    initContactForm(activePage);
    setTimeout(() => revealPageTop(activePage), 80);
  }

  const updateThemeButton = () => {
    const theme = root.getAttribute("data-theme");
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  };

  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("nexus-theme", next);
    updateThemeButton();
    showToast(next === "dark" ? "Dark mode enabled." : "Light mode enabled.");
  });

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progress) progress.style.width = percent + "%";
    header.classList.toggle("scrolled", scrollTop > 12);
    backTop.classList.toggle("show", scrollTop > 600);
  };

  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("pointermove", (e) => {
    root.style.setProperty("--mx", e.clientX + "px");
    root.style.setProperty("--my", e.clientY + "px");
  });
});
