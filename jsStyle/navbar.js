document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // LOAD NAVBAR COMPONENT
  // ========================================

  const navbarContainer = document.getElementById("navbar");

  if (!navbarContainer) {
    console.error("Navbar placeholder #navbar not found.");
    return;
  }

  fetch("../components/navbar.html")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load navbar: ${response.status}`);
      }

      return response.text();
    })
    .then((data) => {
      navbarContainer.innerHTML = data;

      initNavbarScroll();
    })
    .catch((error) => {
      console.error("Navbar loading error:", error);
    });

  // ========================================
  // NAVBAR SHRINK ON SCROLL
  // ========================================

  function initNavbarScroll() {
    const navbar = document.querySelector(".MAIN-MENU");

    if (!navbar) {
      console.error("MAIN-MENU element not found.");
      return;
    }

    const SCROLL_THRESHOLD = 80;

    function updateNavbar() {
      navbar.classList.toggle(
        "navbar-scrolled",
        window.scrollY > SCROLL_THRESHOLD,
      );
    }

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
      passive: true,
    });
  }
});
