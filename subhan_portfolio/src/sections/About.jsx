import { useRef } from "react";
import Icon from "../components/Icon.jsx";
import { profile, ticket } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

export default function About() {
  const root = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".ticket", {
          rotate: 9,
          y: 120,
          ease: "none",
          scrollTrigger: { trigger: ".ticket", start: "top bottom", end: "top 35%", scrub: 0.6 },
        });
        gsap.fromTo(
          ".ticket__path i",
          { left: "0%" },
          {
            left: "100%",
            ease: "none",
            scrollTrigger: { trigger: ".ticket", start: "top 75%", end: "top 15%", scrub: 0.6 },
          },
        );
      });

      // The ticket leans towards the pointer
      mm.add(`${MOTION_OK} and (hover: hover)`, () => {
        const card = root.current.querySelector(".ticket__tilt");
        const area = card.parentElement;
        const turnX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
        const turnY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
        const onMove = contextSafe((event) => {
          const box = area.getBoundingClientRect();
          turnY(((event.clientX - box.left) / box.width - 0.5) * 14);
          turnX((0.5 - (event.clientY - box.top) / box.height) * 14);
        });
        const onLeave = contextSafe(() => {
          turnX(0);
          turnY(0);
        });
        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerleave", onLeave);
        return () => {
          area.removeEventListener("pointermove", onMove);
          area.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: root },
  );

  return (
    <section className="section about" id="about" ref={root}>
      <div className="about__text">
        <h2 data-reveal>I like building things people can actually use</h2>
        {profile.about.map((text) => (
          <p key={text} data-reveal>
            {text}
          </p>
        ))}
      </div>
      <div className="ticket">
        <div className="ticket__tilt">
          <div className="ticket__route">
            <p>
              <strong>{ticket.from.code}</strong>
              {ticket.from.place}
            </p>
            <span className="ticket__path" aria-hidden="true">
              <i>
                <Icon name="spark" size={18} />
              </i>
            </span>
            <p>
              <strong>{ticket.to.code}</strong>
              {ticket.to.place}
            </p>
          </div>
          <dl className="ticket__details">
            {ticket.details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="ticket__code" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
