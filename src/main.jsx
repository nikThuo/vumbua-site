import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "@fontsource-variable/dm-sans";
import "./style.css";
import Home from "./pages/Home";
import Approach from "./pages/Approach";
import Sectors from "./pages/Sectors";
import About from "./pages/About";
import Contact from "./pages/Contact";

const routes = {
  home: ["Home", Home],
  approach: ["How it works", Approach],
  sectors: ["Sectors", Sectors],
  about: ["About us", About],
  contact: ["Let’s talk", Contact],
};
function Logo() {
  return (
    <a className="logo" href="#home">
      <img src="/mark.png" alt="" />
      Vumbua
    </a>
  );
}
function App() {
  const [page, setPage] = useState(location.hash.slice(1) || "home");
  const [open, toggle] = useState(false);
  const [title, Page] = Object.hasOwn(routes, page)
    ? routes[page]
    : routes.home;
  useEffect(() => {
    function navigate() {
      setPage(location.hash.slice(1) || "home");
      toggle(false);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    document.title =
      "Vumbua | " +
      (Page === Home ? "Innovation for growing businesses" : title);
  }, [title]);
  return (
    <>
      <header
        className="wrap"
        onKeyDown={(e) => e.key === "Escape" && toggle(false)}
        onClick={(e) => {
          if (e.target.closest("a")) toggle(false);
        }}
      >
        <Logo />
        <nav className={open ? "open" : ""}>
          {Object.entries(routes)
            .slice(0, -1)
            .map(([key, [label]]) => (
              <a
                key={key}
                href={"#" + key}
                aria-current={page === key ? "page" : undefined}
              >
                {label}
              </a>
            ))}
        </nav>
        <a className="btn" href="#contact">
          Let’s talk <ArrowUpRight size={19} />
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <Page />
      </main>
      <footer className="wrap">
        <Logo />
        <span>© {new Date().getFullYear()} Vumbua</span>
        <a href="#about">Our team</a>
        <a href="#contact">Contact us</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
