import { useRef } from "react";
import { journey } from "../data/profile.js";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../lib/gsap.js";

// A smooth road through every stop
const buildRoad = (list) => {
  const box = list.getBoundingClientRect();
  const stops = [...list.querySelectorAll(".stop__pin")].map((pin) => {
    const { left, top, width, height } = pin.getBoundingClientRect();
    return [left - box.left + width / 2, top - box.top + height / 2];
  });
  return stops.reduce((path, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = stops[i - 1];
    const bend = (y - py) * 0.55;
    return `${path}C${px} ${py + bend} ${x} ${y - bend} ${x} ${y}`;
  }, "");
};

export default function Journey() {
  const list = useRef(null);

  useGSAP(
    () => {
      const [base, done] = list.current.querySelectorAll(".road path");
      const rider = list.current.querySelector(".road__rider");
      const pins = gsap.utils.toArray(".stop__pin", list.current);
      let length = 0;
      let stopsAt = [];

      const draw = () => {
        const road = buildRoad(list.current);
        base.setAttribute("d", road);
        done.setAttribute("d", road);
        length = done.getTotalLength();
        const top = list.current.getBoundingClientRect().top;
        stopsAt = pins.map((pin) => {
          const box = pin.getBoundingClientRect();
          return box.top - top + box.height / 2;
        });
      };
      draw();

      const travel = (progress) => {
        const at = length * progress;
        const here = done.getPointAtLength(at);
        const next = done.getPointAtLength(Math.min(length, at + 2));
        const angle = progress > 0.998 ? 90 : (Math.atan2(next.y - here.y, next.x - here.x) * 180) / Math.PI;
        done.style.strokeDasharray = `${at} ${length}`;
        rider.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle})`);
        pins.forEach((pin, i) => (pin.dataset.reached = here.y >= stopsAt[i] - 4));
      };

      const mm = gsap.matchMedia();
      mm.add({ moves: MOTION_OK, still: "not all and " + MOTION_OK }, ({ conditions }) => {
        const trip = conditions.moves
          ? ScrollTrigger.create({
              trigger: list.current,
              start: "top 62%",
              end: "bottom 62%",
              scrub: true,
              onUpdate: (self) => travel(self.progress),
              onRefresh: (self) => {
                draw();
                travel(self.progress);
              },
            })
          : null;
        travel(trip ? trip.progress : 1);
        const sizes = new ResizeObserver(() => {
          draw();
          travel(trip ? trip.progress : 1);
        });
        sizes.observe(list.current);
        return () => sizes.disconnect();
      });
    },
    { scope: list },
  );

  return (
    <section className="section" id="journey">
      <h2 data-reveal>The route so far</h2>
      <ol className="route" ref={list}>
        {journey.map(({ when, title, where, text }) => (
          <li className="stop" key={title}>
            <span className="stop__pin" aria-hidden="true" />
            <div className="stop__card" data-reveal>
              <p className="stop__when">{when}</p>
              <h3>{title}</h3>
              <p className="stop__where">{where}</p>
              {text && <p>{text}</p>}
            </div>
          </li>
        ))}
        <li className="road" aria-hidden="true">
          <svg>
            <path />
            <path />
            <g className="road__rider">
              <circle r="16" />
              <path d="M9 0-6-6.500-3 0l-3 6.500Z" />
            </g>
          </svg>
        </li>
      </ol>
    </section>
  );
}
