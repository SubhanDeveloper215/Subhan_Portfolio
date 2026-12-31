import { useEffect } from "react";

// Starts the 3D scene. Three.js is loaded on demand so the text paints first.
export default function World() {
  useEffect(() => {
    let cancelled = false;
    let dispose;
    const sky = document.querySelector(".sky");
    const land = document.querySelector(".hero__land");

    import("../scene/index.js")
      .then(({ createWorld }) => {
        if (cancelled) return;
        dispose = createWorld(sky, land);
        document.documentElement.classList.add("has-scene");
      })
      .catch((error) => {
        // No WebGL: the page still works on its plain background
        console.warn("3D scene unavailable:", error.message);
      });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <canvas className="sky" aria-hidden="true" />;
}
