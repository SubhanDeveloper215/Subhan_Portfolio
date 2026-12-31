import { useSyncExternalStore } from "react";
import { MOTION_OK } from "./gsap.js";

// index.html sets data-theme before the first paint: the saved choice, or the system setting.
const html = document.documentElement;
const listeners = new Set();
let fading;

export const getTheme = () => html.dataset.theme;

export const onThemeChange = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useTheme = () => useSyncExternalStore(onThemeChange, getTheme);

// Day turns into night in the scene, and the page colours cross-fade along with it.
export const toggleTheme = () => {
  const next = getTheme() === "dark" ? "light" : "dark";
  if (window.matchMedia(MOTION_OK).matches) {
    html.classList.add("is-fading");
    clearTimeout(fading);
    fading = setTimeout(() => html.classList.remove("is-fading"), 1100);
  }
  html.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is closed
  }
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", next === "dark" ? "#07101c" : "#e9f1f4");
  listeners.forEach((listener) => listener());
};
