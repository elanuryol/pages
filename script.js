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
      toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      if (statusTheme) {
        statusTheme.textContent = "Tema: " + (theme === "dark" ? "koyu" : "açık");
      }
    }
  
    function getPreferredTheme() {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
  
    applyTheme(getPreferredTheme());
  
    toggleBtn.addEventListener("click", function () {
      var current = html.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  
    /* =========================================================
       SCROLL REVEAL — bölümler ve kenar kartları görünür olunca fade-in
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
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
  
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in-view"); });
    }
  })();