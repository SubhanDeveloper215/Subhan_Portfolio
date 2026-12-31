import { useState } from "react";
import Choice from "./Choice.jsx";
import { findMatches, swap } from "../data/demos.js";

export default function SwapDemo() {
  const [teach, setTeach] = useState("React");
  const [learn, setLearn] = useState("Design");
  const matches = findMatches(teach, learn);

  // Nobody swaps a skill for itself, so picking the same one trades the two places
  const pickTeach = (skill) => {
    if (skill === learn) setLearn(teach);
    setTeach(skill);
  };
  const pickLearn = (skill) => {
    if (skill === teach) setTeach(learn);
    setLearn(skill);
  };

  return (
    <>
      <Choice label="I teach" options={swap.skills} value={teach} onChange={pickTeach} />
      <Choice label="I want" options={swap.skills} value={learn} onChange={pickLearn} />
      <ol className="matches" key={teach + learn} aria-label="Matches">
        {matches.map(({ name, fit, reason }, i) => (
          <li key={name} style={{ "--i": i, "--fit": fit / 100 }}>
            <span className="matches__face" aria-hidden="true">
              {name[0]}
            </span>
            <div>
              <p>
                <strong>{name}</strong>
                <span>{fit}% fit</span>
              </p>
              <span className="matches__bar" aria-hidden="true" />
              <p className="matches__why">{reason}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
