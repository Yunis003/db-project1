import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { pillars, scenarios, chapters } from "./content";
import Brand from "./components/Brand";
import Orbit from "./components/Orbit";
import Presentation from "./components/Presentation";
import RecoveryChart from "./components/RecoveryChart";
import ScrollStory from "./components/ScrollStory";
import Details from "./components/Details";
import {
  BankDamageVisual,
  ResultThumbsUpVisual,
} from "./components/SlideVisual";
import "./styles.css";

function App() {
  const [pillar, setPillar] = useState(0);
  const [scenario, setScenario] = useState(0);
  const [presentSlide, setPresentSlide] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("overview");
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
              ["pitch-flow", "Axın"],
              ["story", "Necə işləyir"],
              ["architecture", "Arxitektura"],
              ["evidence", "Sübut"],
              ["investment", "İnvestisiya"],
              ["result", "Nəticə"],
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
          <button
            type="button"
            className="nav-cta"
            onClick={() => setPresentSlide(0)}
          >
            Təqdimatı aç{" "}
            <span className="play-mark" aria-hidden="true">
              ▷
            </span>
          </button>
          <button
            type="button"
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
              <span className="tiny-line" /> CASPIAN BANK · FASİLƏSİZLİK TƏKLİFİ
            </p>
            <h1>
              Fasiləsizliyə
              <br />
              <span>hesablanıb.</span>
            </h1>
            <p className="hero-description">
              3 saatlıq dayanmanı dəqiqələrə endirin.
              <br />
              3 mərkəz. 1 vahid arxitektura.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="button"
                onClick={() => setPresentSlide(0)}
              >
                Satış təqdimatını başlat
              </button>
              <a className="text-button" href="#architecture">
                Arxitekturaya bax →
              </a>
            </div>
            <div className="hero-note">
              <span>ENTERPRISE ALWAYS ON AG</span>
              <span>1,5 TB ƏSAS BANK BAZASI · 40 KM HA + 400 KM DR</span>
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

        <section className="pitch-flow wrap reveal" id="pitch-flow">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TƏQDİMAT AXINI</p>
              <h2>Girişdən nəticəyə: 7 mərhələ.</h2>
            </div>
            <p className="muted">
              Real ssenaridən yekun qərara.
              <br />
              İstənilən bölmədən təqdimatı açın.
            </p>
          </div>
          <div className="chapter-strip">
            {chapters.map((ch, i) => (
              <button
                key={ch.id}
                type="button"
                className="chapter-card"
                style={{ ["--i" as string]: i }}
                onClick={() => setPresentSlide(ch.startSlide)}
              >
                <span className="chapter-card-num mono">{ch.num}</span>
                <strong>{ch.label}</strong>
                <p>{ch.summary}</p>
                <span className="chapter-card-cta mono">Bölməni aç →</span>
              </button>
            ))}
          </div>
        </section>

        <section className="problem wrap reveal">
          <p className="eyebrow">DAYANMANIN QİYMƏTİ</p>
          <div className="problem-row">
            <h2>
              3 saatlıq dayanma.
              <br />
              <span>Etibar itkisi üçün yetərlidir.</span>
            </h2>
            <div>
              <p>
                Server nasazlığı 1,5 TB əsas bank bazasını 3 saat dayandırdı.
              </p>
              <p className="muted">
                Yalnız backup bu riski bağlamır — hazır nüsxə və avtomatik keçid
                lazımdır.
              </p>
            </div>
          </div>
          <div className="problem-damage-wrap">
            <BankDamageVisual paused={false} compact />
          </div>
          <div className="context-line">
            <span>BİZNES TƏLƏBİ</span>
            <span>Lokal HA, uzaq DR, ayrı hesabatlar və şəffaf büdcə.</span>
            <a href="#pillars">4 tələbə bax</a>
          </div>
        </section>

        <section className="pillars section-border reveal" id="pillars">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">VAHİD FASİLƏSİZLİK STRATEGİYASI</p>
                <h2>Dörd tələb. Bir arxitektura.</h2>
              </div>
              <p className="muted">
                Sinxron HA, uzaq DR,
                <br />
                ayrı hesabat və nəzarətli büdcə.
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
                  type="button"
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

        <section className="architecture wrap reveal" id="architecture">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ARXİTEKTURA</p>
              <h2>3 mərkəz. 1 vahid bağlantı.</h2>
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
                  type="button"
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
            RPO və RTO keçid sınaqlarında təsdiqlənməli layihə hədəfləridir.
          </p>
        </section>

        <section className="evidence section-border reveal" id="evidence">
          <div className="wrap">
            <div className="evidence-grid">
              <div>
                <p className="eyebrow">REAL SINAQ · SÜBUT</p>
                <h2>
                  Nəzəriyyə yox.
                  <br />
                  <span>Ölçülən fakt.</span>
                </h2>
                <p className="muted evidence-description">
                  SQL Server 2025-də lokal Log Shipping sınağı göstərdi ki,
                  planlı köçürmə HA tələbini ödəmir.
                </p>
                <details>
                  <summary>
                    Sınaq mühitinə bax <span>+</span>
                  </summary>
                  <p>
                    SQL Server 2025 (17.0.1155.3) · iki lokal instansiya ·
                    CaspianBank_Test (FULL) · TransactionsLog · 1 dəqiqəlik
                    Backup / Copy / Restore · Standby / Read-Only.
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
                  15 dəqiqəlik DR həddinə sığsa da,{" "}
                  <strong>HA üçün sıfır itki tələbini ödəmir.</strong>
                </p>
                <span className="fine-print">
                  Lokal müşahidədir; istehsal mühiti DR ölçməsi deyil.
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
                Standard Basic AG maksimum 2 nüsxə ilə məhdudlaşır və ehtiyat
                nüsxəsi oxunmur.
              </p>
            </details>
          </div>
        </section>

        <Details />

        <section className="investment wrap reveal" id="investment">
          <div className="section-heading">
            <div>
              <p className="eyebrow">İNVESTİSİYA VƏ İCRA</p>
              <h2>Şəffaf büdcə. 8 həftəlik start.</h2>
            </div>
            <p className="muted">
              2 aktiv lisenziya + 1 passiv DR.
              <br />
              Sıfır fasiləli mərhələli keçid.
            </p>
          </div>
          <div className="investment-grid">
            <div className="cost-panel">
              <div className="eyebrow">ENTERPRISE LİSENZİYA HESABLAMASI</div>
              <strong className="cost">$241,968</strong>
              <p>
                2 aktiv, 16 nüvəli server.
                <br />
                SA şərtləri ilə 1 passiv DR nüsxəsi.
              </p>
              <div className="cost-table">
                <div>
                  <span>SQL Server 2022 / 2 nüvəlik paket</span>
                  <span>Tarixi qiymət</span>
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
                  <span>Standard · 2 aktiv 16 nüvəli server</span>
                  <strong>$63,120</strong>
                </div>
              </div>
              <p className="fine-print">
                Tarixi SQL Server 2022 hesablamasıdır; SA, infrastruktur, vergi
                və xidmətlər daxil deyil.
              </p>
            </div>
            <div className="roadmap">
              <h3>Səkkiz həftə. Dörd mərhələ.</h3>
              {[
                [
                  "01–02",
                  "Təməl",
                  "Lisenziya, iki fiber xəttin sınağı, WSFC və Witness.",
                ],
                [
                  "03–04",
                  "Sınaq",
                  "AG replikasiyası və Read-Only Routing yoxlaması.",
                ],
                [
                  "05–06",
                  "Köçürmə",
                  "Həftəsonu 1,5 TB sıxılmış seeding və Listener keçidi.",
                ],
                [
                  "07–08",
                  "Canlı keçid",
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
                Rüblük bərpa təlimləri · qeydə alınmış faktiki RPO və RTO.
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
                ms SLA hədəfi.
              </p>
              <p>
                <strong>Split-brain qarşısı</strong>WSFC + Witness kvorumu.
              </p>
              <p>
                <strong>İlkin köçürmə</strong>Həftəsonu sıxılmış seeding.
              </p>
              <p>
                <strong>Bərpa idarəetməsi</strong>HA avtomatik; DR üçün CTO +
                baş DBA qərarı.
              </p>
            </div>
          </details>
        </section>

        <section className="closing section-border reveal" id="result">
          <div className="closing-orbits" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap closing-inner">
            <p className="eyebrow">NƏTİCƏ</p>
            <h2>
              Sağlam və etibarlı sistem
              <br />
              <span>üçün bizə güvənin.</span>
            </h2>
            <p>3 mərkəz · 8 həftə · fasiləsiz Caspian Bank.</p>
            <div className="closing-actions">
              <button
                type="button"
                className="button"
                onClick={() => setPresentSlide(0)}
              >
                Təqdimatı başlat
              </button>
              <a className="ghost" href="/Caspian-HA-DR.pptx" download>
                Slaydları yüklə
              </a>
            </div>
            <div className="closing-visual">
              <ResultThumbsUpVisual paused={false} compact />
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
          <p>Caspian Bank · Fasiləsizlik Təklifi · Qrup 546</p>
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
        </details>
      </footer>
      {presentSlide !== null && (
        <Presentation
          initialSlide={presentSlide}
          onClose={() => setPresentSlide(null)}
        />
      )}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
