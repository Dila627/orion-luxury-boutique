"use strict";

(function () {
  function debounce(callback, wait) {
    let timeoutId = null;
    return function debounced(...args) {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => callback.apply(this, args), wait);
    };
  }

  function initHeader() {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector("[data-menu-toggle]");
    const panel = document.querySelector("[data-menu-panel]");

    const updateHeader = debounce(() => {
      if (!header) return;
      header.classList.toggle("header--scrolled", window.scrollY > 50);
    }, 50);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    if (toggle && panel) {
      toggle.addEventListener("click", () => {
        const isOpen = panel.classList.toggle("is-open");
        document.body.classList.toggle("menu-open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      panel.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          panel.classList.remove("is-open");
          document.body.classList.remove("menu-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach((item) => observer.observe(item));
  }

  function initParallax() {
    const parallaxItems = document.querySelectorAll("[data-parallax]");
    if (!parallaxItems.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = debounce(() => {
      parallaxItems.forEach((item) => {
        const speed = 0.12;
        const y = Math.round(window.scrollY * speed);
        item.style.setProperty("--parallax-y", `${y}px`);
      });
    }, 16);

    window.addEventListener("scroll", update, { passive: true });
  }

  function initParticles() {
    const canvas = document.querySelector("[data-particle-canvas]");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = canvas.getContext("2d");
    const particles = [];
    const count = 60;
    const maxDistance = 120;
    let animationFrame = null;

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.floor(canvas.offsetWidth * ratio);
      canvas.height = Math.floor(canvas.offsetHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function createParticles() {
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          radius: Math.random() * 1.8 + 0.8
        });
      }
    }

    function draw() {
      context.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x <= 0 || particle.x >= canvas.offsetWidth) particle.vx *= -1;
        if (particle.y <= 0 || particle.y >= canvas.offsetHeight) particle.vy *= -1;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(201, 168, 76, 0.5)";
        context.fill();
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            context.beginPath();
            context.moveTo(particles[i].x, particles[i].y);
            context.lineTo(particles[j].x, particles[j].y);
            context.strokeStyle = `rgba(201, 168, 76, ${0.4 * (1 - distance / maxDistance)})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }

      animationFrame = window.requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener("resize", debounce(() => {
      window.cancelAnimationFrame(animationFrame);
      resize();
      createParticles();
      draw();
    }, 150));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initReveal();
    initParallax();
    initParticles();
  });

  window.ORION_UTILS = { debounce };
})();
