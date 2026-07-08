(function () {
    "use strict";
  
    /* =========================================================
       TEMA (dark / light) — localStorage'da saklanır
       ========================================================= */
    var html = document.documentElement;
    var toggleBtn = document.getElementById("theme-toggle");
    var statusTheme = document.getElementById("status-theme");
    var STORAGE_KEY = "portfolyo-tema";
  
    function applyTheme(theme) {
      html.setAttribute("data-theme", theme);
      toggleBtn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      if (statusTheme) {
        statusTheme.textContent = "Tema: " + (theme === "light" ? "açık" : "koyu");
      }
    }
  
    function getPreferredTheme() {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
  
    applyTheme(getPreferredTheme());
  
    toggleBtn.addEventListener("click", function () {
      var current = html.getAttribute("data-theme");
      var next = current === "light" ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  
    /* =========================================================
       SCROLL REVEAL — bölümler görünür olunca fade-in
       ========================================================= */
    var revealEls = document.querySelectorAll(".reveal");
  
    if ("IntersectionObserver" in window && revealEls.length) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
  
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      // IntersectionObserver desteklenmiyorsa, doğrudan göster
      revealEls.forEach(function (el) {
        el.classList.add("in-view");
      });
    }
  
    /* =========================================================
       SCROLLSPY — aktif bölüme göre üstteki sekmeyi vurgula
       ========================================================= */
    var sections = document.querySelectorAll("main .pane[id]");
    var tabs = document.querySelectorAll(".tab");
    var statusSection = document.getElementById("status-section");
    var filenames = {
      about: "about.md",
      education: "education.json",
      projects: "projects.js",
      skills: "skills.css",
      contact: "contact.sh"
    };
  
    function setActiveTab(id) {
      tabs.forEach(function (tab) {
        var isActive = tab.getAttribute("data-section") === id;
        tab.classList.toggle("active", isActive);
      });
      if (statusSection && filenames[id]) {
        statusSection.textContent = filenames[id];
      }
    }
  
    if ("IntersectionObserver" in window && sections.length) {
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveTab(entry.target.id);
            }
          });
        },
        { threshold: 0, rootMargin: "-40% 0px -55% 0px" }
      );
  
      sections.forEach(function (section) {
        spyObserver.observe(section);
      });
    }
  })();