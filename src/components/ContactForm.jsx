import { useState } from "react";
import Icon from "./Icon.jsx";
import { profile } from "../data/profile.js";

// Web3Forms emails each message to the address that profile.formKey was created for.
const ENDPOINT = "https://api.web3forms.com/submit";

const NOTES = {
  sending: "Sending your message",
  sent: "Thank you, your message is on its way. I will reply by email.",
  blank: "Please fill in your name and a message.",
  failed: "Your message could not be sent. Please try again, or write to the address below.",
};

async function send(fields) {
  if (!profile.formKey) throw new Error("add formKey in src/data/profile.js");
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...fields,
      access_key: profile.formKey,
      subject: `Portfolio message from ${fields.name}`,
      from_name: "Portfolio contact form",
    }),
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || response.status);
}

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const sending = status === "sending";

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(
      [...new FormData(form)].map(([name, value]) => [name, value.trim()]),
    );
    if (!fields.name || !fields.message) {
      setStatus("blank");
      return;
    }

    setStatus("sending");
    try {
      await send(fields);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.warn("Contact form:", error.message);
      setStatus("failed");
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} data-reveal>
      <div className="contact-form__field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required />
      </div>
      <div className="contact-form__field">
        <label htmlFor="contact-email">Your email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={200} required />
      </div>
      <div className="contact-form__field contact-form__field--wide">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={5} maxLength={5000} required data-lenis-prevent />
      </div>
      {/* Hidden from people. Bots tick it, and Web3Forms drops those messages. */}
      <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" hidden />
      <div className="contact-form__send">
        <button type="submit" className="button" aria-disabled={sending}>
          <Icon name={status === "sent" ? "check" : "send"} size={18} />
          {sending ? "Sending" : "Send message"}
        </button>
        <p role="status" data-tone={status === "blank" || status === "failed" ? "error" : undefined}>
          {NOTES[status]}
        </p>
      </div>
    </form>
  );
}
