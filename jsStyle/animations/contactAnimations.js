
// jsStyle/animations/contactAnimations.js

document.addEventListener("DOMContentLoaded", function () {

    const animation = window.PortfolioAnimations;
    if (!animation) return;

    // HERO
    animation.hero({
        heading: "header .h1-banner, header .h2-banner",
        button: ".BANNER4-BUTTON"
    });

    animation.reveal(".BANNER-DESCRIPTION", {
        trigger: "header",
        direction: "up",
        distance: 20,
        start: "top 85%"
    });

    // CONTACT INFORMATION
    animation.reveal("#contact-texture-left-container", {
        trigger: "#contact-texture-section",
        direction: "left",
        distance: 50
    });

    animation.reveal("#contact-texture-content-left h2", {
        trigger: "#contact-texture-content-left",
        direction: "up",
        distance: 25
    });

    animation.reveal("#contact-texture-content-left-p1", {
        trigger: "#contact-texture-content-left",
        direction: "up",
        distance: 25
    });

    animation.stagger(
        ".contact-texture-icons",
        {
            trigger: "#contact-texture-content-left",
            direction: "up",
            distance: 20,
            amount: 0.15
        }
    );

    // CONTACT FORM
    animation.reveal("#contact-texture-right-container", {
        trigger: "#contact-texture-right-container",
        direction: "right",
        distance: 50
    });

    // MAP
    animation.reveal("#MAP", {
        trigger: "#MAP",
        direction: "up",
        distance: 35
    });

});
