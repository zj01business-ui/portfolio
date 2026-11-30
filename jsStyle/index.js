// C:\Users\coolr\Desktop\L1_230107R_KOH_ZI_JIE_Project\L1_230107R_KOH_ZI_JIE_Project\jsStyle\index.js

document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // CONFIGURATION
  // ========================================

  const SLIDE_INTERVAL = 3000;
  const RESUME_DELAY = 5000;

  let pauseUntil = 0;

  function isPaused() {
    return document.hidden || Date.now() < pauseUntil;
  }

  function pauseSlideshow() {
    pauseUntil = Date.now() + RESUME_DELAY;
  }

  // ========================================
  // SKILL DATA
  // ========================================

  const skillSets = {
    "FULLSTACK-SKILLS": [
      ["react.svg", "React"],
      ["angular.svg", "Angular"],
      ["vue.svg", "Vue"],
      ["javascript.svg", "JavaScript"],
      ["typescript.svg", "TypeScript"],
      ["nodejs.svg", "Node.js"],
      ["swift.svg", "Swift"],
      ["php.svg", "PHP"],
      ["csharp.svg", "C#"],
      ["c.svg", "C++"],
    ],

    "INFRASTRUCTURE-SKILLS": [
      ["git.svg", "Git"],
      ["docker.svg", "Docker"],
      ["kubernetes.svg", "Kubernetes"],
      ["jenkins.svg", "Jenkins"],
      ["aws.svg", "AWS"],
      ["argocd.svg", "Argo CD"],
      ["go.svg", "Go"],
    ],

    "AI-SKILLS": [
      ["python.svg", "Python"],
      ["pytorch.svg", "PyTorch"],
      ["tensorflow.svg", "TensorFlow"],
      ["huggingface.svg", "Hugging Face"],
      ["vllm.svg", "vLLM"],
      ["cuda.svg", "CUDA"],
      ["mlflow.svg", "MLflow"],
      ["kubeflow.svg", "Kubeflow"],
    ],

    "DATABASE-SKILLS": [
      ["mysql.svg", "MySQL"],
      ["postgresql.svg", "PostgreSQL"],
      ["mongodb.svg", "MongoDB"],
    ],
  };

  // ========================================
  // GENERATE SKILL LOGOS
  // ========================================

  Object.entries(skillSets).forEach(([containerId, skills]) => {
    const track = document.getElementById(containerId);

    if (!track) {
      console.warn(`Skill track not found: ${containerId}`);
      return;
    }

    track.innerHTML = skills
      .map(
        (skill) => `
            <div class="SKILL-ITEM">
                <img
                    src="Assets/${skill[0]}"
                    alt="${skill[1]}"
                    title="${skill[1]}"
                >
                <p>${skill[1]}</p>
            </div>
        `,
      )
      .join("");
  });

  // ========================================
  // DYNAMIC ARROW VISIBILITY
  // ========================================

  function updateArrows(element, left, right) {
    if (!element || !left || !right) return;

    const maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);

    const hasOverflow = maxScroll > 2;

    left.classList.toggle(
      "is-unavailable",
      !hasOverflow || element.scrollLeft <= 2,
    );

    right.classList.toggle(
      "is-unavailable",
      !hasOverflow || element.scrollLeft >= maxScroll - 2,
    );
  }

  // ========================================
  // INNER SKILL LOGO SLIDESHOW
  // ========================================

  function createSkillSlideshow(track, left, right) {
    if (!track || !left || !right) return;

    function getMaxScroll() {
      return Math.max(0, track.scrollWidth - track.clientWidth);
    }

    function update() {
      updateArrows(track, left, right);
    }

    // Move skill logos

    function move(direction, manual = false) {
      const maxScroll = getMaxScroll();

      if (maxScroll <= 2) {
        update();
        return;
      }

      if (manual) {
        pauseSlideshow();
      }

      const current = track.scrollLeft;

      const step = Math.max(180, track.clientWidth * 0.75);

      let target;

      if (direction > 0) {
        // Return to the beginning at the end

        target =
          current >= maxScroll - 5 ? 0 : Math.min(current + step, maxScroll);
      } else {
        // Return to the end at the beginning

        target = current <= 5 ? maxScroll : Math.max(current - step, 0);
      }

      track.scrollTo({
        left: target,
        behavior: "smooth",
      });
    }

    // Manual arrow controls

    left.addEventListener("click", () => {
      move(-1, true);
    });

    right.addEventListener("click", () => {
      move(1, true);
    });

    // Update arrows during scrolling

    track.addEventListener("scroll", update);

    // Automatic movement every 3 seconds

    const timer = setInterval(() => {
      if (isPaused()) return;

      move(1);
    }, SLIDE_INTERVAL);

    update();

    return {
      move,
      update,
      timer,
    };
  }

  // ========================================
  // INITIALISE INNER SKILL SLIDESHOWS
  // ========================================

  document.querySelectorAll(".SKILL-PANEL-NAVIGATION").forEach((nav) => {
    const track = nav.querySelector(".SKILL-TRACK");

    const arrows = nav.querySelectorAll(".SKILL-ARROW");

    if (!track || arrows.length < 2) {
      console.warn("Skill slideshow elements not found:", nav);
      return;
    }

    const left = arrows[0];
    const right = arrows[1];

    createSkillSlideshow(track, left, right);
  });

  // ========================================
  // OUTER CATEGORY NAVIGATION
  // MANUAL ONLY - NO AUTOPLAY
  // ========================================

  const viewport = document.getElementById("SKILL-SLIDESHOW-VIEWPORT");

  const panelContainer = document.getElementById("SKILL-PANEL-CONTAINER");

  const previous = document.getElementById("SKILL-PREV");

  const next = document.getElementById("SKILL-NEXT");

  if (viewport && panelContainer && previous && next) {
    function getCategoryStep() {
      const panel = panelContainer.querySelector(".SKILL-PANEL");

      if (!panel) return 0;

      const styles = window.getComputedStyle(panelContainer);

      const gap = parseFloat(styles.columnGap) || 0;

      return panel.getBoundingClientRect().width + gap;
    }

    function updateCategoryArrows() {
      updateArrows(viewport, previous, next);
    }

    function moveCategory(direction) {
      const maxScroll = Math.max(
        0,
        viewport.scrollWidth - viewport.clientWidth,
      );

      if (maxScroll <= 2) {
        updateCategoryArrows();
        return;
      }

      const step = getCategoryStep();

      if (step <= 0) return;

      const current = viewport.scrollLeft;

      let target;

      if (direction > 0) {
        target = Math.min(current + step, maxScroll);
      } else {
        target = Math.max(current - step, 0);
      }

      viewport.scrollTo({
        left: target,
        behavior: "smooth",
      });
    }

    // Previous category

    previous.addEventListener("click", () => {
      moveCategory(-1);
    });

    // Next category

    next.addEventListener("click", () => {
      moveCategory(1);
    });

    // Update category arrows

    viewport.addEventListener("scroll", updateCategoryArrows);

    updateCategoryArrows();
  } else {
    console.error("Category navigation elements could not be found.");
  }

  // ========================================
  // RESPONSIVE RECALCULATION
  // ========================================

  window.addEventListener("resize", () => {
    // Update inner skill arrows

    document.querySelectorAll(".SKILL-PANEL-NAVIGATION").forEach((nav) => {
      const track = nav.querySelector(".SKILL-TRACK");

      const arrows = nav.querySelectorAll(".SKILL-ARROW");

      if (track && arrows.length >= 2) {
        updateArrows(track, arrows[0], arrows[1]);
      }
    });

    // Update outer category arrows

    if (viewport && previous && next) {
      updateArrows(viewport, previous, next);
    }
  });
});
