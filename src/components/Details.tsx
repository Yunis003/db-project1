import { findings, alternatives, glossary } from "../content";

export default function Details() {
  return (
    <section className="decisions wrap" id="decisions">
      <div className="section-heading">
        <div>
          <p className="eyebrow">QƏRARIN ARXASINDA</p>
          <h2>Sınaq nəyi göstərdi? Başqa variantlar nə olardı?</h2>
        </div>
        <p className="muted">
          İzah sənədindən.
          <br />
          Sadə dillə.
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
      <h3 className="sub-title">Başqa seçim etsəydik bankda nə baş verərdi?</h3>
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
      <h3 className="sub-title">Terminlər həyatdan nümunələrlə</h3>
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
