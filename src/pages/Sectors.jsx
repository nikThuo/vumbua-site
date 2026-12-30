import React, { useState } from "react";
import { Intro, Call, sectors } from "../shared";
export default function Sectors() {
  const [active, select] = useState(() =>
    Math.max(
      0,
      sectors.findIndex((s) => s[1] === sessionStorage.getItem("sector")),
    ),
  );
  const [Icon, name, title, problem, test] = sectors[active];
  return (
    <>
      <Intro
        label="Sectors we serve"
        title="Start with a problem you recognise."
      >
        Explore a sample pilot in each sector. These examples show how a small
        business can test demand before committing to a full launch.
      </Intro>
      <section className="wrap block">
        <div className="tabs">
          {sectors.map(([I, n], i) => (
            <button
              key={n}
              aria-pressed={active === i}
              onClick={() => select(i)}
            >
              <I />
              {n}
            </button>
          ))}
        </div>
        <article aria-live="polite">
          <Icon size={40} />
          <h2>{title}</h2>
          <p>{problem}</p>
          <h3>How to test it</h3>
          <p>{test}</p>
        </article>
      </section>
      <Call />
    </>
  );
}
