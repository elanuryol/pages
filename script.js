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
  
    /* =========================================================
       YETKİNLİK GRAFİĞİ (Şekil 1) — düzenlemek için bu diziyi değiştir
       level: 1 ile 5 arası bir sayı
       ========================================================= */
    var skillsData = [
      { name: "Python", level: 5 },
      { name: "JavaScript", level: 4 },
      { name: "React", level: 4 },
      { name: "SQL", level: 4 },
      { name: "C++", level: 3 },
      { name: "Docker", level: 3 }
    ];
  
    function renderSkillsChart() {
      var svg = document.getElementById("skills-chart");
      if (!svg) return;
  
      var width = 560;
      var rowHeight = 34;
      var topPad = 8;
      var labelWidth = 130;
      var barMaxWidth = 340;
      var maxLevel = 5;
  
      var height = topPad * 2 + skillsData.length * rowHeight;
      svg.setAttribute("viewBox", "0 0 " + width + " " + height);
  
      var svgNS = "http://www.w3.org/2000/svg";
      var accentColors = ["var(--teal)", "var(--red)", "var(--amber)"];
  
      skillsData.forEach(function (skill, i) {
        var y = topPad + i * rowHeight;
        var barWidth = (skill.level / maxLevel) * barMaxWidth;
        var color = accentColors[i % accentColors.length];
  
        // background track
        var track = document.createElementNS(svgNS, "rect");
        track.setAttribute("x", labelWidth);
        track.setAttribute("y", y);
        track.setAttribute("width", barMaxWidth);
        track.setAttribute("height", 14);
        track.setAttribute("rx", 3);
        track.setAttribute("fill", "var(--rule-soft)");
        svg.appendChild(track);
  
        // filled bar
        var bar = document.createElementNS(svgNS, "rect");
        bar.setAttribute("x", labelWidth);
        bar.setAttribute("y", y);
        bar.setAttribute("width", 0);
        bar.setAttribute("height", 14);
        bar.setAttribute("rx", 3);
        bar.setAttribute("fill", color);
        svg.appendChild(bar);
  
        // animate width in
        requestAnimationFrame(function () {
          bar.style.transition = "width 700ms ease " + (i * 70) + "ms";
          bar.setAttribute("width", barWidth);
        });
  
        // label
        var label = document.createElementNS(svgNS, "text");
        label.setAttribute("x", 0);
        label.setAttribute("y", y + 11);
        label.setAttribute("font-family", "IBM Plex Mono, monospace");
        label.setAttribute("font-size", "13");
        label.setAttribute("fill", "var(--ink-muted)");
        label.textContent = skill.name;
        svg.appendChild(label);
  
        // value
        var value = document.createElementNS(svgNS, "text");
        value.setAttribute("x", labelWidth + barMaxWidth + 10);
        value.setAttribute("y", y + 11);
        value.setAttribute("font-family", "IBM Plex Mono, monospace");
        value.setAttribute("font-size", "12");
        value.setAttribute("fill", "var(--ink-dim)");
        value.textContent = skill.level + "/5";
        svg.appendChild(value);
      });
    }
  
    renderSkillsChart();
  })();