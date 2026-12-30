import React from "react";
import { Intro, Call } from "../shared";
const team = [
  ["Alfred Kiriga", "Ed-Tech Expert"],
  ["Kelvin Kibunja", "Head of Operations"],
  ["Charles Muhia", "Head of Finance"],
  ["Joe Ndirangu", "Head of Legal"],
  ["Simon Musyoki", "Managing Director"],
  ["Nikita Njoroge", "Tech Lead"],
];
export default function About() {
  return (
    <>
      <Intro label="About Vumbua" title="Build a business that keeps learning.">
        Vumbua means innovation in Swahili. We’re an education technology
        company helping micro, small and medium-sized businesses learn by
        testing ideas in their everyday work.
      </Intro>
      <section className="wrap story">
        <h2>Why we started</h2>
        <p>
          The person who spots a customer problem often has no clear way to act
          on it. We want a suggestion from the classroom, shop floor or field to
          reach the people who can help test it. Each experiment leaves behind
          knowledge the whole business can use.
        </p>
      </section>
      <section className="wrap block">
        <h2>Meet the team</h2>
        <div className="grid">
          {team.map(([name, role, bio, photo]) => (
            <article key={name}>
              {photo ? (
                <img className="avatar" src={photo} alt="" />
              ) : (
                <b className="avatar">{name.split(" ").map((n) => n[0])}</b>
              )}
              <h3>{name}</h3>
              {role}
              {bio && <p>{bio}</p>}
            </article>
          ))}
        </div>
      </section>
      <Call />
    </>
  );
}
