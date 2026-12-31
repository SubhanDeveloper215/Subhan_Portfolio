import { useRef } from "react";
import Icon from "../components/Icon.jsx";
import { projects } from "../data/profile.js";
import ChatDemo from "../demos/ChatDemo.jsx";
import PlannerDemo from "../demos/PlannerDemo.jsx";
import SwapDemo from "../demos/SwapDemo.jsx";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

const DEMOS = {
  planner: { Demo: PlannerDemo, note: "A small demo with sample data" },
  chat: { Demo: ChatDemo, note: "A small demo with prepared answers" },
  swap: { Demo: SwapDemo, note: "A small demo with sample people" },
};

export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Each project opens from a narrow strip to the full picture
        gsap.utils.toArray(".project").forEach((project) => {
          gsap.fromTo(
            project,
            { clipPath: "inset(9% 4% 9% 4% round 2.5rem)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 2.5rem)",
              ease: "none",
              scrollTrigger: { trigger: project, start: "top 95%", end: "top 35%", scrub: 0.4 },
            },
          );
          gsap.from(project.querySelector(".demo"), {
            y: 90,
            ease: "none",
            scrollTrigger: { trigger: project, start: "top 95%", end: "top 25%", scrub: 0.6 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="section" id="projects" ref={root}>
      <h2 data-reveal>Three apps you can try right here</h2>
      <div className="projects">
        {projects.map(({ name, demo, hue, text, points, stack, links }) => {
          const { Demo, note } = DEMOS[demo];
          return (
            <article className="project" key={name} data-hue={hue}>
              <div className="project__text">
                <h3>{name}</h3>
                <p>{text}</p>
                <ul className="checks">
                  {points.map((point) => (
                    <li key={point}>
                      <Icon name="check" size={18} />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="project__stack">{stack}</p>
                {links.length > 0 && (
                  <div className="actions">
                    {links.map(({ label, href }, i) => (
                      <a
                        key={label}
                        className={i === 0 ? "button" : "button button--glass"}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {label}
                        <span className="sr-only"> for {name} (opens in a new tab)</span>
                        <Icon name="out" size={18} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <div className="demo" role="group" aria-label={`${name} demo`}>
                <Demo />
                <p className="demo__note">{note}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
