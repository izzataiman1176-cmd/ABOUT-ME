document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle?.addEventListener("click", () => nav?.classList.toggle("open"));
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  // Scroll progress indicator
  const progress = document.getElementById("scrollProgress");
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
  }
  window.addEventListener("scroll", updateProgress);
  updateProgress();

  // Reveal elements when they enter the screen
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("visible"));



  // Home Page automatic slideshow
  const slides = [...document.querySelectorAll(".slide")];
  const placeholder = document.getElementById("photoPlaceholder");
  if (slides.length) {
    let current = 0;
    let loaded = 0;
    slides.forEach(slide => {
      slide.addEventListener("load", () => { loaded++; if (placeholder) placeholder.style.display = "none"; });
      slide.addEventListener("error", () => { slide.style.display = "none"; });
    });
    setInterval(() => {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 5000);
  }

  // Optional loader only if an element with id="loader" is added later
  const loader = document.getElementById("loader");
  if (loader) window.addEventListener("load", () => setTimeout(() => loader.classList.add("done"), 300));

  // Live Malaysia clock (GMT+8), shown in the header on every page.
  const clock = document.getElementById("liveClock");
  function updateClock() {
    if (!clock) return;
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-MY", {
      timeZone: "Asia/Kuala_Lumpur", day: "2-digit", month: "short", year: "numeric"
    }).format(now);
    const time = new Intl.DateTimeFormat("en-MY", {
      timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit",
      second: "2-digit", hour12: false
    }).format(now);
    clock.textContent = `${date} · ${time} MYT`;
  }
  updateClock();
  setInterval(updateClock, 1000);


  // Dark mode: remember the visitor's choice across all portfolio pages.
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.querySelector(".theme-label");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
    if (themeLabel) themeLabel.textContent = isDark ? "LIGHT" : "DARK";
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("izzatPortfolioTheme") || "light"; } catch (error) {}
  applyTheme(savedTheme === "dark");

  themeToggle?.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);
    try { localStorage.setItem("izzatPortfolioTheme", isDark ? "dark" : "light"); } catch (error) {}
  });

});
