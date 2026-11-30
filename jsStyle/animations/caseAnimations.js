
// jsStyle/animations/caseAnimations.js

document.addEventListener("DOMContentLoaded", function () {

    const animation = window.PortfolioAnimations;
    if (!animation) return;

    // HERO
    animation.hero({
        heading: "header .h1-banner, header .h2-banner",
        button: ".BANNER3-BUTTON"
    });

    animation.reveal("#BANNER-DESCRIPTION", {
        trigger: "header",
        direction: "up",
        distance: 20,
        start: "top 85%"
    });

    // SEARCH / PROJECT FILTER FORM
    animation.reveal("#form-title", {
        trigger: ".banner-form",
        direction: "up"
    });

    animation.reveal("#banner-form-container", {
        trigger: ".banner-form",
        direction: "up",
        distance: 30
    });

    animation.stagger(
        ".three-icons-container-form-items",
        {
            trigger: ".three-icons-container-form",
            direction: "up",
            distance: 20,
            amount: 0.15
        }
    );

    // PROJECT SECTION
    animation.reveal(".PROJECT-CASE-SECTION h2", {
        trigger: ".PROJECT-CASE-SECTION"
    });

    animation.reveal("#CASE-TEXTURE", {
        trigger: "#PROJECT-CASE-CONTAINER",
        direction: "up",
        distance: 20
    });

    // Project cards only.
    // The popup container is not included.
    animation.stagger(
        '#PROJECT-CASE-CONTAINER > div[id^="CASE"]',
        {
            trigger: "#PROJECT-CASE-CONTAINER",
            direction: "up",
            distance: 40,
            amount: 0.12
        }
    );

});
