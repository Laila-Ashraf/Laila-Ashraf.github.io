(function () {
  "use strict";

  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var drawerThemeBtn = document.getElementById("drawer-theme-toggle");
  var menuToggle = document.getElementById("menu-toggle");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var drawerBackdrop = document.getElementById("drawer-backdrop");
  var drawerClose = document.getElementById("drawer-close");
  var printBtn = document.getElementById("print-cv-btn");
  var toastEl = document.getElementById("toast");
  var yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  function syncThemeLabel() {
    var isDark = root.getAttribute("data-theme") === "dark";
    if (drawerThemeBtn) {
      drawerThemeBtn.textContent = isDark ? "Dark" : "Light";
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function toggleTheme() {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* ignore */
    }
    syncThemeLabel();
  }

  syncThemeLabel();
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  if (drawerThemeBtn) drawerThemeBtn.addEventListener("click", toggleTheme);

  // Mobile slide-over drawer
  function openDrawer() {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    drawerBackdrop.hidden = false;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    drawerBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-link").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  // Print CV
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Skills filter
  var filterButtons = document.querySelectorAll(".filter-btn");
  var skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      skillCards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Projects Deep Dive Modal
  var modal = document.getElementById("project-modal");
  var modalClose = document.getElementById("modal-close");
  var modalDone = document.getElementById("modal-done");
  var modalTabs = document.querySelectorAll(".modal-tab");
  var modalPanels = {
    embedded: document.getElementById("panel-embedded"),
    ema2a: document.getElementById("panel-ema2a"),
  };
  var modalRepoLink = document.getElementById("modal-repo-link");

  function setModalTab(name) {
    modalTabs.forEach(function (tab) {
      var active = tab.getAttribute("data-tab") === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    Object.keys(modalPanels).forEach(function (key) {
      if (modalPanels[key]) {
        modalPanels[key].hidden = key !== name;
      }
    });
    if (modalRepoLink) {
      modalRepoLink.href =
        name === "ema2a"
          ? "https://github.com/Laila-Ashraf/Ema2a_project"
          : "https://github.com/Laila-Ashraf";
      modalRepoLink.textContent =
        name === "ema2a"
          ? "View Ema2a on GitHub \u2192"
          : "View repositories on GitHub \u2192";
    }
  }

  function openModal(tabName) {
    if (!modal) return;
    setModalTab(tabName || "embedded");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-open-modal"));
    });
  });

  modalTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setModalTab(tab.getAttribute("data-tab"));
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalDone) modalDone.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeDrawer();
      closeModal();
    }
  });

  // Toast & Copy
  var toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast("Copied: " + text);
    } catch (e) {
      showToast("Press Ctrl+C to copy");
    }
    document.body.removeChild(area);
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            showToast("Copied: " + text);
          })
          .catch(function () {
            fallbackCopy(text);
          });
      } else {
        fallbackCopy(text);
      }
    });
  });

  // Scroll-spy
  var navLinks = document.querySelectorAll(".nav-desktop a");
  var drawerLinks = document.querySelectorAll(".drawer-link");
  var sections = document.querySelectorAll("main section[id]");

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", id && link.getAttribute("href") === "#" + id);
    });
    drawerLinks.forEach(function (link) {
      link.classList.toggle("is-active", id && link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        if (window.scrollY < 160) {
          setActiveNav("");
          return;
        }
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute("id"));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      spy.observe(section);
    });
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY < 160) setActiveNav("");
      },
      { passive: true }
    );
  }

  // Scroll reveal (never leaves scrolled-past items hidden)
  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && "IntersectionObserver" in window) {
    var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    root.classList.add("js-reveal");

    function revealInOrAboveViewport() {
      var viewBottom = window.innerHeight + 80;
      revealItems.forEach(function (item) {
        if (!item.classList.contains("is-visible")) {
          var rect = item.getBoundingClientRect();
          if (rect.top < viewBottom) {
            item.classList.add("is-visible");
          }
        }
      });
    }

    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    revealInOrAboveViewport();
    window.addEventListener("scroll", revealInOrAboveViewport, { passive: true });
    window.addEventListener("hashchange", revealInOrAboveViewport);
  }
})();
