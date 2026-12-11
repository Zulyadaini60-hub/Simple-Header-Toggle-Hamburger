// Get elements
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const toggleBtn = document.getElementById("toggleBtn");
 
// --- 1. HAMBURGER TOGGLE ---
if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener("click", function () {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburgerBtn.classList.toggle("active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });
}
 
// --- 2. DARK MODE TOGGLE ---
if (toggleBtn) {
  const savedTheme = localStorage.getItem("portfolio-theme");
  const isDark = savedTheme === "dark";

  function applyTheme(darkMode) {
    document.body.classList.toggle("dark", darkMode);
    toggleBtn.classList.toggle("active", darkMode);
    toggleBtn.textContent = darkMode ? "☀️ Light" : "🌙 Dark";
    toggleBtn.setAttribute("aria-label", darkMode ? "Switch to light mode" : "Switch to dark mode");
    toggleBtn.setAttribute("aria-pressed", String(darkMode));
  }

  applyTheme(isDark);
  toggleBtn.addEventListener("click", function () {
    const darkMode = document.body.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
    applyTheme(darkMode);
  });
}
 
// --- 3. CLOSE MOBILE MENU WHEN A LINK IS CLICKED ---
if (hamburgerBtn && mobileMenu) {
  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      hamburgerBtn.classList.remove("active");
      mobileMenu.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// --- 4. CLOSE MOBILE MENU ON WINDOW RESIZE TO DESKTOP ---
if (hamburgerBtn && mobileMenu) {
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      hamburgerBtn.classList.remove("active");
      mobileMenu.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      hamburgerBtn.classList.remove("active");
      mobileMenu.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });
}

 // --- FAB: open/close the floating action button ---     
const fabContainer = document.getElementById('fabContainer');     
const fabMain = document.getElementById('fabMain');

fabMain.addEventListener('click', function(e) {      
 e.stopPropagation();                 // prevent document click from closing immediately 
 fabContainer.classList.toggle('open'); 
 fabMain.classList.toggle('open'); 
}); 

// Close FAB when clicking outside of it 
document.addEventListener('click', function(event) { 
 if (!fabContainer.contains(event.target)) { 
  fabContainer.classList.remove('open'); 
  fabMain.classList.remove('open'); 
 } 
}); 
