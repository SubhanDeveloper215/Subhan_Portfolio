import { useEffect, useState } from "react";
import ContactForm from "../components/ContactForm.jsx";
import Icon from "../components/Icon.jsx";
import { profile } from "../data/profile.js";

export default function Contact() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied");
    } catch {
      setStatus("Could not copy, please select the address");
    }
  };

  return (
    <section className="section contact" id="contact">
      <h2 data-reveal>Where to next?</h2>
      <p data-reveal>If you have a role or an idea in mind, write to me. I would love to hear about it.</p>
      <ContactForm />
      <div className="contact__email" data-reveal>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <button type="button" className="button button--glass" onClick={copyEmail}>
          <Icon name={status === "Copied" ? "check" : "copy"} size={18} />
          {status === "Copied" ? "Copied" : "Copy"}
          <span className="sr-only"> email</span>
        </button>
      </div>
      <p className={status && status !== "Copied" ? "" : "sr-only"} role="status">
        {status}
      </p>
      <div className="actions" data-reveal>
        <a className="button button--glass" href={profile.linkedin} target="_blank" rel="noreferrer">
          <Icon name="linkedin" size={18} />
          LinkedIn
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className="button button--glass" href={profile.github} target="_blank" rel="noreferrer">
          <Icon name="github" size={18} />
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className="button button--glass" href={profile.resume} download>
          <Icon name="down" size={18} />
          Resume
        </a>
      </div>
    </section>
  );
}
