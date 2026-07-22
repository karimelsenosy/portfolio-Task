document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  initScrollSpy();
  initPortfolioFilter();
  initTestimonialsCarousel();
  initScrollToTop();
  initSettingsSidebar();
});

  //  ====> Dark & Light Theme Toggle <=======

function initThemeToggle() {
  var html = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle-button");
  if (!themeBtn) return;

  var savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    html.classList.remove("dark");
  } else if (savedTheme === "dark") {
    html.classList.add("dark");
  }

  updateThemeAria();

  themeBtn.addEventListener("click", function () {
    html.classList.toggle("dark");
    var isDark = html.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeAria();
  });

  function updateThemeAria() {
    var isDark = html.classList.contains("dark");
    themeBtn.setAttribute("aria-pressed", String(isDark));
  }
}

  //  ========>  Scroll Spy <=========

function initScrollSpy() {
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !navLinks.length) return;

  var header = document.getElementById("header");
  var headerHeight = header ? header.offsetHeight : 80;

  function setActiveLink(id) {
    for (var i = 0; i < navLinks.length; i++) {
      var isActive = navLinks[i].getAttribute("href") === "#" + id;
      navLinks[i].classList.toggle("active", isActive);
    }
  }

  var observerOptions = {
    root: null,
    rootMargin: "-" + (headerHeight + 10) + "px 0px -55% 0px",
    threshold: 0,
  };

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        setActiveLink(entries[i].target.id);
      }
    }
  }, observerOptions);

  for (var s = 0; s < sections.length; s++) {
    observer.observe(sections[s]);
  }

  setActiveLink(sections[0].id);
}

function initPortfolioFilter() {
  var filterButtons = document.querySelectorAll(".portfolio-filter");
  var portfolioItems = document.querySelectorAll(".portfolio-item");
  if (!filterButtons.length || !portfolioItems.length) return;

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function (e) {
      var btn = e.currentTarget;
      var filter = btn.dataset.filter;
      var j;

      for (j = 0; j < filterButtons.length; j++) {
        var b = filterButtons[j];
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
        b.classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        b.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
          "border",
          "border-slate-300",
          "dark:border-slate-700"
        );
      }

      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      btn.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700"
      );
      btn.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");

      for (j = 0; j < portfolioItems.length; j++) {
        var item = portfolioItems[j];
        var matches = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden", !matches);
      }
    });
  }
}

// ======> Testimonials Carousel <======

function initTestimonialsCarousel() {
  var carousel = document.getElementById("testimonials-carousel");
  var prevBtn = document.getElementById("prev-testimonial");
  var nextBtn = document.getElementById("next-testimonial");
  var indicators = document.querySelectorAll(".carousel-indicator");

  if (!carousel || !prevBtn || !nextBtn) return;

  var currentIndex = 0;

  function getItemsPerView() {
    if (window.innerWidth >= 1024) return 3; 
    if (window.innerWidth >= 640) return 2;  
    return 1; 
  }

  function updateCarousel() {
    var itemsPerView = getItemsPerView();
    var totalItems = document.querySelectorAll(".testimonial-card").length;
    var maxIndex = Math.max(0, totalItems - itemsPerView);

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    var percentage = (currentIndex * 100) / itemsPerView;
    carousel.style.transform = "translateX(" + percentage + "%)";

    for (var i = 0; i < indicators.length; i++) {
      if (i === currentIndex) {
        indicators[i].classList.add("bg-accent");
        indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      } else {
        indicators[i].classList.remove("bg-accent");
        indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      }
    }
  }

  nextBtn.addEventListener("click", function () {
    currentIndex++;
    updateCarousel();
  });

  prevBtn.addEventListener("click", function () {
    currentIndex--;
    updateCarousel();
  });

  for (var ind = 0; ind < indicators.length; ind++) {
    indicators[ind].addEventListener("click", function (e) {
      currentIndex = parseInt(e.currentTarget.getAttribute("data-index"));
      updateCarousel();
    });
  }

  window.addEventListener("resize", updateCarousel);

  updateCarousel();
}

  // ======>  Scroll To Top Button  <======

