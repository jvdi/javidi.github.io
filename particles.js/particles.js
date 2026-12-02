const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof window.particlesJS === "function" && !prefersReducedMotion) {
  window.particlesJS("particles-js", {
    particles: {
      number: { value: 72, density: { enable: true, value_area: 900 } },
      color: { value: "#8ebdf5" },
      shape: { type: "circle" },
      opacity: { value: 0.75, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 160,
        color: "#8ebdf5",
        opacity: 0.35,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.9,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: false },
        onclick: { enable: false },
        resize: true
      }
    },
    retina_detect: true
  });
}