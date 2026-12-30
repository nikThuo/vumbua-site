import React from "react";
import {
  ArrowRight,
  Sprout,
  Landmark,
  GraduationCap,
  Factory,
  Map,
  ChartNoAxesCombined,
  Rocket,
} from "lucide-react";
export const sectors = [
  [
    Sprout,
    "Agriculture",
    "A produce collection service",
    "Farmers sometimes arrive after the collection truck has left. Could a simple alert service reduce missed pickups?",
    "Send collection times by SMS on one route and compare missed pickups with the previous four weeks.",
  ],
  [
    Landmark,
    "Finance",
    "A simpler way to join a SACCO",
    "Potential members abandon applications when they discover they need extra documents.",
    "Give one branch a mobile document checklist. Compare the share of applications completed on the first visit with the previous month.",
  ],
  [
    GraduationCap,
    "Education",
    "A short course for working learners",
    "Learners want practical skills but struggle to attend full-day classes.",
    "Offer one evening module. Track attendance, completed projects and how many learners choose to pay for the next module.",
  ],
  [
    Factory,
    "Manufacturing",
    "A packaging refill service",
    "Small retailers need smaller batches than the factory usually ships.",
    "Test pooled orders with five retailers. Track repeat orders and the cost of each delivery before opening another route.",
  ],
];
const steps = [
  [
    Map,
    "Map the opportunity",
    "Invite ideas from across your business. Choose a customer problem that fits your goals and agree on who owns it.",
    "A prioritised idea and a one-page product brief.",
  ],
  [
    ChartNoAxesCombined,
    "Measure the potential",
    "Build a small prototype and put it in front of customers. Agree in advance what result would justify investing more.",
    "A pilot plan, success measures and a decision to proceed, revise or stop.",
  ],
  [
    Rocket,
    "Launch and learn",
    "Plan the rollout with your team. Review what customers actually use and feed those lessons into the next product decision.",
    "A launch plan with owners, milestones and a review date.",
  ],
];
export function Steps({ full = false }) {
  return (
    <section className="wrap block">
      <div className="grid">
        {steps.map(([Icon, title, body, result], i) => (
          <article key={title}>
            <Icon size={32} />
            <small>0{i + 1}</small>
            <h3>{title}</h3>
            <p>{body}</p>
            {full && (
              <div className="result">
                <b>What you leave with</b>
                <p>{result}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
export function Call() {
  return (
    <section className="band">
      <div className="wrap">
        <h2>What idea is your team sitting on?</h2>
        <a className="btn" href="#contact">
          Start a conversation <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
export function Intro({ label, title, children }) {
  return (
    <div className="wrap intro">
      <div className="label">{label}</div>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
