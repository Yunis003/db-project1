import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { pillars, scenarios, contentSlots } from "./content";
import Brand from "./components/Brand";
import Orbit from "./components/Orbit";
import Presentation from "./components/Presentation";
import RecoveryChart from "./components/RecoveryChart";
import ScrollStory from "./components/ScrollStory";
import Details from "./components/Details";
import "./styles.css";

function App() {
  const [pillar, setPillar] = useState(0);
  const [scenario, setScenario] = useState(0);
  const [present, setPresent] = useState(false);
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("overview");
  const [slots, setSlots] = useState(false);
  const s = scenarios[scenario];
  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setSection(e.target.id);
        }),
      { rootMargin: "-20% 0px -55% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--page", String(max > 0 ? scrollY / max : 0));
      root.style.setProperty("--sy", String(Math.min(scrollY, 1200)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <>
      <div className="scroll-bar" aria-hidden="true" />
      <header>
        <div className="nav-shell">
          <Brand />
          <nav
            aria-label="Əsas naviqasiya"
            className={menu ? "nav open" : "nav"}
          >
            {[
              ["overview", "İcmal"],
              ["story", "Necə işləyir"],
              ["architecture", "Arxitektura"],
              ["evidence", "Eksperiment"],
              ["decisions", "Qərar"],
              ["investment", "İnvestisiya"],
            ].map(([id, label]) => (
              <a
                key={id}
                className={section === id ? "current" : ""}
                href={`#${id}`}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <button className="nav-cta" onClick={() => setPresent(true)}>
            Təqdimatı aç{" "}
            <span className="play-mark" aria-hidden="true">
              ▷
            </span>
          </button>
          <button
            className="menu-toggle ghost"
            aria-label="Menyunu aç və ya bağla"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            Menyu
          </button>
        </div>
      </header>
      <main>
        <section className="hero wrap" id="overview">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="tiny-line" /> ƏSAS BANK SİSTEMİ. FASİLƏSİZ.
            </p>
            <h1>
              Fasiləsizliyə
              <br />
              <span>hesablanıb.</span>
            </h1>
            <p className="hero-description">
              Bank əməliyyatları davam etsin.
              <br />
              Gözlənilməz hadisələrdə belə.
            </p>
            <div className="hero-actions">
              <a className="button" href="#architecture">
                Arxitekturaya bax
              </a>
              <button className="text-button" onClick={() => setPresent(true)}>
                <span className="play-mark" aria-hidden="true">
                  ▷
                </span>{" "}
                Təqdimata bax
              </button>
            </div>
            <div className="hero-note">
              <span>CASPIAN BANK</span>
              <span>YÜKSƏK ƏLÇATANLIQ VƏ FƏLAKƏTDƏN BƏRPA</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit-kicker mono">DAYANIQLIQ ÜÇÜN QURULUB</div>
            <Orbit hero />
            <div className="orbit-foot mono">
              ÜÇ MƏRKƏZ. BİR FASİLƏSİZ MƏQSƏD.
            </div>
          </div>
        </section>
        <div className="metrics wrap">
          <div>
            <strong>
              1,5 <small>TB</small>
            </strong>
            <span>Əsas bank bazası</span>
          </div>
          <div>
            <strong>≈ 0</strong>
            <span>Məlumat itkisi hədəfi · HA</span>
          </div>
          <div>
            <strong>
              ≤ 5 <small>dəq</small>
            </strong>
            <span>Bərpa müddəti hədəfi · HA</span>
          </div>
          <div>
            <strong>
              400 <small>km</small>
            </strong>
            <span>DR mərkəzinə məsafə</span>
          </div>
        </div>
        <section className="problem wrap">
          <p className="eyebrow">DAYANMANIN QİYMƏTİ</p>
          <div className="problem-row">
            <h2>
              Üç saat dayanma.
              <br />
              <span>Dəyişiklik üçün ciddi səbəb.</span>
            </h2>
            <div>
              <p>
                Server nasazlığı. 1,5 TB məlumat.
                <br />
                Əsas bank sistemi üç saat dayanıb.
              </p>
              <p className="muted">
                Həll: hazır nüsxələr, sürətli bərpa
                <br className="desktop" /> və sınaqdan keçirilən plan.
              </p>
            </div>
          </div>
          <div className="context-line">
            <span>LAYİHƏ SSENARİSİ</span>
            <span>Təkcə backup tələb olunan bərpa müddətlərinə çatmır.</span>
            <a href="#pillars">Tələblərə bax</a>
          </div>
        </section>
        <section className="pillars section-border" id="pillars">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">VAHİD FASİLƏSİZLİK STRATEGİYASI</p>
                <h2>Hər tərəfdən qoruma.</h2>
              </div>
              <p className="muted">
                Dörd əsas tələb.
                <br />
                Bir vahid arxitektura.
              </p>
            </div>
            <div className="pillar-map">
              <div className="pillar-orbit">
                <Orbit active={pillar} />
                <div className="orbit-center-caption mono">
                  ENTERPRISE
                  <br />
                  ALWAYS ON
                </div>
              </div>
              {pillars.map((p, i) => (
                <button
                  key={p.title}
                  className={`pillar-point point-${i} ${pillar === i ? "selected" : ""}`}
                  onMouseEnter={() => setPillar(i)}
                  onFocus={() => setPillar(i)}
                  onClick={() => setPillar(i)}
                  aria-pressed={pillar === i}
                >
                  <span className="pointer" aria-hidden="true">
                    <i />→
                  </span>
                  <span className="eyebrow">{p.label}</span>
                  <strong>{p.title}</strong>
                  <span className="pillar-summary">{p.summary}</span>
                </button>
              ))}
            </div>
            <div className="pillar-detail" aria-live="polite">
              <span className="mono">{pillars[pillar].tag}</span>
              <p>{pillars[pillar].detail}</p>
            </div>
          </div>
        </section>
        <ScrollStory />
        <section className="architecture wrap" id="architecture">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ARXİTEKTURA</p>
              <h2>Məsafə də qorumanın bir hissəsidir.</h2>
            </div>
            <span className="subtle-label">
              SQL SERVER ENTERPRISE · ALWAYS ON AG
            </span>
          </div>
          <div className="architecture-panel">
            <div
              className="scenario-tabs"
              role="tablist"
              aria-label="Arxitektura ssenarisi"
            >
              {scenarios.map((v, i) => (
                <button
                  role="tab"
                  id={`scenario-tab-${i}`}
                  aria-selected={scenario === i}
                  aria-controls="scenario-panel"
                  className={scenario === i ? "active" : ""}
                  key={v.name}
                  onClick={() => setScenario(i)}
                >
                  {v.name}
                </button>
              ))}
            </div>
            <div
              id="scenario-panel"
              role="tabpanel"
              aria-labelledby={`scenario-tab-${scenario}`}
            >
              <div className="architecture-intro">
                <span className="eyebrow">{s.label}</span>
                <h3>{s.title}</h3>
              </div>
              <div className="topology">
                <div className="listener">
                  <span className="mono">TƏTBİQLƏR + HESABATLAR</span>
                  <div>
                    AG Listener <span>Vahid bağlantı nöqtəsi</span>
                  </div>
                </div>
                <div className="topology-branch" />
                <div className="nodes">
                  {s.roles.map((role, i) => (
                    <div
                      key={i}
                      className={`node ${(scenario === 1 && i === 0) || (scenario === 2 && i < 2) ? "offline" : ""} ${(scenario === 0 && i === 0) || (scenario === 1 && i === 1) || (scenario === 2 && i === 2) ? "primary" : ""}`}
                    >
                      <div className="node-head">
                        <span className="mono">DC{i + 1}</span>
                        <span>
                          {i === 0
                            ? "ƏSAS MƏRKƏZ"
                            : i === 1
                              ? "40 KM"
                              : "400 KM"}
                        </span>
                      </div>
                      <div className="server-glyph" aria-hidden="true">
                        {[0, 1, 2].map((n) => (
                          <i key={n}>
                            <b />
                            <b />
                          </i>
                        ))}
                      </div>
                      <strong>{role}</strong>
                      <span>
                        {i === 0
                          ? "Bank əməliyyatları"
                          : i === 1
                            ? "Sinxron nüsxə"
                            : "Asinxron nüsxə"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="connection-labels">
                  <span>
                    {s.status}
                    <small>{s.note}</small>
                  </span>
                  <span>
                    {scenario === 2
                      ? "CTO + baş DBA qərarı"
                      : "Asinxron təsdiqləmə"}
                    <small>
                      {scenario === 2
                        ? "Keçiddən əvvəl məlumat itkisi riski qiymətləndirilir"
                        : "400 km · müstəqil saxlanılan nüsxə"}
                    </small>
                  </span>
                </div>
              </div>
              <div className="architecture-caption">
                <p>{s.text}</p>
                <span className="mono">WSFC + WITNESS KVORUMU</span>
              </div>
            </div>
          </div>
          <p className="fine-print">
            Bərpa ssenariləri izah məqsədi daşıyır. RPO və RTO keçid
            sınaqlarında yoxlanılmalı layihə hədəfləridir. Təqdimatdakı 1
            dəqiqədən az HA keçidi ölçülmüş nəticə deyil.
          </p>
        </section>
        <section className="evidence section-border" id="evidence">
          <div className="wrap">
            <div className="evidence-grid">
              <div>
                <p className="eyebrow">EKSPERİMENT</p>
                <h2>
                  Fərziyyələri yoxlayın.
                  <br />
                  <span>Sonra qərar verin.</span>
                </h2>
                <p className="muted evidence-description">
                  Lokal Log Shipping sınağı planlı köçürmə ilə sıfıra yaxın itki
                  tələbi arasındakı fərqi göstərdi.
                </p>
                <details>
                  <summary>
                    Sınaq mühitinə bax <span>+</span>
                  </summary>
                  <p>
                    SQL Server 2025 (17.0.1155.3). Bir noutbukda iki instansiya:
                    localhost və localhost\SQL_SEC. CaspianBank_Test bazası FULL
                    bərpa rejimindədir; cədvəl: TransactionsLog. Backup, Copy və
                    Restore tapşırıqları hər dəqiqə işləyir. Ehtiyat baza
                    Standby / Read-Only rejimindədir.
                  </p>
                </details>
              </div>
              <div className="experiment">
                <div className="experiment-top">
                  <span className="eyebrow">ÖLÇÜLƏN REPLİKASİYA GECİKMƏSİ</span>
                  <span className="mono">LOKAL SINAQ</span>
                </div>
                <div className="large-metric">
                  2<span>dəq</span> 21<span>san</span>
                </div>
                <div className="timeline">
                  <div>
                    <i />
                    <span className="mono">19:29:01</span>
                    <strong>Sətirlər yazıldı</strong>
                    <small>Əsas: 4 sətir</small>
                  </div>
                  <div>
                    <i />
                    <span className="mono">19:30:27</span>
                    <strong>Hələ çatmayıb</strong>
                    <small>Ehtiyat: 2 sətir</small>
                  </div>
                  <div>
                    <i />
                    <span className="mono">19:31:22</span>
                    <strong>Sətirlər göründü</strong>
                    <small>Ehtiyat: 4 sətir</small>
                  </div>
                </div>
                <p>
                  Bu sınaqda 15 dəqiqəlik DR həddinin daxilindədir.
                  <br />
                  <strong>HA üçün sıfıra yaxın itki tələbini ödəmir.</strong>
                </p>
                <span className="fine-print">
                  Lokal müşahidədir; istehsal mühiti üçün DR ölçməsi deyil.
                </span>
              </div>
            </div>
            <RecoveryChart />
            <details className="comparison">
              <summary>
                <span>Niyə Enterprise Always On?</span>
                <span className="summary-hint">
                  Dörd yanaşmanı müqayisə edin <b>+</b>
                </span>
              </summary>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Yanaşma</th>
                      <th>Lokal HA</th>
                      <th>Uzaq DR</th>
                      <th>Hesabatlar</th>
                      <th>Əsas məhdudiyyət</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Log Shipping</td>
                      <td>Məlumat itkisi var</td>
                      <td>Planlı bərpa</td>
                      <td>Bərpa zamanı kəsilir</td>
                      <td>Əl ilə keçid</td>
                    </tr>
                    <tr>
                      <td>FCI + Log Shipping</td>
                      <td>Ortaq yaddaş</td>
                      <td>Planlı bərpa</td>
                      <td>Yalnız Standby</td>
                      <td>SAN asılılığı</td>
                    </tr>
                    <tr className="recommended">
                      <td>
                        Enterprise Always On AG <small>TÖVSİYƏ OLUNUR</small>
                      </td>
                      <td>Sinxron</td>
                      <td>Asinxron</td>
                      <td>Oxuna bilən nüsxə</td>
                      <td>Yüksək lisenziya xərci</td>
                    </tr>
                    <tr>
                      <td>Hibrid AG + Log Shipping</td>
                      <td>Sinxron</td>
                      <td>Planlı bərpa</td>
                      <td>Oxuna bilən nüsxə</td>
                      <td>İki texnologiya</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="fine-print">
                Standard Basic AG hər qrupda iki nüsxə və bir baza ilə
                məhdudlaşır; ehtiyat nüsxəsi oxunmur. Təklif olunan arxitektura
                Enterprise imkanları tələb edir.
              </p>
            </details>
          </div>
        </section>
        <Details />
        <section className="investment wrap" id="investment">
          <div className="section-heading">
            <div>
              <p className="eyebrow">İQTİSADİ ƏSASLANDIRMA</p>
              <h2>Davamlı işləməyə investisiya edin.</h2>
            </div>
            <p className="muted">
              Şəffaf xərc modeli.
              <br />
              Mərhələli tətbiq planı.
            </p>
          </div>
          <div className="investment-grid">
            <div className="cost-panel">
              <div className="eyebrow">ENTERPRISE LİSENZİYA HESABLAMASI</div>
              <strong className="cost">$241,968</strong>
              <p>
                İki aktiv, 16 nüvəli server.
                <br />
                SA şərtləri ilə bir passiv DR nüsxəsi.
              </p>
              <div className="cost-table">
                <div>
                  <span>SQL Server 2022 / 2 nüvəlik paket</span>
                  <span>Təqdimatdakı qiymətlər</span>
                </div>
                <div>
                  <span>Standard</span>
                  <strong>$3,945</strong>
                </div>
                <div>
                  <span>Enterprise</span>
                  <strong>$15,123</strong>
                </div>
                <div>
                  <span>Standard · iki aktiv 16 nüvəli server</span>
                  <strong>$63,120</strong>
                </div>
              </div>
              <p className="fine-print">
                Təqdimatdakı tarixi hesablamadır; cari kommersiya təklifi deyil.
                SA, infrastruktur, vergi və tətbiq xərcləri daxil deyil.
                Satınalmadan əvvəl passiv DR və lisenziya şərtləri
                dəqiqləşdirilməlidir.
              </p>
            </div>
            <div className="roadmap">
              <h3>Səkkiz həftə. Dörd mərhələ.</h3>
              {[
                [
                  "01–02",
                  "Təməli hazırlayın",
                  "Lisenziya, iki fiber xəttin sınağı, WSFC və Witness.",
                ],
                [
                  "03–04",
                  "Arxitekturanı yoxlayın",
                  "AG replikasiyası və Read-Only Routing sınaqları.",
                ],
                [
                  "05–06",
                  "Məlumatları köçürün",
                  "1,5 TB sıxılmış seeding və Listener keçidi.",
                ],
                [
                  "07–08",
                  "Yoxlayın və işə salın",
                  "Keçid sınaqları, qəbul və canlı istismar.",
                ],
              ].map(([w, t, d]) => (
                <div className="roadmap-step" key={w}>
                  <span className="mono">HƏFTƏ {w}</span>
                  <div>
                    <strong>{t}</strong>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
              <div className="drill-note">
                Rüblük bərpa sınaqları. Qeydə alınmış RPO və RTO.
              </div>
            </div>
          </div>
          <details className="risk-details">
            <summary>
              Əməliyyat risklərinə nəzarət <span>+</span>
            </summary>
            <div className="risk-grid">
              <p>
                <strong>Şəbəkə gecikməsi</strong>İki müstəqil fiber xətt; &lt; 2
                ms SLA hədəfinin yoxlanılması.
              </p>
              <p>
                <strong>Split-brain riskinin qarşısı</strong>Bulud və ya fayl
                paylaşımı Witness kvorumu ilə WSFC.
              </p>
              <p>
                <strong>İlkin köçürmə</strong>Həftəsonu sıxılmış seeding; yaddaş
                və ötürmə imkanlarının yoxlanılması.
              </p>
              <p>
                <strong>Bərpanın idarə edilməsi</strong>Sinxron HA-da avtomatik
                keçid; DR üçün CTO və baş DBA qərarı.
              </p>
            </div>
          </details>
        </section>
        <section className="closing section-border">
          <div className="closing-orbits" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap closing-inner">
            <p className="eyebrow">NÖVBƏTİ ADDIMA HAZIR</p>
            <h2>
              Növbəti əməliyyatı
              <br />
              <span>qoruyun.</span>
            </h2>
            <p>Bir arxitektura. Üç mərkəz. Daha etibarlı təməl.</p>
            <div className="closing-actions">
              <button className="button" onClick={() => setPresent(true)}>
                Təqdimatı başlat
              </button>
              <a className="ghost" href="/Caspian-HA-DR.pptx" download>
                Slaydları yüklə
              </a>
            </div>
            <span className="closing-note mono">
              CASPIAN BANK · HA / DR TƏKLİFİ
            </span>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div className="footer-main">
          <Brand />
          <p>Akademik arxitektura layihəsi · Qrup 546</p>
          <a href="#overview">Əvvələ qayıt</a>
        </div>
        <details className="sources">
          <summary>
            Komanda və mənbələr <span>+</span>
          </summary>
          <p>Nəzrin · Səidə · Tahir · Yunis · Ramal</p>
          <div className="source-links">
            {[
              [
                "Availability Groups haqqında",
                "https://learn.microsoft.com/sql/database-engine/availability-groups/windows/overview-of-always-on-availability-groups-sql-server",
              ],
              [
                "Failover Cluster Instances",
                "https://learn.microsoft.com/sql/sql-server/failover-clusters/windows/always-on-failover-cluster-instances-sql-server",
              ],
              [
                "SQL Server 2022 buraxılışları",
                "https://learn.microsoft.com/sql/sql-server/editions-and-supported-features-sql-server-2022",
              ],
              [
                "Log Shipping haqqında",
                "https://learn.microsoft.com/sql/database-engine/log-shipping/about-log-shipping-sql-server",
              ],
              [
                "SQL Server qiymət mənbəyi",
                "https://www.microsoft.com/en-us/sql-server/sql-server-2022-pricing",
              ],
            ].map(([t, h]) => (
              <a key={h} href={h} target="_blank" rel="noreferrer">
                {t}
              </a>
            ))}
          </div>
          <p className="fine-print">
            Təqdimat və izah sənədi əsasında hazırlanıb. Arxitektura hədəfləri
            və eksperiment nəticələri ayrıca göstərilir.
          </p>
        </details>
        <button
          className="content-slot-toggle"
          onClick={() => setSlots(!slots)}
          aria-expanded={slots}
        >
          Təqdimat üçün məzmun yerləri
        </button>
        {slots && (
          <div className="content-slots">
            <p className="muted">
              Növbəti slayd yeniləməsi üçün məzmun yerləri. Hazırkı bölmələr
              təqdimatınızdakı məlumatlarla doldurulub.
            </p>
            {Object.entries(contentSlots).map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <code>{v}</code>
              </div>
            ))}
          </div>
        )}
      </footer>
      {present && <Presentation onClose={() => setPresent(false)} />}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
