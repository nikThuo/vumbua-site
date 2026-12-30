import React from "react";
import {
  ArrowRight,
  Lightbulb,
  Blocks,
  Rocket,
  ChevronRight,
} from "lucide-react";
import { Steps, Call, sectors } from "../shared";
export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <div className="label">Innovation for growing businesses</div>
          <h1>
            Turn ideas into
            <br />
            <em>
              viable products.
              <svg viewBox="0 0 300 18" aria-hidden="true">
                <path
                  fill="#ffa21c"
                  d="M1 15Q110 -10 297 10 Q305 15 291 14 Q130 5 5 18Z"
                />
              </svg>
            </em>
          </h1>
          <p>
            Vumbua helps your team bring ideas together, test them with
            customers and build products that grow your business.
          </p>
          <div className="actions">
            <a href="#contact" className="btn">
              Start a conversation <ArrowRight size={19} />
            </a>
            <a className="more" href="#approach">
              How it works <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="photo">
          <img
            src="/workshop.webp"
            alt="Three colleagues reviewing a product sketch together"
          />
          <div className="dots" />
          <div className="journey">
            {[
              [Lightbulb, "Idea"],
              [Blocks, "Prototype"],
              [Rocket, "Launch"],
            ].map(([Icon, name], i) => (
              <React.Fragment key={name}>
                {i > 0 && <ChevronRight size={16} />}
                <span>
                  <Icon size={21} />
                  {name}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
      <section className="strip">
        <div className="wrap">
          <strong>Sectors we serve</strong>
          {sectors.map(([Icon, name]) => (
            <a
              key={name}
              href="#sectors"
              onClick={() => sessionStorage.setItem("sector", name)}
            >
              <Icon />
              {name}
            </a>
          ))}
        </div>
      </section>
      <div className="wrap heading">
        <div className="label">How it works</div>
        <h2>A clear path from idea to launch</h2>
      </div>
      <Steps />
      <Call />
    </>
  );
}