function initScrollToTop() {
  var scrollBtn = document.getElementById("scroll-to-top");
  if (!scrollBtn) return;

  function toggleVisibility() {
    var shouldShow = window.scrollY > 400;
    scrollBtn.classList.toggle("opacity-0", !shouldShow);
    scrollBtn.classList.toggle("invisible", !shouldShow);
  }

  window.addEventListener("scroll", toggleVisibility);
  toggleVisibility();

  scrollBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

  // ========> Settings Sidebar <==========

function initSettingsSidebar() {
  var toggleBtn = document.getElementById("settings-toggle");
  var closeBtn = document.getElementById("close-settings");
  var sidebar = document.getElementById("settings-sidebar");
  var resetBtn = document.getElementById("reset-settings");
  var fontOptions = document.querySelectorAll(".font-option");
  var colorsGrid = document.getElementById("theme-colors-grid");

  if (!sidebar) return;

  var THEME_COLORS = [
    { key: "blue", label: "أزرق", primary: "#0ea5e9", secondary: "#3b82f6", accent: "#06b6d4" },
    { key: "green", label: "أخضر", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { key: "coral", label: "مرجاني", primary: "#f43f5e", secondary: "#fb923c", accent: "#f97316" },
    { key: "purple", label: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { key: "orange", label: "برتقالي", primary: "#f97316", secondary: "#fb923c", accent: "#fbbf24" },
    { key: "red", label: "أحمر", primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" }
  ];

  var DEFAULT_FONT = "tajawal";
  var DEFAULT_COLOR = "purple";

  function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    sidebar.setAttribute("aria-hidden", "false");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    sidebar.setAttribute("aria-hidden", "true");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var isOpen = !sidebar.classList.contains("translate-x-full");
      if (isOpen) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !sidebar.classList.contains("translate-x-full")) {
      closeSidebar();
    }
  });

  document.addEventListener("click", function (e) {
    var isOpen = !sidebar.classList.contains("translate-x-full");
    if (!isOpen) return;
    var clickedInsideSidebar = sidebar.contains(e.target);
    var clickedToggle = toggleBtn && toggleBtn.contains(e.target);
    if (!clickedInsideSidebar && !clickedToggle) closeSidebar();
  });

  function applyFont(fontKey) {
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add("font-" + fontKey);

    for (var i = 0; i < fontOptions.length; i++) {
      var btn = fontOptions[i];
      var isActive = btn.dataset.font === fontKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", String(isActive));
    }
  }

  for (var f = 0; f < fontOptions.length; f++) {
    fontOptions[f].addEventListener("click", function (e) {
      var fontKey = e.currentTarget.dataset.font;
      applyFont(fontKey);
      localStorage.setItem("site-font", fontKey);
    });
  }

  function findTheme(colorKey) {
    for (var i = 0; i < THEME_COLORS.length; i++) {
      if (THEME_COLORS[i].key === colorKey) return THEME_COLORS[i];
    }
    return null;
  }

  function applyColorTheme(colorKey) {
    var theme = findTheme(colorKey) || findTheme(DEFAULT_COLOR);
    var root = document.documentElement;
    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-accent", theme.accent);

    var swatches = document.querySelectorAll(".theme-color-option");
    for (var i = 0; i < swatches.length; i++) {
      var swatch = swatches[i];
      var isActive = swatch.dataset.color === theme.key;
      swatch.classList.toggle("active", isActive);
      swatch.setAttribute("aria-checked", String(isActive));
    }
  }

  function buildColorSwatches() {
    if (!colorsGrid) return;
    colorsGrid.innerHTML = "";

    for (var i = 0; i < THEME_COLORS.length; i++) {
      var theme = THEME_COLORS[i];
      var swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "theme-color-option w-full rounded-full cursor-pointer";
      swatch.style.background = "linear-gradient(135deg, " + theme.primary + ", " + theme.accent + ")";
      swatch.dataset.color = theme.key;
      swatch.setAttribute("role", "radio");
      swatch.setAttribute("aria-checked", "false");
      swatch.setAttribute("aria-label", theme.label);

      swatch.addEventListener("click", function (e) {
        var colorKey = e.currentTarget.dataset.color;
        applyColorTheme(colorKey);
        localStorage.setItem("site-color-theme", colorKey);
      });

      colorsGrid.appendChild(swatch);
    }
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      applyFont(DEFAULT_FONT);
      applyColorTheme(DEFAULT_COLOR);
      localStorage.removeItem("site-font");
      localStorage.removeItem("site-color-theme");
    });
  }

  buildColorSwatches();

  var savedFont = localStorage.getItem("site-font") || DEFAULT_FONT;
  applyFont(savedFont);

  var savedColor = localStorage.getItem("site-color-theme") || DEFAULT_COLOR;
  applyColorTheme(savedColor);
}