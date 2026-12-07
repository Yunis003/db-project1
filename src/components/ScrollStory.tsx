import { useEffect, useRef, useState } from "react";
import { story } from "../content";

const DC = [
  { x: 260, y: 260, name: "DC1", sub: "Bakı" },
  { x: 350, y: 197, name: "DC2", sub: "40 km" },
  { x: 95, y: 398, name: "DC3", sub: "400 km" },
];
const LINKS: Record<string, { d: string; async?: boolean }> = {
  sync: { d: "M260 260L350 197" },
  a13: { d: "M260 260Q150 300 95 398", async: true },
  a23: { d: "M350 197Q200 330 95 398", async: true },
  report: { d: "M350 197L440 130" },
};
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ScrollStory() {
  const [stage, setStage] = useState(0);
  const root = useRef<HTMLElement>(null);
  const steps = useRef<(HTMLElement | null)[]>([]);
  const [still] = useState(reduced);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setStage(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const cur = story[stage];
  return (
    <section className="story section-border" id="story" ref={root}>
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">NECƏ İŞLƏYİR</p>
            <h2>Aşağı sürüşdürün. Mərkəzlər rol dəyişir.</h2>
          </div>
          <p className="muted">
            Dörd mərhələ.
            <br />
            Bir vahid bağlantı nöqtəsi.
          </p>
        </div>
        <div className="story-grid">
          <div className="story-steps">
            {story.map((s, i) => (
              <article
                key={s.title}
                data-i={i}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                className={`story-step ${i === stage ? "active" : ""}`}
              >
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="analogy">{s.analogy}</p>
                <div className="chips">
                  {s.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="story-visual">
            <svg
              className="story-svg"
              viewBox="0 0 520 520"
              role="img"
              aria-label={`${cur.title} DC1: ${cur.nodes[0]}, DC2: ${cur.nodes[1]}, DC3: ${cur.nodes[2]}.`}
            >
              {[90, 160, 225].map((r, i) => (
                <circle key={r} className={`ring r${i + 1}`} cx="260" cy="260" r={r} />
              ))}
              {Object.entries(LINKS).map(([k, l]) => {
                const on = cur.links.includes(k);
                return (
                  <g key={k}>
                    <path d={l.d} className={`link ${l.async ? "async" : ""} ${on ? "on" : ""}`} />
                    {on && !still && (
                      <circle r="3.5" className="pulse">
                        <animateMotion dur={l.async ? "3.2s" : "1.8s"} repeatCount="indefinite" path={l.d} />
                      </circle>
                    )}
                  </g>
                );
              })}
              <g className={`dc report ${cur.links.includes("report") ? "reader" : "offline"}`}>
                <circle className="body" cx="440" cy="130" r="14" />
                <text x="440" y="108">Hesabatlar</text>
              </g>
              {DC.map((d, i) => (
                <g key={d.name} className={`dc ${cur.nodes[i]}`}>
                  <circle className="halo" cx={d.x} cy={d.y} r="30" />
                  <circle className="body" cx={d.x} cy={d.y} r="22" />
                  <text x={d.x} y={d.y + 4}>{d.name}</text>
                  <text className="sub" x={d.x} y={d.y + 44}>{d.sub}</text>
                </g>
              ))}
            </svg>
            <div className="story-dots" aria-hidden="true">
              {story.map((s, i) => (
                <i key={s.title} className={i <= stage ? "on" : ""} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
