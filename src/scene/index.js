import { gsap, MOTION_OK } from "../lib/gsap.js";
import { getTheme, onThemeChange } from "../lib/theme.js";
import { createLand } from "./land.js";
import { createSky } from "./sky.js";

// How much of the sky shows behind the reading sections, between the first and the last screen
const QUIET = 0.16;

// Runs both canvases: the fixed sky behind the page, and the land inside the hero.
export function createWorld(skyCanvas, landCanvas) {
  const animate = window.matchMedia(MOTION_OK).matches;
  const sky = createSky(skyCanvas);
  const land = createLand(landCanvas);
  const state = { night: getTheme() === "dark" ? 1 : 0, rise: animate ? 0 : 1 };
  const lean = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let frame = 0;

  const render = (time) => {
    const view = window.innerHeight;
    const travel = window.scrollY / view;
    const left = (document.documentElement.scrollHeight - view - window.scrollY) / view;
    const show = Math.max(QUIET, 1 - Math.max(0, travel - 0.35) * 1.5, 1 - Math.max(0, left - 0.15) * 1.6);

    lean.x += (target.x - lean.x) * 0.04;
    lean.y += (target.y - lean.y) * 0.04;
    if (travel < 1.05) land.render(time, state.night, state.rise, Math.min(1, travel), lean);
    // Between the two open scenes the sky is nearly still, so a third of the frames is enough
    if (show > 0.3 || frame % 3 === 0) sky.render(time, state.night, Math.min(1, show));
    frame++;
  };
  const renderStill = () => {
    frame = 0;
    render(12);
  };

  const resize = () => {
    sky.resize(window.innerWidth, skyCanvas.clientHeight);
    land.resize(landCanvas.clientWidth, landCanvas.clientHeight);
    renderStill();
  };
  const onPointerMove = (event) => {
    if (event.pointerType === "touch") return;
    target.x = (event.clientX / window.innerWidth - 0.5) * 2;
    target.y = (event.clientY / window.innerHeight - 0.5) * 2;
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(landCanvas);
  const stopTheme = onThemeChange(() => {
    const night = getTheme() === "dark" ? 1 : 0;
    if (animate) return gsap.to(state, { night, duration: 1.6, ease: "power2.inOut", overwrite: "auto" });
    state.night = night;
    renderStill();
  });

  if (animate) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    gsap.ticker.add(render);
    gsap.to(state, { rise: 1, duration: 2.2, ease: "power3.out" });
  } else {
    window.addEventListener("scroll", renderStill, { passive: true });
  }

  return () => {
    gsap.ticker.remove(render);
    gsap.killTweensOf(state);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", renderStill);
    stopTheme();
    sizes.disconnect();
    sky.dispose();
    land.dispose();
  };
}
