(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.setAttribute("data-theme", "light");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  const spotlight = document.querySelector(".cursor-spotlight");
  const canUseSpotlight =
    spotlight &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canUseSpotlight) {
    let mouseX = -500;
    let mouseY = -500;
    let spotX = -500;
    let spotY = -500;
    let isVisible = false;
    let rafId = null;

    const interactiveSelector = "a, button, [role='button'], input, textarea, select, .social-card";

    const render = () => {
      spotX += (mouseX - spotX) * 0.14;
      spotY += (mouseY - spotY) * 0.14;

      spotlight.style.transform = `translate3d(${spotX}px, ${spotY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(mouseX - spotX) > 0.2 || Math.abs(mouseY - spotY) > 0.2) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        spotX = mouseX;
        spotY = mouseY;
        isVisible = true;
        spotlight.classList.add("is-visible");
      }
      scheduleRender();
    });

    document.addEventListener("mouseleave", () => {
      isVisible = false;
      spotlight.classList.remove("is-visible");
    });

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        spotlight.classList.add("is-hover");
      }
    });

    document.addEventListener("mouseout", (e) => {
      const fromInteractive = e.target.closest(interactiveSelector);
      const toInteractive = e.relatedTarget && e.relatedTarget.closest(interactiveSelector);
      if (fromInteractive && !toInteractive) {
        spotlight.classList.remove("is-hover");
      }
    });

    window.addEventListener("mousedown", () => {
      spotlight.classList.add("is-active");
    });

    window.addEventListener("mouseup", () => {
      spotlight.classList.remove("is-active");
    });
  }
})();
