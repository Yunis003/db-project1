import { findings, alternatives, glossary } from "../content";

export default function Details() {
  return (
    <section className="decisions wrap reveal" id="decisions">
      <div className="section-heading">
        <div>
          <p className="eyebrow">QƏRARIN ARXASINDA</p>
          <h2>Sınaq nəticələri və rədd edilən alternativlər.</h2>
        </div>
        <p className="muted">
          Qısa biznes xülasəsi.
          <br />
          Texniki sübutla.
        </p>
      </div>
      <div className="findings">
        {findings.map(([t, d]) => (
          <div key={t}>
            <strong>{t}</strong>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <h3 className="sub-title">Başqa seçim etsəydik nə baş verərdi?</h3>
      <div className="alt-list">
        {alternatives.map(([t, d]) => (
          <details key={t}>
            <summary>
              {t} <span>+</span>
            </summary>
            <p>{d}</p>
          </details>
        ))}
      </div>
      <h3 className="sub-title">Əsas terminlər</h3>
      <div className="glossary">
        {glossary.map(([t, m, a]) => (
          <article key={t}>
            <strong>{t}</strong>
            <p>{m}</p>
            <p className="analogy">{a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
