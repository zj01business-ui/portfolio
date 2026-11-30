// ========================================
// NAVBAR COMPONENT
// ========================================

fetch("components/navbar.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to load navbar");
        }

        return response.text();
    })
    .then(data => {

        const navbarContainer = document.getElementById("navbar");

        if (navbarContainer) {

            navbarContainer.innerHTML = data;

            // Initialise navbar scroll animation
            initNavbarScroll();

        }

    })
    .catch(error => console.error("Navbar error:", error));


// ========================================
// NAVBAR SHRINK ON SCROLL
// ========================================

function initNavbarScroll() {

    const navbar = document.querySelector(".MAIN-MENU");

    if (!navbar) {
        return;
    }

    const SCROLL_THRESHOLD = 80;

    function updateNavbar() {

        if (window.scrollY > SCROLL_THRESHOLD) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }

    }

    // Check current scroll position
    updateNavbar();

    // Listen for scrolling
    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

}