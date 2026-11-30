
// jsStyle/animations/aboutAnimations.js

document.addEventListener("DOMContentLoaded", function () {

    const animation = window.PortfolioAnimations;
    if (!animation) return;

    // HERO
    animation.hero({
        heading: "header .h1-banner, header .h2-banner",
        button: ".BANNER2-BUTTON"
    });

    animation.reveal(".BANNER-DESCRIPTION", {
        trigger: "header",
        direction: "up",
        distance: 20,
        start: "top 85%"
    });

    // ABOUT ME SECTION
    animation.reveal("#ABOUT-ME h2", {
        trigger: "#ABOUT-ME-SECTION"
    });

    animation.reveal("#PERSONAL-PHOTO", {
        trigger: "#ABOUT-ME-SECTION",
        direction: "left",
        distance: 45
    });

    animation.reveal("#LONG-PARAGRAPH", {
        trigger: "#ABOUT-ME",
        direction: "right",
        distance: 35
    });

    animation.reveal("#Paragraph-below-Long-paragraph", {
        trigger: "#Paragraph-below-Long-paragraph",
        direction: "up",
        distance: 30
    });

    // EDUCATION AND PROFESSIONAL EXPERIENCE
    animation.stagger(
        ".ABOUT-ME-BOTTOM-description",
        {
            trigger: ".ABOUT-ME-BOTTOM-description",
            direction: "up",
            distance: 30,
            amount: 0.2
        }
    );

    // SKILLS / SERVICE SECTION
    animation.reveal(".my-service h2", {
        trigger: ".my-service"
    });

    animation.stagger(
        "#grid-container > div",
        {
            trigger: "#grid-container",
            direction: "up",
            distance: 40,
            amount: 0.15
        }
    );

});
