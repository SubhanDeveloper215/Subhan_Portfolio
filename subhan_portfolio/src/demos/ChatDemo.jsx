import { useEffect, useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import { chat } from "../data/demos.js";
import { MOTION_OK } from "../lib/gsap.js";

const HELLO = { from: "bot", text: "Hi, I'm NIPUN. Ask me something about Subhan." };

export default function ChatDemo() {
  const [messages, setMessages] = useState([HELLO]);
  const [typing, setTyping] = useState(null);
  const log = useRef(null);

  // Types the answer out a few letters at a time
  useEffect(() => {
    if (!typing) return;
    const done = typing.shown >= typing.text.length;
    const timer = setTimeout(
      () => {
        if (done) {
          setMessages((list) => [...list, { from: "bot", text: typing.text }]);
          setTyping(null);
        } else setTyping({ ...typing, shown: typing.shown + 2 });
      },
      typing.shown === 0 ? 650 : 18,
    );
    return () => clearTimeout(timer);
  }, [typing]);

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [messages, typing]);

  const ask = ({ ask: question, reply }) => {
    const calm = !window.matchMedia(MOTION_OK).matches;
    setMessages((list) => [
      ...list,
      { from: "me", text: question },
      ...(calm ? [{ from: "bot", text: reply }] : []),
    ]);
    if (!calm) setTyping({ text: reply, shown: 0 });
  };

  return (
    <div className="chat">
      {/* Lenis leaves the wheel alone inside this list */}
      <div
        className="chat__log"
        ref={log}
        role="log"
        aria-label="Chat with NIPUN"
        tabIndex={0}
        data-lenis-prevent
      >
        {messages.map(({ from, text }, i) => (
          <p key={i} className={`bubble bubble--${from}`}>
            {from === "bot" && <Icon name="spark" size={16} />}
            <span>{text}</span>
          </p>
        ))}
        {typing && (
          <p className="bubble bubble--bot" aria-hidden="true">
            <Icon name="spark" size={16} />
            {typing.shown === 0 ? (
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <span>{typing.text.slice(0, typing.shown)}</span>
            )}
          </p>
        )}
      </div>
      <div className="chat__asks">
        {chat.map((item) => (
          <button key={item.ask} type="button" disabled={Boolean(typing)} onClick={() => ask(item)}>
            {item.ask}
          </button>
        ))}
      </div>
    </div>
  );
}
