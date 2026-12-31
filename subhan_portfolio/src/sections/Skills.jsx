import { useEffect, useRef, useState } from "react";
import { skills } from "../data/profile.js";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap.js";

const WIDE = { width: 1200, height: 620 };
const TALL = { width: 500, height: 690 };
const DUST = Array.from({ length: 90 }, (_, i) => [
  (i * 397.3) % WIDE.width,
  (i * 211.7 + (i % 7) * 53) % TALL.height,
  0.6 + (i % 4) * 0.35,
]);

// Where the view must stand to show the whole sky, or one group filling the frame
const aim = ({ clientWidth: width, clientHeight: height }, narrow, group) => {
  const sky = narrow ? TALL : WIDE;
  const [cx, cy] = group ? (narrow ? group.atNarrow : group.at) : [sky.width / 2, sky.height / 2];
  const k = group
    ? Math.min(3.1, height / 250, width / 150)
    : Math.min(width / sky.width, height / sky.height);
  return { x: width / 2 - cx * k, y: height / 2 - cy * k, k };
};

export default function Skills() {
  const root = useRef(null);
  const sky = useRef(null);
  const view = useRef(null);
  const [active, setActive] = useState(null);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 700);
  const narrowNow = useRef(narrow);
  const current = useRef(null);

  const move = (duration) => {
    const box = sky.current;
    const target = aim(
      box,
      narrowNow.current,
      skills.find(({ group }) => group === current.current),
    );
    const apply = () => {
      const { x, y, k } = view.current;
      box.firstElementChild.setAttribute("transform", `translate(${x} ${y}) scale(${k})`);
      box.style.setProperty("--k", k);
    };
    if (!view.current || duration === 0) {
      gsap.killTweensOf(view.current);
      view.current = target;
      return apply();
    }
    gsap.to(view.current, { ...target, duration, ease: "power3.inOut", overwrite: true, onUpdate: apply });
  };

  useEffect(() => {
    const sizes = new ResizeObserver(() => {
      narrowNow.current = sky.current.clientWidth < 620;
      setNarrow(narrowNow.current);
      move(0);
    });
    sizes.observe(sky.current);
    return () => sizes.disconnect();
  }, []);

  const pick = (group) => {
    current.current = group;
    setActive(group);
    move(window.matchMedia(MOTION_OK).matches ? 1.3 : 0);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".stars__line", {
          strokeDashoffset: 1,
          duration: 1.6,
          ease: "power2.inOut",
          stagger: 0.18,
          scrollTrigger: { trigger: sky.current, start: "top 65%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="section" id="skills" ref={root}>
      <h2 data-reveal>The skills I steer by</h2>
      <div className="stars" data-reveal>
        <div className="stars__groups" role="group" aria-label="Skill groups">
          <button type="button" aria-pressed={active === null} onClick={() => pick(null)}>
            Whole sky
          </button>
          {skills.map(({ group }) => (
            <button key={group} type="button" aria-pressed={active === group} onClick={() => pick(group)}>
              {group}
            </button>
          ))}
        </div>
        <svg className="stars__sky" ref={sky} aria-hidden="true">
          <g>
            {DUST.map(([x, y, r], i) => (
              <circle key={i} className="stars__dust" cx={x} cy={y} r={r} />
            ))}
            {skills.map(({ group, at, atNarrow, lines, stars }) => (
              <g
                key={group}
                className="stars__group"
                transform={`translate(${(narrow ? atNarrow : at).join(" ")})`}
                data-state={active === null ? "all" : active === group ? "on" : "off"}
                onClick={() => pick(group)}
              >
                <rect x="-95" y="-120" width="190" height="240" fill="transparent" />
                <polyline
                  className="stars__line"
                  pathLength="1"
                  points={lines.map((i) => stars[i].slice(1).join(",")).join(" ")}
                />
                {stars.map(([name, x, y]) => (
                  <g key={name} transform={`translate(${x} ${y})`}>
                    <circle className="stars__halo" r="1" />
                    <circle className="stars__star" r="1" />
                    <text
                      className="stars__name"
                      textAnchor={x < 0 === narrow ? "start" : "end"}
                      data-side={x < 0 === narrow ? "right" : "left"}
                    >
                      {name}
                    </text>
                  </g>
                ))}
                <text className="stars__title" y="136" textAnchor="middle">
                  {group}
                </text>
              </g>
            ))}
          </g>
        </svg>
        <dl className="sr-only">
          {skills.map(({ group, stars }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{stars.map(([name]) => name).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
