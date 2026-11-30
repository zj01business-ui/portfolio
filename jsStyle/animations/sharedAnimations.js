
// jsStyle/animations/sharedAnimations.js

(function () {
    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        console.error("GSAP or ScrollTrigger failed to load.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function init() {
        if (prefersReducedMotion) {
            return;
        }

        // Refresh trigger positions after images and page assets load.
        window.addEventListener("load", function () {
            ScrollTrigger.refresh();
        });
    }

    // Page-load animation.
    function hero(elements) {
        const timeline = gsap.timeline({
            defaults: {
                ease: "power3.out"
            }
        });

        if (elements.heading) {
            timeline.from(elements.heading, {
                opacity: 0,
                y: 30,
                duration: 0.9,
                stagger: 0.15
            });
        }

        if (elements.description) {
            timeline.from(elements.description, {
                opacity: 0,
                y: 20,
                duration: 0.8
            }, "-=0.3");
        }

        if (elements.button) {
            timeline.from(elements.button, {
                opacity: 0,
                y: 15,
                duration: 0.7
            }, "-=0.3");
        }

        return timeline;
    }

    // Reusable scroll reveal.
    function reveal(target, options = {}) {
        if (!document.querySelector(target)) return;

        const {
            trigger = target,
            direction = "up",
            distance = 35,
            duration = 0.9,
            start = "top 80%",
            delay = 0
        } = options;

        const movement = {
            x: 0,
            y: 0
        };

        if (direction === "up") movement.y = distance;
        if (direction === "down") movement.y = -distance;
        if (direction === "left") movement.x = distance;
        if (direction === "right") movement.x = -distance;

        gsap.from(target, {
            opacity: 0,
            ...movement,
            duration,
            delay,
            ease: "power3.out",

            scrollTrigger: {
                trigger,
                start,
                toggleActions: "play reverse play reverse"
            }
        });
    }

    // Reusable staggered scroll reveal.
    function stagger(target, options = {}) {
        if (!document.querySelector(target)) return;

        const {
            trigger = target,
            direction = "up",
            distance = 35,
            duration = 0.8,
            start = "top 80%",
            amount = 0.15
        } = options;

        const movement = {
            x: 0,
            y: 0
        };

        if (direction === "up") movement.y = distance;
        if (direction === "down") movement.y = -distance;
        if (direction === "left") movement.x = distance;
        if (direction === "right") movement.x = -distance;

        gsap.from(target, {
            opacity: 0,
            ...movement,
            duration,
            stagger: amount,
            ease: "power2.out",

            scrollTrigger: {
                trigger,
                start,
                toggleActions: "play reverse play reverse"
            }
        });
    }

    window.PortfolioAnimations = {
        init,
        hero,
        reveal,
        stagger
    };

    init();
})();
