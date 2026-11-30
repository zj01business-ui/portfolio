document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // GSAP INITIALISATION
  // ========================================

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.error("GSAP or ScrollTrigger failed to load.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // ========================================
  // HERO SECTION
  // ========================================

  // Heading and button: animate once on page load
  const heroTimeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  heroTimeline
    .from("header .h1-banner, header .h2-banner", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
    })
    .from(
      ".BANNER1-BUTTON",
      {
        opacity: 0,
        y: 15,
        duration: 0.7,
      },
      "-=0.3",
    );

  // Banner description: repeat on scroll
  gsap.from(".BANNER-DESCRIPTION", {
    scrollTrigger: {
      trigger: ".BANNER-DESCRIPTION",
      start: "top 85%",
      end: "bottom 15%",
      toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: "power3.out",
  });

  // ========================================
  // REUSABLE SCROLL ANIMATION SETTINGS
  // ========================================

  const REPEAT_SETTINGS = {
    toggleActions: "play reverse play reverse",
  };

  // ========================================
  // ABOUT ME SECTION
  // ========================================

  // About Me heading
  gsap.from("#ABOUT-ME-SECTION h2", {
    scrollTrigger: {
      trigger: "#ABOUT-ME-SECTION",
      start: "top 80%",
      ...REPEAT_SETTINGS,
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
  });

  // About Me text
  gsap.from("#ABOUT-ME-SECTION .content", {
    scrollTrigger: {
      trigger: "#ABOUT-ME-INNER-CONTAINER",
      start: "top 80%",
      ...REPEAT_SETTINGS,
    },
    opacity: 0,
    x: -45,
    duration: 1,
    ease: "power3.out",
  });

  // About Me image
  gsap.from(".ABOUT-ME-SECTION-IMG-CONTAINER", {
    scrollTrigger: {
      trigger: "#ABOUT-ME-INNER-CONTAINER",
      start: "top 80%",
      ...REPEAT_SETTINGS,
    },
    opacity: 0,
    x: 45,
    duration: 1,
    ease: "power3.out",
  });

  // ========================================
  // MY SKILLS SECTION
  // ========================================

  gsap.from("#SKILL-OUTER-CONTAINER", {
    scrollTrigger: {
      trigger: "#MY-SKILLS-SECTION",
      start: "top 75%",
      ...REPEAT_SETTINGS,
    },
    opacity: 0,
    y: 45,
    duration: 1,
    ease: "power3.out",
  });

  // ========================================
  // MY SERVICE SECTION
  // ========================================

  gsap.from(".MY-SERVICE-SECTION .grid-item", {
    scrollTrigger: {
      trigger: ".MY-SERVICE-SECTION",
      start: "top 75%",
      ...REPEAT_SETTINGS,
    },
    opacity: 0,
    y: 35,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out",
  });

  // ========================================
  // PROJECT CASE SECTION
  // ========================================

  gsap.from("#MY-PROJECT-CASE-GRID-CONTAINER > div", {
    scrollTrigger: {
      trigger: "#MY-PROJECT-CASE",
      start: "top 75%",
      ...REPEAT_SETTINGS,
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.12,
    ease: "power2.out",
  });

  // ========================================
  // REFRESH SCROLLTRIGGER
  // ========================================

  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });
});
