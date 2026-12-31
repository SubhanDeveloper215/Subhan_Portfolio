import { useRef } from "react";
import Icon from "../components/Icon.jsx";
import { profile } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Opens like a film: the bars part and the title widens
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo(".hero__bar", { scaleY: 1 }, { scaleY: 0, duration: 1.5, ease: "power3.inOut" }, 0)
          .from(".hero__title", { "--stretch": 62, autoAlpha: 0, duration: 1.9 }, 0.35)
          .from(".hero__fade", { y: 26, autoAlpha: 0, duration: 1, stagger: 0.12 }, 1);
        // The title sets behind the mountains while the page moves on
        gsap.to(".hero__title", {
          yPercent: 110,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <h1 className="hero__title">
        {profile.name.split(" ").map((word) => (
          <span key={word}>{word} </span>
        ))}
      </h1>
      <canvas className="hero__land" aria-hidden="true" />
      <div className="hero__text">
        <p className="hero__role hero__fade">{profile.role}</p>
        <p className="hero__intro hero__fade">{profile.intro}</p>
        <div className="actions hero__fade">
          <a className="button" href="#projects">
            Try the projects
          </a>
          <a className="button button--glass" href={profile.resume} download>
            Resume
            <Icon name="down" size={18} />
          </a>
        </div>
      </div>
      <span className="hero__bar" aria-hidden="true" />
      <span className="hero__bar hero__bar--low" aria-hidden="true" />
    </section>
  );
}
