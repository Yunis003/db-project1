import { useState, useEffect, useRef } from "react";
import { deck } from "../content";
import Orbit from "./Orbit";
export default function Presentation({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setIndex((i) => Math.min(i + 1, deck.length - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
      if (e.key === "Tab") {
        const els = Array.from(
          document.querySelectorAll<HTMLButtonElement>(
            ".presentation button:not(:disabled), .presentation a",
          ),
        );
        if (e.shiftKey && document.activeElement === els[0]) {
          e.preventDefault();
          els[els.length - 1]?.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === els[els.length - 1]
        ) {
          e.preventDefault();
          els[0]?.focus();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", handler);
      prev?.focus();
    };
  }, [onClose]);
  return (
    <div
      className="presentation"
      role="dialog"
      aria-modal="true"
      aria-label="Caspian layihəsinin təqdimatı"
    >
      <div className="present-top">
        <span className="eyebrow">CASPIAN / RƏHBƏRLİK ÜÇÜN TƏQDİMAT</span>
        <button ref={closeRef} className="ghost" onClick={onClose}>
          Bağla <span>Esc</span>
        </button>
      </div>
      <Orbit hero />
      <div className="present-copy" key={index} aria-live="polite">
        <p className="eyebrow">{deck[index][1]}</p>
        <h2>{deck[index][0]}</h2>
        <p>{deck[index][2]}</p>
      </div>
      <div className="present-bottom">
        <span className="mono">
          {String(index + 1).padStart(2, "0")} / {deck.length}
        </span>
        <div className="slide-progress">
          {deck.map((s, i) => (
            <button
              key={s[0]}
              className={i === index ? "active" : ""}
              aria-label={`Slayd ${i + 1}: ${s[0]}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <div className="present-buttons">
          <button
            className="ghost"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Əvvəlki
          </button>
          <button
            className="button small"
            disabled={index === deck.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Növbəti slayd
          </button>
        </div>
      </div>
    </div>
  );
}
