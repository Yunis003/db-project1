import { useEffect, useState } from "react";
import type { SlideVisualKind } from "../content";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function useCountUp(target: number, durationMs: number, disabled: boolean) {
  const [val, setVal] = useState(disabled ? target : 0);

  useEffect(() => {
    if (disabled) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setVal(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, disabled]);

  return val;
}

const STORY_BEATS = [
  { id: 0, label: "1. Ödəniş" },
  { id: 1, label: "2. Xəta" },
  { id: 2, label: "3. Son xəbər" },
] as const;

export function ScenarioCrashVisual({ paused }: { paused: boolean }) {
  const [beat, setBeat] = useState(0);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      setBeat((b) => (b + 1) % 3);
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const isError = beat >= 1;
  const isNews = beat === 2;

  return (
    <div className={`sv-card sv-story-crash ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">REAL SSENARİ · BAKI, 14:15</span>
        <div className="sv-sim-tabs" role="tablist" aria-label="Ssenari mərhələsi">
          {STORY_BEATS.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={beat === b.id}
              className={beat === b.id ? "active" : ""}
              onClick={() => setBeat(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 460 228"
        className="sv-story-svg"
        role="img"
        aria-label={
          beat === 0
            ? "Əlövsət dayı Caspian Bank tətbiqindən 450 manat köçürmə etməyə çalışır."
            : beat === 1
              ? "Bağlantı kəsilir, telefonda 503 xətası görünür və Əlövsət dayı əsəbiləşir."
              : "Son xəbər: Caspian Bank sistemi 3 saatdır çöküb."
        }
      >
        <defs>
          <radialGradient id="sc-glow-err" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e56b7d" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#e56b7d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sc-glow-ok" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9ec2f5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#9ec2f5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="390"
          cy="118"
          r="58"
          fill={isError ? "url(#sc-glow-err)" : "url(#sc-glow-ok)"}
          className="sc-ambient-halo"
        />

        {/* Comic Angry Grawlix Cloud above Əlövsət dayı when error hits */}
        {isError && (
          <g className="sc-curse-cloud">
            <circle cx="72" cy="70" r="3.2" fill="#f7eef0" />
            <circle cx="80" cy="61" r="4.8" fill="#f7eef0" />
            <path
              d="M28 46 C18 46, 14 35, 22 28 C20 18, 32 10, 44 15 C52 7, 70 7, 78 15 C90 10, 106 16, 105 28 C115 33, 112 48, 100 48 L34 48 C31 48, 29 47, 28 46 Z"
              fill="#fff5f7"
              stroke="#d95367"
              strokeWidth="1.6"
            />
            <text
              x="64"
              y="36"
              textAnchor="middle"
              fill="#b8253b"
              fontSize="15"
              fontWeight="800"
              letterSpacing="1.2"
            >
              #@%?!
            </text>
          </g>
        )}

        {/* Character: Əlövsət dayı (left) */}
        <g className={`sc-person ${isError ? "worried" : "calm"}`}>
          {/* Shoulders / vest + shirt */}
          <path
            d="M26 190 C28 152, 46 140, 67 140 C88 140, 106 152, 108 190 Z"
            fill="#273447"
            stroke="#597092"
            strokeWidth="1.2"
          />
          {/* White shirt V-collar */}
          <path d="M55 140 L67 166 L79 140 Z" fill="#e2ebf8" />
          {/* Neck */}
          <rect x="60" y="123" width="14" height="19" rx="7" fill="#e5b899" />
          {/* Ears */}
          <circle cx="44" cy="103" r="4.5" fill="#e5b899" />
          <circle cx="90" cy="103" r="4.5" fill="#e5b899" />
          {/* Head */}
          <circle cx="67" cy="101" r="23" fill="#efc2a3" />
          {/* Salt-and-pepper side hair (receding uncle look) */}
          <path
            d="M44 97 C44 85, 51 82, 54 88 C51 94, 48 99, 44 102 Z"
            fill="#485363"
          />
          <path
            d="M90 97 C90 85, 83 82, 80 88 C83 94, 86 99, 90 102 Z"
            fill="#485363"
          />
          <path
            d="M46 88 C52 78, 82 78, 88 88 C82 82, 52 82, 46 88 Z"
            fill="#6c788a"
            opacity="0.7"
          />
          {/* Eyes */}
          <circle cx="59" cy="100" r="2.2" fill="#18202c" />
          <circle cx="75" cy="100" r="2.2" fill="#18202c" />
          {/* Brows */}
          {isError ? (
            <>
              <path
                d="M52 93 L64 97"
                stroke="#2c3543"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M82 93 L70 97"
                stroke="#2c3543"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <path
                d="M54 94 Q59 91 64 94"
                fill="none"
                stroke="#2c3543"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M70 94 Q75 91 80 94"
                fill="none"
                stroke="#2c3543"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </>
          )}
          {/* Iconic thick Azerbaijani mustache (bığ) */}
          <path
            d="M53 112 C56 106, 63 106, 67 109 C71 106, 78 106, 81 112 C76 113, 71 112, 67 111 C63 112, 58 113, 53 112 Z"
            fill="#36404f"
          />
          {/* Mouth below mustache */}
          {isError ? (
            <ellipse cx="67" cy="116" rx="4.5" ry="2.8" fill="#7c303a" />
          ) : (
            <path
              d="M62 115 Q67 119 72 115"
              fill="none"
              stroke="#7a4c42"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          )}
          <text x="67" y="210" textAnchor="middle" className="sc-label">
            Əlövsət dayı
          </text>
        </g>

        <g
          key={`phone-${beat}`}
          className={`sc-phone ${beat === 1 ? "shake" : ""}`}
        >
          <rect
            x="130"
            y="50"
            width="124"
            height="136"
            rx="14"
            fill="#0e1420"
            stroke={isError ? "#bf5061" : "#5d7699"}
            strokeWidth="1.5"
          />
          <rect x="174" y="57" width="36" height="4" rx="2" fill="#2c3a4f" />
          <text x="192" y="76" textAnchor="middle" className="sc-phone-brand">
            CASPIAN MOBILE
          </text>
          <text x="192" y="104" textAnchor="middle" className="sc-phone-amt">
            450.00 ₼
          </text>
          <text x="192" y="120" textAnchor="middle" className="sc-phone-sub">
            Təcili köçürmə
          </text>

          {!isError ? (
            <g className="sc-pay-btn">
              <rect
                x="146"
                y="134"
                width="92"
                height="30"
                rx="7"
                fill="#e7ecf3"
              />
              <text
                x="192"
                y="153"
                textAnchor="middle"
                fill="#0d121a"
                fontSize="11"
                fontWeight="600"
              >
                Göndərilir...
              </text>
            </g>
          ) : (
            <g className="sc-err-box">
              <rect
                x="142"
                y="132"
                width="100"
                height="38"
                rx="7"
                fill="#2b1218"
                stroke="#bf5061"
                strokeWidth="1"
              />
              <text
                x="192"
                y="148"
                textAnchor="middle"
                fill="#f8bcc5"
                fontSize="10.5"
                fontWeight="600"
              >
                × 503 XƏTA
              </text>
              <text
                x="192"
                y="162"
                textAnchor="middle"
                fill="#d89aa4"
                fontSize="8.5"
              >
                Sistem cavab vermir
              </text>
            </g>
          )}
        </g>

        <g>
          {!isError ? (
            <>
              <path
                d="M256 118 L346 118"
                pathLength={1}
                className="sc-conn-line ok"
              />
              {!paused && !reduced && (
                <circle r="4" fill="#d9ebff">
                  <animateMotion
                    dur="1.2s"
                    repeatCount="indefinite"
                    path="M256 118 L346 118"
                  />
                </circle>
              )}
            </>
          ) : (
            <>
              <path d="M256 118 L292 118" className="sc-conn-line broken" />
              <path d="M312 118 L346 118" className="sc-conn-line broken" />
              <g className="sc-crack-badge">
                <circle
                  cx="302"
                  cy="118"
                  r="11"
                  fill="#2c1218"
                  stroke="#d95c6f"
                  strokeWidth="1.4"
                />
                <text
                  x="302"
                  y="122"
                  textAnchor="middle"
                  fill="#ffbec8"
                  fontSize="13"
                  fontWeight="700"
                >
                  ×
                </text>
              </g>
            </>
          )}
        </g>

        <g className={`sc-server ${isError ? "down" : ""}`}>
          <rect
            x="352"
            y="72"
            width="76"
            height="92"
            rx="8"
            fill={isError ? "#1d1015" : "#111a28"}
            stroke={isError ? "#b84a5b" : "#566e8f"}
            strokeWidth="1.4"
          />
          {[88, 110, 132].map((y, idx) => (
            <g key={y}>
              <rect
                x="362"
                y={y}
                width="56"
                height="15"
                rx="3"
                fill={isError ? "#2b161c" : "#182436"}
                stroke={isError ? "#7d3540" : "#3a4d68"}
                strokeWidth="1"
              />
              <circle
                cx="408"
                cy={y + 7.5}
                r="2.4"
                fill={isError ? "#f27486" : idx === 0 ? "#9ce6be" : "#8fb3e8"}
              />
            </g>
          ))}
          <text
            x="390"
            y="184"
            textAnchor="middle"
            className={`sc-label ${isError ? "danger" : ""}`}
          >
            {isError ? "DC1 · ÇÖKDÜ" : "Caspian · DC1"}
          </text>
        </g>
      </svg>

      <div className={`sc-news-ticker ${isNews ? "show" : ""}`}>
        <span className="sc-news-pill mono">SON XƏBƏR</span>
        <p>
          Caspian Bank-ın əsas sistemi <strong>3 saatdır çöküb</strong> — kart
          və köçürmə əməliyyatları dayandı.
        </p>
      </div>
    </div>
  );
}

const GRAWLIX = ["#@%?!", "?!*%!", "?!?#"];

function ElovsetProblemVisual({ paused }: { paused: boolean }) {
  const skip = paused || prefersReducedMotion();
  const minutes = useCountUp(180, 850, skip);
  const [attempt, setAttempt] = useState(1);
  const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
  const mm = String(minutes % 60).padStart(2, "0");
  const curse = GRAWLIX[(attempt - 1) % GRAWLIX.length];

  return (
    <div className={`sv-card sv-saide-prob ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">ƏLÖVSƏT DAYI · QOŞULMA CƏHDİ</span>
        <button
          type="button"
          className="sv-retry-btn"
          onClick={() => setAttempt((a) => a + 1)}
        >
          Yenidən cəhd et ↻
        </button>
      </div>

      <div className="sv-prob-top">
        <div className="sv-big-clock mono" aria-label="3 saat dayanma">
          {hh}:{mm}:00
        </div>
        <div className="sv-prob-status">
          <span className="sv-badge danger">CƏHD #{attempt} · XƏTA</span>
          <small>Tək mərkəz (DC1) cavab vermir</small>
        </div>
      </div>

      <svg
        key={attempt}
        viewBox="0 0 460 176"
        className="sv-prob-svg"
        role="img"
        aria-label={`Əlövsət dayının ${attempt}-ci qoşulma cəhdi uğursuz oldu: DC1 bazası əlçatan deyil.`}
      >
        {/* Popping comic cloud above Əlövsət dayı */}
        <g className="sc-curse-cloud">
          <circle cx="52" cy="48" r="2.6" fill="#f7eef0" />
          <path
            d="M20 38 C12 38, 10 29, 16 24 C15 16, 26 9, 36 13 C44 6, 62 6, 68 13 C78 9, 92 14, 91 24 C99 28, 97 40, 86 40 L26 40 C23 40, 21 39, 20 38 Z"
            fill="#fff5f7"
            stroke="#d95367"
            strokeWidth="1.5"
          />
          <text
            x="53"
            y="29"
            textAnchor="middle"
            fill="#b8253b"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="1"
          >
            {curse}
          </text>
        </g>

        <rect
          x="14"
          y="54"
          width="126"
          height="92"
          rx="10"
          fill="#111826"
          stroke="#485d7a"
          strokeWidth="1.2"
        />
        {/* Əlövsət dayı mini avatar */}
        <circle cx="44" cy="84" r="14" fill="#efc2a3" />
        <path
          d="M30 82 C30 74, 35 72, 37 76 C35 80, 33 83, 30 85 Z"
          fill="#485363"
        />
        <path
          d="M58 82 C58 74, 53 72, 51 76 C53 80, 55 83, 58 85 Z"
          fill="#485363"
        />
        <path d="M36 79 L42 81" stroke="#2c3543" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M52 79 L46 81" stroke="#2c3543" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="40" cy="84" r="1.4" fill="#18202c" />
        <circle cx="48" cy="84" r="1.4" fill="#18202c" />
        <path
          d="M36 90 C38 87, 42 87, 44 89 C46 87, 50 87, 52 90 C49 91, 46 90, 44 90 C42 90, 39 91, 36 90 Z"
          fill="#36404f"
        />
        <text x="98" y="81" textAnchor="middle" fill="#eef4ff" fontSize="10.5" fontWeight="600">
          Əlövsət dayı
        </text>
        <text x="98" y="95" textAnchor="middle" fill="#8ea1bd" fontSize="9">
          450 ₼ ödəniş
        </text>
        <rect x="28" y="114" width="98" height="20" rx="5" fill="#2b1318" />
        <text x="77" y="127" textAnchor="middle" fill="#f7b7c0" fontSize="9.5" fontWeight="600">
          × Bağlantı yoxdur
        </text>

        <path
          d="M142 100 L272 100"
          stroke="#964955"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <g className="sp-bounce-packet">
          <rect
            x="152"
            y="87"
            width="62"
            height="24"
            rx="12"
            fill="#32151c"
            stroke="#df6578"
            strokeWidth="1.2"
          />
          <text
            x="183"
            y="102"
            textAnchor="middle"
            fill="#ffd0d7"
            fontSize="9.5"
            fontWeight="600"
          >
            TIMEOUT
          </text>
        </g>

        <line
          x1="276"
          y1="62"
          x2="276"
          y2="138"
          stroke="#d95c6f"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <rect
          x="300"
          y="48"
          width="146"
          height="104"
          rx="10"
          fill="#1b1015"
          stroke="#a84756"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <text x="373" y="76" textAnchor="middle" fill="#f8c2ca" fontSize="12" fontWeight="600">
          DC1 · 1,5 TB Baza
        </text>
        <text x="373" y="94" textAnchor="middle" fill="#c78a94" fontSize="9.5">
          Əsas server dayanıb
        </text>
        <rect x="318" y="110" width="110" height="26" rx="6" fill="#29161b" />
        <text x="373" y="126" textAnchor="middle" fill="#f0b67a" fontSize="9">
          + Hesabat yükü əsas bazada
        </text>
      </svg>
    </div>
  );
}

const DAMAGE_ALERTS = [
  "Kart ödənişləri rədd edilir → birbaşa komissiya itkisi",
  "Çağrı mərkəzi dolub → əməliyyat yükü və xərclər artır",
  "Sosial şəbəkələrdə şikayətlər → müştəri rəqib banka keçir",
];

export function BankDamageVisual({
  paused,
  compact = false,
}: {
  paused: boolean;
  compact?: boolean;
}) {
  const skip = paused || prefersReducedMotion();
  const mins = useCountUp(180, 900, skip);
  const dropPct = useCountUp(100, 800, skip);
  const [alertIdx, setAlertIdx] = useState(0);

  useEffect(() => {
    if (skip) return;
    const id = window.setInterval(() => {
      setAlertIdx((i) => (i + 1) % DAMAGE_ALERTS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [skip]);

  return (
    <div
      className={`sv-card sv-damage ${compact ? "compact" : ""} ${paused ? "sv-paused" : ""}`}
    >
      <div className="sv-head">
        <span className="mono">DAYANMANIN BİZNES ZƏRBƏSİ</span>
        <span className="sv-badge danger">3 SAAT · KRİTİK İTKİ</span>
      </div>

      <svg
        viewBox="0 0 420 132"
        className="sv-damage-svg"
        role="img"
        aria-label="Saat 14:15-də DC1 çökdükdən sonra 3 saat ərzində əməliyyat axını və etibar kəskin aşağı düşür."
      >
        <defs>
          <linearGradient id="dmg-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#df5c70" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#df5c70" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid */}
        {[26, 62, 98].map((y) => (
          <line
            key={y}
            x1="22"
            y1={y}
            x2="398"
            y2={y}
            stroke="#2a3446"
            strokeDasharray="3 5"
          />
        ))}

        {/* Red drop area */}
        <path
          d="M120 34 L152 84 L245 96 L392 106 L392 110 L120 110 Z"
          fill="url(#dmg-area)"
          className="dmg-area-fade"
        />

        {/* Normal green segment */}
        <path
          d="M26 36 L120 34"
          pathLength={1}
          className="dmg-line ok"
        />

        {/* Crash cliff red segment */}
        <path
          d="M120 34 L152 84 L245 96 L392 106"
          pathLength={1}
          className="dmg-line drop"
        />

        {/* Crash point marker */}
        <circle cx="120" cy="34" r="5" fill="#f0687d" className="dmg-pulse-dot" />
        <rect
          x="128"
          y="12"
          width="116"
          height="22"
          rx="5"
          fill="#2a1217"
          stroke="#b84a5b"
          strokeWidth="1"
        />
        <text x="186" y="26" textAnchor="middle" fill="#ffc2cb" fontSize="9.5" fontWeight="600">
          14:15 · DC1 çökdü
        </text>

        {/* Axis labels */}
        <text x="26" y="124" fill="#8292aa" fontSize="9" className="mono">
          14:00
        </text>
        <text x="120" y="124" fill="#f098a5" fontSize="9" className="mono" textAnchor="middle">
          14:15
        </text>
        <text x="255" y="124" fill="#8292aa" fontSize="9" className="mono" textAnchor="middle">
          15:45
        </text>
        <text x="392" y="124" fill="#f098a5" fontSize="9" className="mono" textAnchor="end">
          17:15 (+3 saat)
        </text>
      </svg>

      <div className="sv-dmg-tiles">
        <div className="sv-dmg-tile" style={{ ["--i" as string]: 0 }}>
          <strong className="mono">{mins} dəq</strong>
          <span>Dayanan əməliyyat</span>
        </div>
        <div className="sv-dmg-tile" style={{ ["--i" as string]: 1 }}>
          <strong className="mono">−{dropPct}%</strong>
          <span>Kart və köçürmə</span>
        </div>
        <div className="sv-dmg-tile warn" style={{ ["--i" as string]: 2 }}>
          <strong>↑ Yüksək</strong>
          <span>Cərimə &amp; etibar itkisi</span>
        </div>
      </div>

      <div className="sv-dmg-ticker" key={alertIdx} aria-live="polite">
        <span className="sv-dmg-dot" aria-hidden="true" />
        <span>{DAMAGE_ALERTS[alertIdx]}</span>
      </div>
    </div>
  );
}

function SlaTargetsVisual({ paused }: { paused: boolean }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  const animatePulses = !paused && !prefersReducedMotion();

  return (
    <div className={`sv-card sv-sla ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">İKİ SƏVİYYƏLİ QORUMA</span>
        <span className="sv-badge">SLA HƏDƏFLƏRİ</span>
      </div>
      <div className="sv-gauges">
        <div className="sv-gauge-box">
          <svg viewBox="0 0 120 120" className="sv-gauge-svg" aria-hidden="true">
            <circle className="sv-gauge-track" cx="60" cy="60" r={r} />
            <circle
              className="sv-gauge-arc ha"
              cx="60"
              cy="60"
              r={r}
              strokeDasharray={c}
              style={{ ["--dash-offset" as string]: c * 0.08 }}
            />
            <text x="60" y="57" className="sv-gauge-val">
              ≤ 5 dəq
            </text>
            <text x="60" y="74" className="sv-gauge-lbl">
              RPO ≈ 0
            </text>
          </svg>
          <strong>Lokal HA · 40 km</strong>
          <span>Sinxron · Avtomatik keçid</span>
        </div>
        <div className="sv-gauge-box">
          <svg viewBox="0 0 120 120" className="sv-gauge-svg" aria-hidden="true">
            <circle className="sv-gauge-track" cx="60" cy="60" r={r} />
            <circle
              className="sv-gauge-arc dr"
              cx="60"
              cy="60"
              r={r}
              strokeDasharray={c}
              style={{ ["--dash-offset" as string]: c * 0.25 }}
            />
            <text x="60" y="57" className="sv-gauge-val">
              ≤ 1 saat
            </text>
            <text x="60" y="74" className="sv-gauge-lbl">
              RPO ≤ 15 dəq
            </text>
          </svg>
          <strong>Uzaq DR · 400 km</strong>
          <span>Asinxron · CTO + DBA</span>
        </div>
      </div>

      {/* Live Dual-Lane Sync vs Async Signal Race */}
      <svg
        viewBox="0 0 420 74"
        className="sv-signal-race"
        aria-hidden="true"
      >
        <text x="8" y="20" fill="#9ce6be" fontSize="9.5" className="mono">
          40 KM · SİNXRON (&lt; 2 ms)
        </text>
        <text x="412" y="20" fill="#9ce6be" fontSize="9.5" className="mono" textAnchor="end">
          ✓ Dərhal təsdiq
        </text>
        <path d="M10 30 L410 30" stroke="#305446" strokeWidth="2" />
        {animatePulses && (
          <circle r="4" fill="#9ce6be">
            <animateMotion
              dur="1.15s"
              repeatCount="indefinite"
              path="M10 30 L410 30"
            />
          </circle>
        )}

        <text x="8" y="54" fill="#9fc2f5" fontSize="9.5" className="mono">
          400 KM · ASİNXRON DR
        </text>
        <text x="412" y="54" fill="#9fc2f5" fontSize="9.5" className="mono" textAnchor="end">
          Arxa planda köçürmə
        </text>
        <path
          d="M10 64 L410 64"
          stroke="#314766"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        {animatePulses && (
          <circle r="3.5" fill="#9fc2f5">
            <animateMotion
              dur="2.8s"
              repeatCount="indefinite"
              path="M10 64 L410 64"
            />
          </circle>
        )}
      </svg>
    </div>
  );
}

const SIM_MODES = [
  {
    id: "normal",
    label: "Normal",
    dc: ["primary", "reader", "ready"],
    roles: ["Əsas · R/W", "HA · Hesabat", "DR · Passiv"],
    links: ["l1", "sync", "a13", "ro"],
    caption: "Yazılar DC1-ə, hesabatlar DC2-yə yönlənir.",
  },
  {
    id: "ha",
    label: "DC1 qəzası",
    dc: ["offline", "primary", "ready"],
    roles: ["DC1 dayandı", "Yeni Əsas · R/W", "DR · Hazır"],
    links: ["l2", "a23"],
    caption: "Witness kvorumu təsdiqləyir · DC2 avtomatik əsas olur.",
  },
  {
    id: "dr",
    label: "Regional DR",
    dc: ["offline", "offline", "primary"],
    roles: ["DC1 dayandı", "DC2 dayandı", "DR Aktiv · R/W"],
    links: ["l3"],
    caption: "CTO və baş DBA 400 km uzaqdakı DC3-ü aktivləşdirir.",
  },
] as const;

function FailoverSimVisual({ paused }: { paused: boolean }) {
  const [modeIdx, setModeIdx] = useState(0);
  const mode = SIM_MODES[modeIdx];
  const animatePulses = !paused && !prefersReducedMotion();

  const paths: Record<string, { d: string; async?: boolean; report?: boolean }> = {
    l1: { d: "M210 56 L82 146" },
    l2: { d: "M210 56 L210 146" },
    l3: { d: "M210 56 L338 146" },
    sync: { d: "M112 178 L178 178" },
    a13: { d: "M82 212 Q210 258 338 212", async: true },
    a23: { d: "M242 178 L308 178", async: true },
    ro: { d: "M210 56 L210 146", report: true },
  };

  const nodes = [
    { x: 82, name: "DC1", sub: "Bakı" },
    { x: 210, name: "DC2", sub: "40 km" },
    { x: 338, name: "DC3", sub: "400 km" },
  ];

  return (
    <div className={`sv-card sv-sim ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">CANLI SİMULYASİYA</span>
        <div className="sv-sim-tabs" role="tablist" aria-label="Keçid rejimi">
          {SIM_MODES.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={modeIdx === i}
              className={modeIdx === i ? "active" : ""}
              onClick={() => setModeIdx(i)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 420 268"
        className="sv-sim-svg"
        role="img"
        aria-label={`AG Listener ssenarisi: ${mode.label}. ${mode.caption}`}
      >
        <rect
          x="130"
          y="16"
          width="160"
          height="40"
          rx="6"
          className="sv-sim-listener"
        />
        <text x="210" y="34" className="sv-sim-l-title">
          AG Listener
        </text>
        <text x="210" y="48" className="sv-sim-l-sub">
          Vahid bağlantı nöqtəsi
        </text>

        {modeIdx === 1 && (
          <g className="sim-witness-pop">
            <rect
              x="298"
              y="22"
              width="110"
              height="28"
              rx="14"
              fill="#11231d"
              stroke="#68b58f"
              strokeWidth="1.2"
            />
            <text
              x="353"
              y="39"
              textAnchor="middle"
              fill="#b8f2d2"
              fontSize="9.5"
              fontWeight="600"
            >
              ✓ Witness Kvorumu
            </text>
          </g>
        )}

        {modeIdx === 0 && (
          <g className="sim-witness-pop">
            <rect
              x="298"
              y="22"
              width="110"
              height="28"
              rx="14"
              fill="#111d2a"
              stroke="#5f86b5"
              strokeWidth="1.1"
            />
            <text
              x="353"
              y="39"
              textAnchor="middle"
              fill="#c5ddf8"
              fontSize="9.5"
              fontWeight="500"
            >
              Hesabatlar → DC2
            </text>
          </g>
        )}

        {Object.entries(paths).map(([key, p]) => {
          const active = (mode.links as readonly string[]).includes(key);
          return (
            <g key={key}>
              <path
                d={p.d}
                className={`sv-sim-path ${p.async ? "async" : ""} ${p.report ? "report" : ""} ${active ? "on" : ""}`}
              />
              {active && animatePulses && (
                <circle
                  r={p.report ? "3" : "3.5"}
                  className={p.report ? "sv-sim-pulse-ro" : "sv-sim-pulse"}
                >
                  <animateMotion
                    dur={p.async ? "2.6s" : p.report ? "2s" : "1.5s"}
                    repeatCount="indefinite"
                    path={p.d}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {nodes.map((n, i) => (
          <g key={n.name} className={`sv-sim-node ${mode.dc[i]}`}>
            <rect x={n.x - 44} y="146" width="88" height="66" rx="7" />
            <text x={n.x} y="168" className="sv-sim-n-title">
              {n.name}
            </text>
            <text x={n.x} y="184" className="sv-sim-n-sub">
              {n.sub}
            </text>
            <text x={n.x} y="201" className="sv-sim-n-role">
              {mode.roles[i]}
            </text>
          </g>
        ))}
      </svg>

      <p className="sv-sim-caption">{mode.caption}</p>
    </div>
  );
}

function LabTimelineVisual({ paused }: { paused: boolean }) {
  const skip = paused || prefersReducedMotion();
  const [step, setStep] = useState(skip ? 2 : 0);

  useEffect(() => {
    if (skip) {
      setStep(2);
      return;
    }
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % 3);
    }, 2400);
    return () => window.clearInterval(id);
  }, [skip]);

  const steps = [
    {
      time: "19:29:01",
      title: "Əsas bazaya yazıldı",
      meta: "Primary: 4 sətir · Secondary: 2 sətir",
      state: "ok",
    },
    {
      time: "19:30:27",
      title: "Ehtiyatda hələ yoxdur",
      meta: "Gecikmə davam edir · +1 dəq 26 san",
      state: "warn",
    },
    {
      time: "19:31:22",
      title: "Ehtiyatda göründü",
      meta: "Secondary: 4 sətir · +2 dəq 21 san",
      state: "done",
    },
  ];

  const secRows = step === 2 ? 4 : 2;

  return (
    <div className={`sv-card sv-lab ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">SQL SERVER 2025 · CANLI İZLƏMƏ</span>
        <button
          type="button"
          className="sv-retry-btn"
          onClick={() => setStep(0)}
        >
          Təkrar oynat ↻
        </button>
      </div>

      <div className="sv-lab-top">
        <div className="sv-lab-metric">
          2<span>dəq</span> 21<span>san</span>
        </div>
        <div className="sv-row-sync">
          <div>
            <span className="mono">Primary</span>
            <div className="sv-row-blocks" aria-label="Primary 4 sətir">
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className="on" />
              ))}
            </div>
          </div>
          <div>
            <span className="mono">Secondary</span>
            <div className="sv-row-blocks" aria-label={`Secondary ${secRows} sətir`}>
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className={i < secRows ? "on" : "lag"} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sv-lab-steps">
        {steps.map((s, i) => (
          <button
            type="button"
            key={s.time}
            onClick={() => setStep(i)}
            className={`sv-lab-step ${s.state} ${i === step ? "current" : ""}`}
            style={{ ["--i" as string]: i }}
          >
            <span className="sv-lab-dot" aria-hidden="true" />
            <div className="sv-lab-body">
              <span className="mono">{s.time}</span>
              <strong>{s.title}</strong>
              <small>{s.meta}</small>
            </div>
          </button>
        ))}
      </div>

      <div className={`sv-lab-alert ${step === 2 ? "flash" : ""}`}>
        Standby rejimində hər restore anında hesabat oxuyanları sistemdən atılır.
      </div>
    </div>
  );
}

function CompareBarsVisual({ paused }: { paused: boolean }) {
  const skip = paused || prefersReducedMotion();
  const dropPct = useCountUp(97, 800, skip);
  const rows = [
    { name: "Log Shipping", ha: false, dr: true, ro: false, auto: false },
    { name: "FCI + LS", ha: true, dr: true, ro: false, auto: false },
    { name: "Hibrid AG+LS", ha: true, dr: true, ro: true, auto: false },
    {
      name: "Enterprise AG",
      ha: true,
      dr: true,
      ro: true,
      auto: true,
      best: true,
    },
  ];
  return (
    <div className={`sv-card sv-compare ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">RTO AZALMASI</span>
        <span className="sv-badge ok">−{dropPct}% · 3 SAAT → ≤ 5 DƏQ</span>
      </div>
      <div className="sv-bars">
        <div className="sv-bar-row">
          <span>Əvvəlki dayanma</span>
          <div className="sv-bar-track">
            <div className="sv-bar-fill danger" style={{ width: "100%" }} />
            <em className="mono">180 dəq</em>
          </div>
        </div>
        <div className="sv-bar-row">
          <span>Enterprise AG · HA</span>
          <div className="sv-bar-track">
            <div className="sv-bar-fill ok" style={{ width: "6%" }} />
            <em className="mono">≤ 5 dəq</em>
          </div>
        </div>
      </div>
      <div className="sv-matrix" role="table" aria-label="Yanaşmaların müqayisəsi">
        <div className="sv-matrix-row head" role="row">
          <span role="columnheader">Yanaşma</span>
          <span role="columnheader">HA</span>
          <span role="columnheader">DR</span>
          <span role="columnheader">Hesabat</span>
          <span role="columnheader">Vahid</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.name}
            role="row"
            className={`sv-matrix-row ${r.best ? "best sheen" : ""}`}
            style={{ ["--i" as string]: i }}
          >
            <strong role="cell">{r.name}</strong>
            <span role="cell" className={r.ha ? "yes" : "no"}>
              {r.ha ? "✓" : "×"}
            </span>
            <span role="cell" className={r.dr ? "yes" : "no"}>
              {r.dr ? "✓" : "×"}
            </span>
            <span role="cell" className={r.ro ? "yes" : "no"}>
              {r.ro ? "✓" : "×"}
            </span>
            <span role="cell" className={r.auto ? "yes" : "no"}>
              {r.auto ? "✓" : "×"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BudgetCardVisual({ paused }: { paused: boolean }) {
  const skip = paused || prefersReducedMotion();
  const amount = useCountUp(241968, 850, skip);

  return (
    <div className={`sv-card sv-budget ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">LİSENZİYA MODELİ</span>
        <span className="sv-badge ok">SA · PASSİV DR QƏNAƏTİ</span>
      </div>
      <div className="sv-budget-total">
        ${amount.toLocaleString("en-US")}
      </div>

      {/* Animated License Flow Rail */}
      <svg viewBox="0 0 420 42" className="sv-lic-flow" aria-hidden="true">
        <path d="M56 21 L210 21" stroke="#536b8d" strokeWidth="2" />
        <path
          d="M210 21 L364 21"
          stroke="#4b856b"
          strokeWidth="2"
          strokeDasharray="4 5"
        />
        {!skip && (
          <>
            <circle r="3.5" fill="#cfe2ff">
              <animateMotion
                dur="1.4s"
                repeatCount="indefinite"
                path="M56 21 L210 21"
              />
            </circle>
            <circle r="3.5" fill="#9ce6be">
              <animateMotion
                dur="2.2s"
                repeatCount="indefinite"
                path="M210 21 L364 21"
              />
            </circle>
          </>
        )}
        <circle cx="56" cy="21" r="6" fill="#9ec0f2" />
        <circle cx="210" cy="21" r="6" fill="#9ec0f2" />
        <circle cx="364" cy="21" r="6" fill="#9ce6be" />
      </svg>

      <div className="sv-license-nodes">
        <div className="sv-lic-box active" style={{ ["--i" as string]: 0 }}>
          <span className="mono">DC1 · 16 NÜVƏ</span>
          <strong>$120,984</strong>
          <small>Enterprise Aktiv</small>
        </div>
        <div className="sv-lic-box active" style={{ ["--i" as string]: 1 }}>
          <span className="mono">DC2 · 16 NÜVƏ</span>
          <strong>$120,984</strong>
          <small>HA + Oxunan nüsxə</small>
        </div>
        <div className="sv-lic-box passive" style={{ ["--i" as string]: 2 }}>
          <span className="mono">DC3 · 400 KM</span>
          <strong>$0 əlavə*</strong>
          <small>Passiv DR · SA hüququ</small>
        </div>
      </div>
    </div>
  );
}

function RoiBalanceVisual({ paused }: { paused: boolean }) {
  return (
    <div className={`sv-card sv-roi ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">QƏNAƏT YOXSA RİSK?</span>
        <span className="sv-badge">BİZNES TƏRƏZİSİ</span>
      </div>

      {/* Animated Balance Scale SVG */}
      <svg
        viewBox="0 0 420 96"
        className="sv-roi-scale"
        role="img"
        aria-label="Bir 3 saatlıq dayanmanın ziyanı lisenziya fərqindən ağır gəlir."
      >
        <line x1="210" y1="86" x2="210" y2="38" stroke="#4f617a" strokeWidth="2.5" />
        <rect x="178" y="84" width="64" height="5" rx="2.5" fill="#4f617a" />
        <g className="roi-beam">
          <line
            x1="78"
            y1="40"
            x2="342"
            y2="40"
            stroke="#9fb5d6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="210" cy="40" r="5" fill="#dbe8fa" />
          {/* Left heavier pan: 3-hour outage loss */}
          <rect
            x="22"
            y="48"
            width="124"
            height="30"
            rx="6"
            fill="#2b1318"
            stroke="#c75365"
            strokeWidth="1.2"
          />
          <text x="84" y="66" textAnchor="middle" fill="#ffc4cd" fontSize="10" fontWeight="600">
            3 saat dayanma ziyanı
          </text>
          {/* Right lighter pan: Enterprise investment */}
          <rect
            x="274"
            y="48"
            width="124"
            height="30"
            rx="6"
            fill="#11221c"
            stroke="#61ad87"
            strokeWidth="1.2"
          />
          <text x="336" y="66" textAnchor="middle" fill="#c7f5dd" fontSize="10" fontWeight="600">
            Enterprise qoruma
          </text>
        </g>
      </svg>

      <div className="sv-roi-grid">
        <div className="sv-roi-col weak" style={{ ["--i" as string]: 0 }}>
          <span className="mono">STANDARD</span>
          <strong>$63,120</strong>
          <ul>
            <li>× Maksimum 2 server (DR yox)</li>
            <li>× Ehtiyat nüsxə oxunmur</li>
            <li>× Məlumat itkisi riski qalır</li>
          </ul>
        </div>
        <div className="sv-roi-col strong" style={{ ["--i" as string]: 1 }}>
          <span className="mono">ENTERPRISE AG</span>
          <strong>$241,968</strong>
          <ul>
            <li>✓ RPO ≈ 0 · RTO ≤ 5 dəq HA</li>
            <li>✓ 3 mərkəz (40 km + 400 km)</li>
            <li>✓ Ayrı hesabat + vahid idarəetmə</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function RoadmapStepperVisual({ paused }: { paused: boolean }) {
  const [active, setActive] = useState(0);
  const phases = [
    { w: "Həftə 1–2", title: "Təməl", desc: "Lisenziya, 2 fiber xətt, WSFC + Witness" },
    { w: "Həftə 3–4", title: "Sınaq", desc: "AG replikasiyası və Read-Only Routing" },
    { w: "Həftə 5–6", title: "Köçürmə", desc: "Həftəsonu 1,5 TB sıxılmış seeding" },
    { w: "Həftə 7–8", title: "Canlı keçid", desc: "Keçid sınaqları və rüblük təlim planı" },
  ];

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % phases.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [paused, phases.length]);

  return (
    <div className={`sv-card sv-roadmap ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">8 HƏFTƏLİK İCRA PLANI</span>
        <span className="sv-badge">SIFIR SÜRPRİZ</span>
      </div>
      <div className="sv-steps-list">
        {phases.map((p, i) => (
          <button
            key={p.w}
            type="button"
            className={`sv-step-item ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="mono">{p.w}</span>
            <div>
              <strong>{p.title}</strong>
              <small>{p.desc}</small>
            </div>
          </button>
        ))}
      </div>
      <div className="sv-shields">
        <span>2 fiber &lt; 2 ms</span>
        <span>Witness kvorumu</span>
        <span>Rüblük drill</span>
      </div>
    </div>
  );
}

export function ResultThumbsUpVisual({
  paused,
  compact = false,
}: {
  paused: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`sv-card sv-result ${compact ? "compact" : ""} ${paused ? "sv-paused" : ""}`}
    >
      <svg
        viewBox="0 0 460 248"
        className="sv-result-svg"
        role="img"
        aria-label="Gülümsəyən Əlövsət dayı əlində əla işarəsi göstərir və deyir: Bu proqram dəhşətdieee, işlədin! 450 manatlıq köçürmə 0.4 saniyəyə uğurla tamamlanıb."
      >
        <defs>
          <radialGradient id="res-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8be0b2" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#9ec2f5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0c1017" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Layer 3: Ambient breathing aura */}
        <circle cx="146" cy="130" r="102" fill="url(#res-aura)" className="res-aura" />

        {/* Illustrated Happy Beaming Əlövsət dayı */}
        <g className="res-girl">
          {/* Shoulders / modern vest & jacket */}
          <path
            d="M78 232 C82 176, 106 156, 140 156 C174 156, 196 176, 200 232 Z"
            fill="#25364a"
            stroke="#6e91b8"
            strokeWidth="1.4"
          />
          {/* White shirt V-collar */}
          <path d="M124 156 L140 190 L156 156 Z" fill="#e9f2fc" />
          {/* Neck */}
          <rect x="131" y="132" width="18" height="26" rx="9" fill="#e5b899" />
          {/* Ears */}
          <circle cx="108" cy="104" r="6" fill="#e5b899" />
          <circle cx="172" cy="104" r="6" fill="#e5b899" />
          {/* Head */}
          <circle cx="140" cy="102" r="32" fill="#efc2a3" />
          {/* Salt-and-pepper side hair */}
          <path
            d="M108 98 C108 82, 118 76, 122 86 C118 94, 113 101, 108 104 Z"
            fill="#485363"
          />
          <path
            d="M172 98 C172 82, 162 76, 158 86 C162 94, 167 101, 172 104 Z"
            fill="#485363"
          />
          <path
            d="M111 86 C120 71, 160 71, 169 86 C160 77, 120 77, 111 86 Z"
            fill="#6c788a"
            opacity="0.72"
          />
          {/* Happy arched brows */}
          <path
            d="M120 90 Q127 84 134 90"
            fill="none"
            stroke="#2c3543"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M146 90 Q153 84 160 90"
            fill="none"
            stroke="#2c3543"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Joyful smiling eyes */}
          <path
            d="M122 100 Q127 94 132 100"
            fill="none"
            stroke="#18202c"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M148 100 Q153 94 158 100"
            fill="none"
            stroke="#18202c"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Warm rosy cheeks */}
          <ellipse cx="120" cy="109" rx="5.5" ry="3" fill="#e5978d" opacity="0.38" />
          <ellipse cx="160" cy="109" rx="5.5" ry="3" fill="#e5978d" opacity="0.38" />
          {/* Iconic thick Azerbaijani mustache (bığ) */}
          <path
            d="M121 116 C126 108, 134 108, 140 112 C146 108, 154 108, 159 116 C153 118, 146 116, 140 115 C134 116, 127 118, 121 116 Z"
            fill="#36404f"
          />
          {/* Big happy smile under mustache */}
          <path
            d="M130 120 Q140 130 150 120"
            fill="none"
            stroke="#7f433d"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Layer 1 (Primary): Animated Raised Arm + Thumbs-Up ("Əla") */}
          <g className="res-thumb-arm">
            <path
              d="M184 192 L220 152"
              stroke="#25364a"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M184 192 L220 152"
              stroke="#6e91b8"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.6"
            />
            <circle cx="224" cy="146" r="9.5" fill="#e5b899" />
            <g transform="translate(214, 112)">
              <rect
                x="6"
                y="18"
                width="26"
                height="24"
                rx="8"
                fill="#efc2a3"
                stroke="#c49474"
                strokeWidth="1.2"
              />
              <path
                d="M21 24 H31 M21 30 H31 M21 36 H30"
                stroke="#c49474"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M10 21 C9 9, 13 1, 19 1 C24 1, 25 8, 22 18 Z"
                fill="#efc2a3"
                stroke="#c49474"
                strokeWidth="1.2"
              />
            </g>

            {/* Layer 2 (Secondary): Sparkle rays around thumb */}
            <g className="res-sparkles">
              <path d="M232 102 L232 90" pathLength={1} className="res-sparkle" />
              <path d="M245 107 L254 99" pathLength={1} className="res-sparkle" />
              <path d="M218 107 L209 99" pathLength={1} className="res-sparkle" />
            </g>
          </g>
        </g>

        {/* Clean 2-Line Success Toast */}
        <g className="res-toast">
          <rect
            x="266"
            y="38"
            width="176"
            height="54"
            rx="11"
            fill="#10211c"
            stroke="#5ea882"
            strokeWidth="1.3"
          />
          <circle cx="290" cy="65" r="11" fill="#2c6f51" />
          <path
            d="M285.5 65 L289 68.5 L295 61.5"
            fill="none"
            stroke="#e9fff3"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="310" y="61" fill="#e6fff1" fontSize="12" fontWeight="600">
            450.00 ₼ ödənildi
          </text>
          <text x="310" y="77" fill="#9cd3b5" fontSize="9.5">
            0.4 san · Sistem aktiv
          </text>
        </g>

        {/* Əlövsət dayı Speech Bubble */}
        <g className="res-ela-pill">
          <path
            d="M266 124 C266 116, 272 110, 280 110 H428 C436 110, 442 116, 442 124 V162 C442 170, 436 176, 428 176 H280 C272 176, 266 170, 266 162 V148 L254 142 L266 135 Z"
            fill="#142334"
            stroke="#85b1e4"
            strokeWidth="1.3"
          />
          <text
            x="354"
            y="138"
            textAnchor="middle"
            fill="#f0f6ff"
            fontSize="11.5"
            fontWeight="600"
          >
            “Bu proqram dəhşətdieee,
          </text>
          <text
            x="354"
            y="157"
            textAnchor="middle"
            fill="#9ce6be"
            fontSize="12"
            fontWeight="700"
          >
            işlədin!”
          </text>
        </g>
      </svg>

      <div className="sv-result-slogan">
        Sağlam və etibarlı sistem üçün bizə güvənin.
      </div>
    </div>
  );
}

export default function SlideVisual({
  kind,
  paused,
}: {
  kind: SlideVisualKind;
  paused: boolean;
}) {
  switch (kind) {
    case "scenario-crash":
      return <ScenarioCrashVisual paused={paused} />;
    case "elovset-problem":
      return <ElovsetProblemVisual paused={paused} />;
    case "bank-damage":
      return <BankDamageVisual paused={paused} />;
    case "sla-targets":
      return <SlaTargetsVisual paused={paused} />;
    case "failover-sim":
      return <FailoverSimVisual paused={paused} />;
    case "lab-timeline":
      return <LabTimelineVisual paused={paused} />;
    case "compare-bars":
      return <CompareBarsVisual paused={paused} />;
    case "budget-card":
      return <BudgetCardVisual paused={paused} />;
    case "roi-balance":
      return <RoiBalanceVisual paused={paused} />;
    case "roadmap-stepper":
      return <RoadmapStepperVisual paused={paused} />;
    case "result-thumbsup":
      return <ResultThumbsUpVisual paused={paused} />;
  }
}
