/**
 * JBBM Infra Services - Main Interactive Script
 * Official Domain: https://jbbm.co.in
 * Pure Vanilla JavaScript (ES6+) - No frameworks or dependencies
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header, Scroll Progress Bar & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    let ticking = false;

    function updateScrollUI() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 40);
      }

      if (progressBar) {
        const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progressBar.style.width = `${progress}%`;
      }

      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollY > 360);
      }

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer & Dropdown Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navBackdrop = document.getElementById("navBackdrop");
    const dropdownItems = document.querySelectorAll(".nav-item--dropdown");

    if (!navToggle || !navMenu) return;

    function setMenuOpen(open) {
      navMenu.classList.toggle("is-open", open);
      navToggle.classList.toggle("is-active", open);
      navToggle.setAttribute("aria-expanded", String(open));
      if (navBackdrop) navBackdrop.classList.toggle("is-open", open);
      document.body.classList.toggle("no-scroll", open);
    }

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setMenuOpen(false));
    }

    // Mobile dropdown accordion toggle
    dropdownItems.forEach((item) => {
      const toggleBtn = item.querySelector("[data-dropdown-toggle]");
      if (!toggleBtn) return;

      toggleBtn.addEventListener("click", (e) => {
        if (window.innerWidth <= 992) {
          e.preventDefault();
          const isOpen = item.classList.contains("is-open");
          dropdownItems.forEach((other) => other.classList.remove("is-open"));
          item.classList.toggle("is-open", !isOpen);
        }
      });
    });

    // Close menu when clicking a standard nav link on mobile
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 992 && !link.hasAttribute("data-dropdown-toggle")) {
          setMenuOpen(false);
        }
      });
    });

    // Close mobile menu on Escape or resize to desktop
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 992) {
        setMenuOpen(false);
        dropdownItems.forEach((item) => item.classList.remove("is-open"));
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Navigation Highlighting (Safety Fallback)
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const currentPath = window.location.pathname.replace(/\\/g, "/");
    const fileName = currentPath.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-menu .nav-link[data-page]").forEach((link) => {
      const page = link.getAttribute("data-page");
      const isMatch =
        (page === "home" && (fileName === "" || fileName === "index.html")) ||
        fileName === `${page}.html`;
      if (isMatch) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Homepage Hero Image Slider
     ------------------------------------------------------------------------ */
  function initHeroSlider() {
    const slider = document.getElementById("heroSlider");
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".slider-dot"));
    const prevBtn = slider.querySelector(".slider-arrow--prev");
    const nextBtn = slider.querySelector(".slider-arrow--next");

    if (slides.length <= 1) return;

    let currentIndex = 0;
    let autoplayTimer = null;
    const INTERVAL = 4800;

    function goToSlide(index) {
      const targetIndex = (index + slides.length) % slides.length;
      if (targetIndex === currentIndex) return;

      slides[currentIndex].classList.remove("is-active");
      slides[currentIndex].setAttribute("aria-hidden", "true");
      if (dots[currentIndex]) {
        dots[currentIndex].classList.remove("is-active");
        dots[currentIndex].setAttribute("aria-selected", "false");
      }

      currentIndex = targetIndex;

      slides[currentIndex].classList.add("is-active");
      slides[currentIndex].setAttribute("aria-hidden", "false");
      if (dots[currentIndex]) {
        dots[currentIndex].classList.add("is-active");
        dots[currentIndex].setAttribute("aria-selected", "true");
      }
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      stopAutoplay();
      autoplayTimer = window.setInterval(nextSlide, INTERVAL);
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextSlide();
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevSlide();
        startAutoplay();
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        goToSlide(idx);
        startAutoplay();
      });
    });

    // Pause on hover / focus inside slider
    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);
    slider.addEventListener("focusin", stopAutoplay);
    slider.addEventListener("focusout", startAutoplay);

    // Pause when tab is hidden
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    // Touch / swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    const SWIPE_THRESHOLD = 45;

    slider.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
      },
      { passive: true }
    );

    slider.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const delta = touchEndX - touchStartX;
        if (Math.abs(delta) > SWIPE_THRESHOLD) {
          if (delta < 0) nextSlide();
          else prevSlide();
        }
        startAutoplay();
      },
      { passive: true }
    );

    // Keyboard navigation when focused
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        nextSlide();
        startAutoplay();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
        startAutoplay();
      }
    });

    startAutoplay();
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations via Intersection Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Gallery Filtering & Lightbox Modal
     ------------------------------------------------------------------------ */
  function initGallery() {
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
    const lightbox = document.getElementById("lightbox");

    // Category filtering
    if (filterButtons.length && galleryItems.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const category = btn.getAttribute("data-filter");

          filterButtons.forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");

          galleryItems.forEach((item) => {
            const itemCat = item.getAttribute("data-category");
            const show = category === "all" || itemCat === category;
            item.classList.toggle("is-hidden", !show);
            if (show) {
              item.classList.add("is-visible");
            }
          });
        });
      });
    }

    // Lightbox viewer
    if (!lightbox || !galleryItems.length) return;

    const lbImg = document.getElementById("lightboxImg");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbMeta = document.getElementById("lightboxMeta");
    const lbClose = document.getElementById("lightboxClose");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    let visibleItems = [];
    let currentIndex = 0;
    let lastFocusedEl = null;

    function getVisibleItems() {
      return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
    }

    function renderLightbox() {
      const item = visibleItems[currentIndex];
      if (!item) return;

      const img = item.querySelector("img");
      const title = item.getAttribute("data-title") || img?.alt || "Gallery Image";
      const categoryLabel = item.getAttribute("data-label") || "";

      if (lbImg && img) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || title;
      }
      if (lbTitle) lbTitle.textContent = title;
      if (lbMeta) {
        lbMeta.textContent = categoryLabel
          ? `${categoryLabel} • ${currentIndex + 1} of ${visibleItems.length}`
          : `${currentIndex + 1} of ${visibleItems.length}`;
      }
    }

    function openLightbox(item) {
      visibleItems = getVisibleItems();
      currentIndex = Math.max(0, visibleItems.indexOf(item));
      lastFocusedEl = document.activeElement;
      renderLightbox();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    function showNext() {
      if (!visibleItems.length) return;
      currentIndex = (currentIndex + 1) % visibleItems.length;
      renderLightbox();
    }

    function showPrev() {
      if (!visibleItems.length) return;
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
      renderLightbox();
    }

    galleryItems.forEach((item) => {
      item.addEventListener("click", () => openLightbox(item));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item);
        }
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbNext) lbNext.addEventListener("click", showNext);
    if (lbPrev) lbPrev.addEventListener("click", showPrev);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Client-Side Validation
     Note: No backend/email server is configured. The form validates input
     and displays an honest notice rather than pretending delivery occurred.
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const alertBox = document.getElementById("formAlert");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const mobilePattern = /^[+]?[\d\s\-()]{10,15}$/;

    const fields = {
      fullName: {
        el: form.elements["fullName"],
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters)."),
      },
      email: {
        el: form.elements["email"],
        validate: (v) => (emailPattern.test(v.trim()) ? "" : "Please enter a valid email address."),
      },
      mobile: {
        el: form.elements["mobile"],
        validate: (v) => {
          const digits = v.replace(/\D/g, "");
          if (!mobilePattern.test(v.trim()) || digits.length < 10 || digits.length > 13) {
            return "Please enter a valid 10-digit mobile number.";
          }
          return "";
        },
      },
      service: {
        el: form.elements["service"],
        validate: (v) => (v.trim() !== "" ? "" : "Please select a required service."),
      },
      location: {
        el: form.elements["location"],
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your city or facility location."),
      },
      message: {
        el: form.elements["message"],
        validate: (v) =>
          v.trim().length >= 10 ? "" : "Please describe your requirement (at least 10 characters).",
      },
    };

    function showAlert(type, htmlContent) {
      if (!alertBox) return;
      alertBox.className = `form-alert is-visible form-alert--${type}`;
      alertBox.innerHTML = htmlContent;
      alertBox.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    }

    function clearAlert() {
      if (!alertBox) return;
      alertBox.className = "form-alert";
      alertBox.innerHTML = "";
    }

    function setFieldState(name, errorMsg) {
      const field = fields[name];
      if (!field || !field.el) return true;
      const errEl = document.getElementById(`${name}Error`);
      if (errorMsg) {
        field.el.classList.add("is-invalid");
        field.el.classList.remove("is-valid");
        field.el.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = errorMsg;
        return false;
      }
      field.el.classList.remove("is-invalid");
      field.el.classList.add("is-valid");
      field.el.setAttribute("aria-invalid", "false");
      if (errEl) errEl.textContent = "";
      return true;
    }

    // Real-time validation on blur and input correction
    Object.keys(fields).forEach((name) => {
      const el = fields[name].el;
      if (!el) return;

      el.addEventListener("blur", () => {
        setFieldState(name, fields[name].validate(el.value));
      });

      el.addEventListener("input", () => {
        if (el.classList.contains("is-invalid")) {
          setFieldState(name, fields[name].validate(el.value));
        }
      });
    });

    // Pre-select service dropdown if passed via query string (?service=Housekeeping)
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam && fields.service?.el) {
      const match = Array.from(fields.service.el.options).find(
        (opt) => opt.value.toLowerCase() === serviceParam.toLowerCase()
      );
      if (match) fields.service.el.value = match.value;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAlert();

      let allValid = true;
      let firstInvalidEl = null;

      Object.keys(fields).forEach((name) => {
        const el = fields[name].el;
        if (!el) return;
        const err = fields[name].validate(el.value);
        const ok = setFieldState(name, err);
        if (!ok) {
          allValid = false;
          if (!firstInvalidEl) firstInvalidEl = el;
        }
      });

      if (!allValid) {
        showAlert(
          "error",
          `<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
           <div><strong>Please check the highlighted fields.</strong> Complete all required details before submitting your inquiry.</div>`
        );
        if (firstInvalidEl) firstInvalidEl.focus();
        return;
      }

      // Honest feedback: form validation succeeded, backend integration pending
      showAlert(
        "info",
        `<i class="fa-solid fa-circle-info" aria-hidden="true"></i>
         <div>
           <strong>Inquiry validated — backend not connected yet.</strong>
           Your message has <em>not</em> been sent online because email/server integration is not yet configured for this static site.
           Please connect this form to your backend or a service like Formspree / EmailJS before launch, or reach out via the WhatsApp button once the official company number is updated.
         </div>`
      );
    });
  }

  /* ------------------------------------------------------------------------
     8. Initialize All Modules on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initScrollUI();
    initNavigation();
    initActiveNav();
    initHeroSlider();
    initScrollReveal();
    initGallery();
    initContactForm();
  });
})();
