import { useState, useEffect, useRef, useCallback } from "react";
import { flushSync } from "react-dom";
import { pitchSlides, chapters } from "../content";
import SlideVisual from "./SlideVisual";

type Direction = "forward" | "backward";

function runDirectionalTransition(update: () => void, dir: Direction) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (options: {
      update: () => void;
      types?: string[];
    }) => unknown;
  };
  if (reduced || typeof doc.startViewTransition !== "function") {
    update();
    return;
  }
  try {
    doc.startViewTransition({
      update: () => flushSync(update),
      types: [dir],
    });
  } catch {
    update();
  }
}

export default function Presentation({
  initialSlide = 0,
  onClose,
}: {
  initialSlide?: number;
  onClose: () => void;
}) {
  const clampedStart = Math.max(0, Math.min(initialSlide, pitchSlides.length - 1));
  const [index, setIndex] = useState(clampedStart);
  const [dir, setDir] = useState<Direction>("forward");
  const [motionPaused, setMotionPaused] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const goTo = useCallback(
    (next: number) => {
      const target = Math.max(0, Math.min(next, pitchSlides.length - 1));
      if (target === index) return;
      const nextDir: Direction = target > index ? "forward" : "backward";
      runDirectionalTransition(() => {
        setDir(nextDir);
        setIndex(target);
      }, nextDir);
    },
    [index],
  );

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = oldOverflow;
      prev?.focus();
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(index + 1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(index - 1);
        return;
      }
      if (
        e.key === " " &&
        !(e.target instanceof HTMLButtonElement) &&
        !(e.target instanceof HTMLAnchorElement)
      ) {
        e.preventDefault();
        goTo(index + 1);
        return;
      }
      if (e.key >= "1" && e.key <= String(chapters.length)) {
        const ch = chapters[Number(e.key) - 1];
        if (ch) goTo(ch.startSlide);
        return;
      }
      if (e.key === "Tab") {
        const els = Array.from(
          document.querySelectorAll<HTMLElement>(
            ".presentation button:not(:disabled), .presentation a",
          ),
        );
        if (!els.length) return;
        if (e.shiftKey && document.activeElement === els[0]) {
          e.preventDefault();
          els[els.length - 1]?.focus();
        } else if (!e.shiftKey && document.activeElement === els[els.length - 1]) {
          e.preventDefault();
          els[0]?.focus();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goTo, index, onClose]);

  const slide = pitchSlides[index];

  return (
    <div
      className="presentation"
      role="dialog"
      aria-modal="true"
      aria-label="Caspian Bank təqdimatı"
    >
      <div className="present-top">
        <div
          className="present-chapters"
          role="navigation"
          aria-label="Təqdimat bölmələri"
        >
          {chapters.map((ch, i) => {
            const active = slide.chapterIndex === i;
            return (
              <button
                key={ch.id}
                type="button"
                className={`chapter-tab ${active ? "active" : ""}`}
                aria-current={active ? "true" : undefined}
                onClick={() => goTo(ch.startSlide)}
              >
                <span className="mono">{ch.num}</span>
                <span>{ch.label}</span>
              </button>
            );
          })}
        </div>
        <div className="present-top-actions">
          <button
            type="button"
            className="ghost motion-toggle"
            onClick={() => setMotionPaused((p) => !p)}
          >
            {motionPaused ? "Animasiyanı oynat" : "Animasiyanı dayandır"}
          </button>
          <button ref={closeRef} type="button" className="ghost" onClick={onClose}>
            Bağla <span>Esc</span>
          </button>
        </div>
      </div>

      <div
        className={`present-stage dir-${dir}`}
        key={slide.id}
        aria-live="polite"
      >
        <div className="present-copy">
          <p className="eyebrow">{slide.stage}</p>
          <h2>{slide.title}</h2>
          <p className="present-subtitle">{slide.subtitle}</p>
          {slide.metrics && slide.metrics.length > 0 && (
            <div className="present-metrics">
              {slide.metrics.map((m, i) => (
                <div
                  key={m.label}
                  className="present-metric-item"
                  style={{ ["--i" as string]: i }}
                >
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          )}
          {slide.points.length > 0 && (
            <ul className="present-points">
              {slide.points.map((pt, i) => (
                <li key={pt} style={{ ["--i" as string]: i }}>
                  {pt}
                </li>
              ))}
            </ul>
          )}
          {slide.footnote && <p className="present-footnote">{slide.footnote}</p>}
        </div>

        <div className="present-visual">
          <SlideVisual kind={slide.visual} paused={motionPaused} />
        </div>
      </div>

      <div className="present-bottom">
        <span className="mono">
          {String(index + 1).padStart(2, "0")} / {pitchSlides.length}
        </span>
        <div className="slide-progress">
          {pitchSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`${i === index ? "active" : ""} ${s.chapterIndex === slide.chapterIndex ? "same-chapter" : ""}`}
              aria-label={`Slayd ${i + 1}: ${s.title}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="present-buttons">
          <button
            type="button"
            className="ghost"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            Əvvəlki
          </button>
          <button
            type="button"
            className="button small"
            disabled={index === pitchSlides.length - 1}
            onClick={() => goTo(index + 1)}
          >
            Növbəti
          </button>
        </div>
      </div>
    </div>
  );
}
