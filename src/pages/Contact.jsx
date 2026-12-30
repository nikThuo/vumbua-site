import React, { useState } from "react";
import { Intro, sectors } from "../shared";
const inbox = import.meta.env.VITE_CONTACT_EMAIL;
export default function Contact() {
  const [status, set] = useState("");
  function prepare(event) {
    event.preventDefault();
    const draft = Array.from(
      new FormData(event.currentTarget),
      ([k, v]) => k + " — " + v,
    ).join("\n\n");
    if (inbox) {
      location.href =
        "mailto:" +
        inbox +
        "?subject=Vumbua%20enquiry&body=" +
        encodeURIComponent(draft);
      set("Send the draft in your email app to complete your enquiry.");
    } else {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(
        new Blob([draft], { type: "text/plain;charset=utf-8" }),
      );
      link.download = "Vumbua-enquiry.txt";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      set("Your brief is ready to share. No information was sent.");
    }
  }
  return (
    <section className="wrap contact">
      <Intro label="Let’s talk" title="What would you like to build?">
        Tell us where your team is getting stuck and what you want to change for
        your customers.{" "}
        {inbox
          ? "Open your email app to review and send your enquiry to " +
            inbox +
            "."
          : "Save a short brief to share with Vumbua. Direct enquiries are not yet available on this site."}
      </Intro>
      <form onSubmit={prepare} onChange={() => set("")}>
        <label>
          Your name
          <input name="Name" autoComplete="name" required maxLength="80" />
        </label>
        <label>
          Work email
          <input
            type="email"
            name="Email"
            autoComplete="email"
            required
            maxLength="120"
          />
        </label>
        <label>
          Organisation
          <input
            name="Organisation"
            autoComplete="organization"
            required
            maxLength="100"
          />
        </label>
        <label>
          Sector
          <select name="Sector">
            {sectors.map((s) => (
              <option key={s[1]}>{s[1]}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          What challenge are you facing?
          <textarea name="Challenge" rows="4" required maxLength="600" />
        </label>
        <button className="btn">
          {inbox ? "Open email draft" : "Download enquiry brief"}
        </button>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
