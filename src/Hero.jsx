import { useState } from "react";

export default function Hero({ title, text, ctaLabel, ctaDoneLabel, doneMessage }) {
  const [joined, setJoined] = useState(false);

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{text}</p>
        <button
          className={`cta ${joined ? "done" : ""}`}
          onClick={() => setJoined((j) => !j)}
          aria-pressed={joined}
        >
          {joined ? ctaDoneLabel : ctaLabel}
        </button>
        <span className="note" role="status">{joined ? doneMessage : ""}</span>
      </div>
    </section>
  );
}
