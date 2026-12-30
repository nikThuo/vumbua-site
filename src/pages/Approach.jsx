import React from "react";
import { Intro, Call, Steps } from "../shared";
export default function Approach() {
  return (
    <>
      <Intro
        label="How it works"
        title="Give every promising idea a fair test."
      >
        Vumbua’s platform gives your team one place to collect suggestions,
        compare them against business goals and record what happens when
        customers try them.
      </Intro>
      <Steps full />
      <section className="wrap story">
        <h2>What counts as a good test?</h2>
        <p>
          Imagine a training centre considering a new evening course. Before
          developing a full curriculum, the team runs one paid session and
          agrees that at least 10 of 15 learners must sign up for the next one.
        </p>
        <p>
          If only six return, the team can ask why, adjust the schedule or
          price, and test again. Recording the decision gives the next course
          leader a starting point.
        </p>
        <a className="more" href="#sectors">
          Explore sector examples →
        </a>
      </section>
      <Call />
    </>
  );
}
