import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "./gsap.js";

// [data-reveal] blocks fade up once as they enter the screen.
export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray("[data-reveal]", scope.current);
        gsap.set(items, { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.1 }),
        });
      });
    },
    { scope },
  );
}
