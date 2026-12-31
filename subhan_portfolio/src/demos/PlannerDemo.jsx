import { useState } from "react";
import Choice from "./Choice.jsx";
import { plans } from "../data/demos.js";

export default function PlannerDemo() {
  const [role, setRole] = useState("Frontend");
  const { score, gaps, days } = plans[role];

  return (
    <>
      <Choice label="Job" options={Object.keys(plans)} value={role} onChange={setRole} />
      <div className="planner">
        <div className="planner__side">
          <div className="ring" style={{ "--score": score }}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="52" pathLength="100" />
              <circle cx="60" cy="60" r="52" pathLength="100" />
            </svg>
            <p>
              <strong>{score}%</strong> match
            </p>
          </div>
          <p className="demo__label">Work on</p>
          <ul className="gaps">
            {gaps.map(([skill, level]) => (
              <li key={skill} data-level={level}>
                {skill}
                <span className="sr-only">, {level} priority</span>
              </li>
            ))}
          </ul>
        </div>
        <ol className="days" key={role}>
          {days.map((focus, i) => (
            <li key={focus} style={{ "--i": i }}>
              <span>Day {i + 1}</span>
              {focus}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
