
// jsStyle/animations/homeAnimations.js

document.addEventListener("DOMContentLoaded", function () {

    const animation = window.PortfolioAnimations;
    if (!animation) return;

    // HERO
    animation.hero({
        heading: "header .h1-banner, header .h2-banner",
        button: ".BANNER1-BUTTON"
    });

    animation.reveal(".BANNER-DESCRIPTION", {
        trigger: "header",
        direction: "up",
        distance: 20,
        start: "top 85%"
    });

    // ABOUT ME
    animation.reveal("#ABOUT-ME-SECTION-h2", {
        trigger: "#ABOUT-ME-SECTION"
    });

    animation.reveal("#ABOUT-ME-INNER-CONTAINER .content", {
        trigger: "#ABOUT-ME-INNER-CONTAINER",
        direction: "left",
        distance: 45
    });

    animation.reveal(".ABOUT-ME-SECTION-IMG-CONTAINER", {
        trigger: "#ABOUT-ME-INNER-CONTAINER",
        direction: "right",
        distance: 45
    });

    // MY SKILLS
    animation.reveal("#MY-SKILLS-SECTION h2", {
        trigger: "#MY-SKILLS-SECTION"
    });

    animation.reveal("#SKILL-OUTER-CONTAINER", {
        trigger: "#SKILL-OUTER-CONTAINER",
        direction: "up",
        distance: 45
    });

    // MY SERVICES
    animation.stagger(
        "#MY-SERVICE-GRID-CONTAINER .grid-item",
        {
            trigger: "#MY-SERVICE-GRID-CONTAINER",
            direction: "up",
            distance: 35,
            amount: 0.15
        }
    );

    // PROJECTS
    animation.reveal("#MY-PROJECT-CASE h2", {
        trigger: "#MY-PROJECT-CASE"
    });

    animation.stagger(
        "#MY-PROJECT-CASE-GRID-CONTAINER > div",
        {
            trigger: "#MY-PROJECT-CASE-GRID-CONTAINER",
            direction: "up",
            distance: 40,
            amount: 0.12
        }
    );

    // PROJECT BUTTON
    animation.reveal(".MY-PROJECT-CASE-BUTTON", {
        trigger: ".MY-PROJECT-CASE-BUTTON",
        direction: "up"
    });

});
