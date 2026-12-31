import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { profile } from "../data/profile.js";
import { ScrollTrigger, useGSAP } from "../lib/gsap.js";
import { toggleTheme, useTheme } from "../lib/theme.js";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const root = useRef(null);
  const menuButton = useRef(null);
  const dark = useTheme() === "dark";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);

  useGSAP(() => {
    LINKS.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 45%",
        end: id === "contact" ? "max" : "bottom 45%",
        onToggle: (self) => setActive((current) => (self.isActive ? id : current === id ? "" : current)),
        // At the very end of the page a trigger counts as passed
        onLeave: () => id === "contact" && setActive(id),
      });
    });
    ScrollTrigger.create({
      start: 40,
      end: "max",
      onToggle: (self) => setAway(self.isActive || self.scroll() > 40),
    });
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current.focus();
    };
    const onPress = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header className="header" ref={root} data-open={open || undefined} data-away={away || open || undefined}>
      <a className="header__name" href="#top">
        <Icon name="peaks" size={26} />
        {profile.name}
      </a>
      <nav className="header__nav" id="site-menu" aria-label="Main">
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <button
        className="day-switch"
        type="button"
        aria-label={dark ? "Switch to day" : "Switch to night"}
        onClick={toggleTheme}
      >
        <span className="day-switch__knob">
          <Icon name={dark ? "moon" : "sun"} size={16} />
        </span>
      </button>
      <button
        className="header__menu"
        type="button"
        ref={menuButton}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>
    </header>
  );
}
