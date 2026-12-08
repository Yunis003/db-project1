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

const DAMAGE_SCENARIOS = [
  {
    id: "1h",
    label: "1 saat",
    totalTenths: 45,
    endLabel: "15:15 (+1 saat)",
    curve: "M120 34 L168 58 L272 68 L392 74",
    area: "M120 34 L168 58 L272 68 L392 74 L392 108 L120 108 Z",
    ticker: "İlk saatda kart ödənişləri dayanır, çağrı mərkəzi dərhal dolur.",
    rows: [
      { label: "Əməliyyat & komissiya", val: "1,5M ₼", pct: 33 },
      { label: "Müştəri itkisi (churn)", val: "1,9M ₼", pct: 42 },
      { label: "Etibar & cərimə riski", val: "1,1M ₼", pct: 25 },
    ],
  },
  {
    id: "3h",
    label: "3 saat",
    totalTenths: 130,
    endLabel: "17:15 (+3 saat)",
    curve: "M120 34 L152 82 L245 95 L392 104",
    area: "M120 34 L152 82 L245 95 L392 104 L392 108 L120 108 Z",
    ticker: "3 saat dayanma: müştərilər rəqib banka keçir, brend etibarı zərbə alır.",
    rows: [
      { label: "Əməliyyat & komissiya", val: "4,2M ₼", pct: 32 },
      { label: "Müştəri itkisi (churn)", val: "5,8M ₼", pct: 45 },
      { label: "Etibar & cərimə riski", val: "3,0M ₼", pct: 23 },
    ],
  },
  {
    id: "6h",
    label: "6 saat",
    totalTenths: 285,
    endLabel: "20:15 (+6 saat)",
    curve: "M120 34 L142 92 L220 103 L392 107",
    area: "M120 34 L142 92 L220 103 L392 107 L392 108 L120 108 Z",
    ticker: "6 saat böhran: kütləvi müştəri axını və ağır tənzimləyici sanksiya riski.",
    rows: [
      { label: "Əməliyyat & komissiya", val: "8,8M ₼", pct: 31 },
      { label: "Müştəri itkisi (churn)", val: "12,7M ₼", pct: 44 },
      { label: "Etibar & cərimə riski", val: "7,0M ₼", pct: 25 },
    ],
  },
] as const;

export function BankDamageVisual({
  paused,
  compact = false,
}: {
  paused: boolean;
  compact?: boolean;
}) {
  const skip = paused || prefersReducedMotion();
  const [durIdx, setDurIdx] = useState(1); // Default: 3 saat (13,0 milyon ₼)
  const sc = DAMAGE_SCENARIOS[durIdx];
  const animatedTenths = useCountUp(sc.totalTenths, 650, skip);
  const formattedTotal = (animatedTenths / 10).toFixed(1).replace(".", ",");

  return (
    <div
      className={`sv-card sv-damage ${compact ? "compact" : ""} ${paused ? "sv-paused" : ""}`}
    >
      <div className="sv-head">
        <span className="mono">DAYANMA ZİYANI KALKULYATORU</span>
        <div className="sv-sim-tabs" role="tablist" aria-label="Dayanma müddəti">
          {DAMAGE_SCENARIOS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={durIdx === i}
              className={durIdx === i ? "active" : ""}
              onClick={() => setDurIdx(i)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sv-dmg-headline">
        <div className="sv-dmg-big mono" aria-live="polite">
          {formattedTotal} <span>milyon ₼</span>
        </div>
        <span className="sv-badge danger">
          {sc.label.toUpperCase()} · KUMULYATİV RİSK
        </span>
      </div>

      <svg
        key={sc.id}
        viewBox="0 0 420 124"
        className="sv-damage-svg"
        role="img"
        aria-label={`${sc.label} dayanma ssenarisində təxmini kumulyativ ziyan ${formattedTotal} milyon manatdır.`}
      >
        <defs>
          <linearGradient id="dmg-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#df5c70" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#df5c70" stopOpacity="0" />
          </linearGradient>
        </defs>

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

        <path d={sc.area} fill="url(#dmg-area)" className="dmg-area-fade" />
        <path d="M26 36 L120 34" pathLength={1} className="dmg-line ok" />
        <path d={sc.curve} pathLength={1} className="dmg-line drop" />

        <circle cx="120" cy="34" r="5" fill="#f0687d" className="dmg-pulse-dot" />
        <rect
          x="128"
          y="10"
          width="116"
          height="22"
          rx="5"
          fill="#2a1217"
          stroke="#b84a5b"
          strokeWidth="1"
        />
        <text x="186" y="24" textAnchor="middle" fill="#ffc2cb" fontSize="9.5" fontWeight="600">
          14:15 · DC1 çökdü
        </text>

        <text x="26" y="120" fill="#8292aa" fontSize="9" className="mono">
          14:00
        </text>
        <text x="120" y="120" fill="#f098a5" fontSize="9" className="mono" textAnchor="middle">
          14:15
        </text>
        <text x="392" y="120" fill="#f098a5" fontSize="9" className="mono" textAnchor="end">
          {sc.endLabel}
        </text>
      </svg>

      <div className="sv-dmg-breakdown" key={`rows-${sc.id}`}>
        {sc.rows.map((r, i) => (
          <div className="sv-dmg-row" key={r.label} style={{ ["--i" as string]: i }}>
            <div className="sv-dmg-row-head">
              <span>{r.label}</span>
              <strong className="mono">{r.val}</strong>
            </div>
            <div className="sv-dmg-track">
              <div
                className="sv-dmg-fill"
                style={{ width: `${Math.min(100, r.pct * 2)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="sv-dmg-ticker" key={`tick-${sc.id}`} aria-live="polite">
        <span className="sv-dmg-dot" aria-hidden="true" />
        <span>{sc.ticker}</span>
      </div>
    </div>
  );
}

function DbCylinder({
  x,
  y,
  name,
  sub,
  role,
  status,
}: {
  x: number;
  y: number;
  name: string;
  sub: string;
  role: string;
  status: "primary" | "reader" | "ready" | "offline";
}) {
  const isPrimary = status === "primary";
  const isReader = status === "reader";
  const isOffline = status === "offline";
  const stroke = isPrimary
    ? "#9ce6be"
    : isReader
      ? "#8cc0f5"
      : isOffline
        ? "#c95365"
        : "#4c5d78";
  const topFill = isPrimary
    ? "#1d3830"
    : isReader
      ? "#15283d"
      : isOffline
        ? "#291217"
        : "#121925";
  const bodyFill = isPrimary
    ? "#122621"
    : isReader
      ? "#0f1e30"
      : isOffline
        ? "#1c0e12"
        : "#0d131d";

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className={`db-cyl ${status}`}
    >
      {isPrimary && (
        <circle r="44" cx="0" cy="0" className="db-active-halo" />
      )}
      {isOffline && (
        <circle r="40" cx="0" cy="0" className="db-shockwave" />
      )}
      {/* 3-tier Database Cylinder */}
      <path
        d="M-28 -16 L-28 16 C-28 23, 28 23, 28 16 L28 -16 Z"
        fill={bodyFill}
        stroke={stroke}
        strokeWidth="1.5"
        strokeDasharray={isOffline ? "4 3" : undefined}
      />
      <path
        d="M-28 -4 C-28 3, 28 3, 28 -4"
        fill="none"
        stroke={stroke}
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path
        d="M-28 7 C-28 14, 28 14, 28 7"
        fill="none"
        stroke={stroke}
        strokeWidth="1.1"
        opacity="0.7"
      />
      <ellipse
        cx="0"
        cy="-16"
        rx="28"
        ry="8.5"
        fill={topFill}
        stroke={stroke}
        strokeWidth="1.5"
        strokeDasharray={isOffline ? "4 3" : undefined}
      />
      {/* Status LED */}
      <circle
        cx="16"
        cy="0"
        r="2.6"
        fill={
          isPrimary
            ? "#9ce6be"
            : isReader
              ? "#9ec2f5"
              : isOffline
                ? "#f26b7e"
                : "#6e829e"
        }
      />
      {/* Offline X badge */}
      {isOffline && (
        <g transform="translate(24, -22)">
          <circle r="9" fill="#321218" stroke="#e0586d" strokeWidth="1.3" />
          <text
            y="3.5"
            textAnchor="middle"
            fill="#ffd0d8"
            fontSize="11"
            fontWeight="700"
          >
            ×
          </text>
        </g>
      )}
      <text y="36" textAnchor="middle" className="db-name">
        {name} · <tspan className="db-sub">{sub}</tspan>
      </text>
      <text y="49" textAnchor="middle" className={`db-role ${status}`}>
        {role}
      </text>
    </g>
  );
}

function SlaTargetsVisual({ paused }: { paused: boolean }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const [selected, setSelected] = useState<"ha" | "dr">("ha");
  const [pingCount, setPingCount] = useState(1);
  const animatePulses = !paused && !prefersReducedMotion();

  const triggerPing = (mode?: "ha" | "dr") => {
    if (mode) setSelected(mode);
    setPingCount((n) => n + 1);
  };

  return (
    <div className={`sv-card sv-sla ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">İKİ SƏVİYYƏLİ QORUMA</span>
        <button
          type="button"
          className="sv-retry-btn"
          onClick={() => triggerPing()}
        >
          ⚡ Əməliyyat göndər
        </button>
      </div>

      <div className="sv-gauges">
        <button
          type="button"
          className={`sv-gauge-box interactive ${selected === "ha" ? "selected ha" : ""}`}
          onClick={() => triggerPing("ha")}
          aria-pressed={selected === "ha"}
        >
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
            <text x="60" y="73" className="sv-gauge-lbl">
              RPO ≈ 0
            </text>
          </svg>
          <strong>Lokal HA · 40 km</strong>
          <span>Sinxron · Avtomatik keçid</span>
        </button>

        <button
          type="button"
          className={`sv-gauge-box interactive ${selected === "dr" ? "selected dr" : ""}`}
          onClick={() => triggerPing("dr")}
          aria-pressed={selected === "dr"}
        >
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
            <text x="60" y="73" className="sv-gauge-lbl">
              RPO ≤ 15 dəq
            </text>
          </svg>
          <strong>Uzaq DR · 400 km</strong>
          <span>Asinxron · CTO + DBA</span>
        </button>
      </div>

      {/* Live Interactive Transaction Telemetry */}
      <div className="sla-telemetry" key={`${selected}-${pingCount}`}>
        <div className="sla-tel-head">
          <span className="mono">
            {selected === "ha"
              ? "40 KM · İKİ FİBER XƏTT · SİNXRON"
              : "400 KM · UZAQ MƏRKƏZ · ASİNXRON"}
          </span>
          <span className={`sv-badge ${selected === "ha" ? "ok" : ""}`}>
            {selected === "ha" ? "1.4 ms · RPO ≈ 0" : "DC1 dərhal təsdiqləyir"}
          </span>
        </div>
        <svg viewBox="0 0 420 52" className="sv-signal-race" aria-hidden="true">
          <rect x="6" y="10" width="70" height="30" rx="6" fill="#132234" stroke="#6c8cb5" />
          <text x="41" y="29" textAnchor="middle" fill="#eef5ff" fontSize="10.5" fontWeight="600">
            DC1 · Bakı
          </text>

          <rect
            x="334"
            y="10"
            width="80"
            height="30"
            rx="6"
            fill={selected === "ha" ? "#112821" : "#121f33"}
            stroke={selected === "ha" ? "#6ec79a" : "#6c96cc"}
          />
          <text x="374" y="29" textAnchor="middle" fill="#eef5ff" fontSize="10.5" fontWeight="600">
            {selected === "ha" ? "DC2 · 40 km" : "DC3 · 400 km"}
          </text>

          <path
            d="M78 25 L332 25"
            stroke={selected === "ha" ? "#4ca37b" : "#4b6f9e"}
            strokeWidth="2"
            strokeDasharray={selected === "dr" ? "5 5" : undefined}
          />
          {animatePulses && (
            <>
              <circle
                r="4.5"
                fill={selected === "ha" ? "#9ce6be" : "#9fc2f5"}
              >
                <animateMotion
                  dur={selected === "ha" ? "0.95s" : "2.2s"}
                  repeatCount="indefinite"
                  path="M78 25 L332 25"
                />
              </circle>
              {selected === "ha" && (
                <circle r="3.5" fill="#e6fff2">
                  <animateMotion
                    dur="0.95s"
                    begin="0.45s"
                    repeatCount="indefinite"
                    path="M332 25 L78 25"
                  />
                </circle>
              )}
            </>
          )}
        </svg>
        <p className="sla-tel-note">
          {selected === "ha"
            ? "Hər əməliyyat DC2-də təsdiqlənir — lokal qəzada avtomatik keçid, itki ≈ 0."
            : "Ödəniş gözləmədən DC1-də bitir; dəyişikliklər 400 km uzaqdakı DC3-ə axır."}
        </p>
      </div>
    </div>
  );
}

const SIM_MODES = [
  {
    id: "normal",
    label: "Normal",
    dc: ["primary", "reader", "ready"] as const,
    roles: ["Əsas DB · R/W", "HA + Hesabat", "DR · Passiv"],
    links: ["hub1", "sync12", "async13", "hub2ro"],
    badge: "Hesabatlar → DC2",
    badgeKind: "info" as const,
    caption: "Mərkəzi AG Listener yazıları DC1-ə, hesabatları DC2-yə yönləndirir.",
  },
  {
    id: "ha",
    label: "1-ci xəta",
    dc: ["offline", "primary", "ready"] as const,
    roles: ["DC1 çökdü", "Yeni Əsas DB", "DR · Hazır"],
    links: ["hub2", "async23"],
    badge: "✓ Witness Kvorumu",
    badgeKind: "ok" as const,
    caption: "1-ci xəta (DC1): Witness təsdiqləyir, trafik avtomatik DC2 bazasına keçir.",
  },
  {
    id: "dr",
    label: "2-ci xəta",
    dc: ["offline", "offline", "primary"] as const,
    roles: ["DC1 çökdü", "DC2 çökdü", "Regional Aktiv DB"],
    links: ["hub3"],
    badge: "CTO + Baş DBA",
    badgeKind: "warn" as const,
    caption: "2-ci xəta (Regional): Rəhbərlik qərarı ilə 400 km uzaqdakı DC3 işə düşür.",
  },
] as const;

function FailoverSimVisual({ paused }: { paused: boolean }) {
  const [modeIdx, setModeIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(false);
  const mode = SIM_MODES[modeIdx];
  const animatePulses = !paused && !prefersReducedMotion();

  useEffect(() => {
    if (!autoCycle || paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setModeIdx((i) => (i + 1) % SIM_MODES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [autoCycle, paused]);

  const selectMode = (i: number) => {
    setAutoCycle(false);
    setModeIdx(i);
  };

  // Hub center at (220, 126), DBs at DC1(78, 72), DC2(362, 72), DC3(220, 224)
  const paths: Record<string, { d: string; kind: "main" | "sync" | "async" | "ro" }> = {
    hub1: { d: "M186 112 Q132 88 108 78", kind: "main" },
    hub2: { d: "M254 112 Q308 88 332 78", kind: "main" },
    hub2ro: { d: "M254 112 Q308 88 332 78", kind: "ro" },
    hub3: { d: "M220 164 L220 198", kind: "main" },
    sync12: { d: "M108 62 Q220 26 332 62", kind: "sync" },
    async13: { d: "M82 114 Q118 196 188 222", kind: "async" },
    async23: { d: "M358 114 Q322 196 252 222", kind: "async" },
  };

  return (
    <div className={`sv-card sv-sim ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <div className="sv-sim-tabs" role="tablist" aria-label="Keçid rejimi">
          {SIM_MODES.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={modeIdx === i}
              className={modeIdx === i ? "active" : ""}
              onClick={() => selectMode(i)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`sv-retry-btn ${autoCycle ? "active" : ""}`}
          onClick={() => setAutoCycle((c) => !c)}
        >
          {autoCycle ? "Dayandır" : "⚡ Ardıcıl göstər"}
        </button>
      </div>

      <svg
        viewBox="0 0 440 286"
        className="sv-sim-svg"
        role="img"
        aria-label={`Dairəvi DB simulyasiyası: ${mode.label}. ${mode.caption}`}
      >
        <defs>
          <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9ec2f5" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#9ec2f5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer orbital ring connecting all 3 DBs */}
        <circle
          cx="220"
          cy="132"
          r="112"
          fill="none"
          stroke="#465873"
          strokeOpacity="0.28"
          strokeDasharray="3 7"
          className="db-orbit-ring"
        />
        <circle cx="220" cy="126" r="56" fill="url(#hub-glow)" />

        {/* Connection paths + live animated orbs */}
        {Object.entries(paths).map(([key, p]) => {
          const active = (mode.links as readonly string[]).includes(key);
          return (
            <g key={key}>
              <path
                d={p.d}
                className={`db-link ${p.kind} ${active ? "on" : ""}`}
              />
              {active && animatePulses && (
                <circle
                  r={p.kind === "main" ? "4" : "3"}
                  className={`db-orb ${p.kind}`}
                >
                  <animateMotion
                    dur={
                      p.kind === "sync"
                        ? "1.2s"
                        : p.kind === "main"
                          ? "1.1s"
                          : p.kind === "ro"
                            ? "1.9s"
                            : "2.6s"
                    }
                    repeatCount="indefinite"
                    path={p.d}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* Central Circle Hub: Əsas Giriş / AG Listener */}
        <g className="db-hub">
          <circle
            cx="220"
            cy="126"
            r="38"
            fill="#101826"
            stroke="#8cb0e0"
            strokeWidth="1.6"
          />
          <circle
            cx="220"
            cy="126"
            r="46"
            fill="none"
            stroke="#8cb0e0"
            strokeOpacity="0.32"
            strokeDasharray="4 6"
            className="db-hub-ring"
          />
          <text x="220" y="122" textAnchor="middle" fill="#f3f8ff" fontSize="10.5" fontWeight="600">
            AG Listener
          </text>
          <text x="220" y="136" textAnchor="middle" fill="#92a8c7" fontSize="8.5" className="mono">
            ƏSAS GİRİŞ
          </text>
        </g>

        {/* Dynamic Status Badge */}
        <g key={`badge-${mode.id}`} className="sim-witness-pop">
          <rect
            x="160"
            y="8"
            width="120"
            height="24"
            rx="12"
            fill={
              mode.badgeKind === "ok"
                ? "#10241d"
                : mode.badgeKind === "warn"
                  ? "#281b12"
                  : "#121e2e"
            }
            stroke={
              mode.badgeKind === "ok"
                ? "#68b58f"
                : mode.badgeKind === "warn"
                  ? "#d49b5a"
                  : "#6084b2"
            }
            strokeWidth="1.1"
          />
          <text
            x="220"
            y="23"
            textAnchor="middle"
            fill={
              mode.badgeKind === "ok"
                ? "#b8f2d2"
                : mode.badgeKind === "warn"
                  ? "#fad5a7"
                  : "#c5ddf8"
            }
            fontSize="9.5"
            fontWeight="600"
          >
            {mode.badge}
          </text>
        </g>

        {/* 3 Database Cylinder Nodes */}
        <DbCylinder
          x={78}
          y={74}
          name="DC1"
          sub="Bakı"
          role={mode.roles[0]}
          status={mode.dc[0]}
        />
        <DbCylinder
          x={362}
          y={74}
          name="DC2"
          sub="40 km"
          role={mode.roles[1]}
          status={mode.dc[1]}
        />
        <DbCylinder
          x={220}
          y={224}
          name="DC3"
          sub="400 km"
          role={mode.roles[2]}
          status={mode.dc[2]}
        />
      </svg>

      <p className="sv-sim-caption">{mode.caption}</p>
    </div>
  );
}

const LAB_STAGES = [
  {
    time: "19:29:01",
    lag: "00:00",
    job: "1. Backup (.trn)",
    title: "Əsas bazaya yazıldı",
    secRows: 2,
    readerCut: false,
    trnX: 118,
  },
  {
    time: "19:30:27",
    lag: "+01:26",
    job: "2. Copy (yoldadır)",
    title: "Ehtiyatda hələ yoxdur",
    secRows: 2,
    readerCut: false,
    trnX: 215,
  },
  {
    time: "19:31:22",
    lag: "+02:21",
    job: "3. Restore (Standby)",
    title: "Ehtiyatda göründü",
    secRows: 4,
    readerCut: true,
    trnX: 312,
  },
] as const;

function LabTimelineVisual({ paused }: { paused: boolean }) {
  const skip = paused || prefersReducedMotion();
  const [step, setStep] = useState(skip ? 2 : 0);
  const [running, setRunning] = useState(!skip);

  useEffect(() => {
    if (!running || skip) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % LAB_STAGES.length);
    }, 2300);
    return () => window.clearInterval(id);
  }, [running, skip]);

  const cur = LAB_STAGES[step];

  return (
    <div className={`sv-card sv-lab ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">SQL SERVER 2025 · İNTERAKTİV SINAQ</span>
        <button
          type="button"
          className="sv-retry-btn"
          onClick={() => {
            setStep(0);
            setRunning(true);
          }}
        >
          ▶ Sınağı işlət
        </button>
      </div>

      {/* Live DB-to-DB Log Shipping File Transfer SVG */}
      <svg
        viewBox="0 0 430 132"
        className="lab-sim-svg"
        role="img"
        aria-label={`Log Shipping sınağı: ${cur.time}, gecikmə ${cur.lag}, ${cur.job}.`}
      >
        {/* Primary DB */}
        <g transform="translate(56, 62)">
          <path
            d="M-26 -14 L-26 14 C-26 20, 26 20, 26 14 L26 -14 Z"
            fill="#122621"
            stroke="#8be0b2"
            strokeWidth="1.4"
          />
          <ellipse cx="0" cy="-14" rx="26" ry="7.5" fill="#1d3830" stroke="#8be0b2" strokeWidth="1.4" />
          <text y="34" textAnchor="middle" fill="#edf4ff" fontSize="10" fontWeight="600">
            Primary
          </text>
          <text y="46" textAnchor="middle" fill="#8fa2bc" fontSize="8.5" className="mono">
            4/4 sətir
          </text>
        </g>

        {/* Secondary DB */}
        <g transform="translate(374, 62)">
          <path
            d="M-26 -14 L-26 14 C-26 20, 26 20, 26 14 L26 -14 Z"
            fill={cur.readerCut ? "#281318" : "#121f33"}
            stroke={cur.readerCut ? "#e06074" : "#7ca4d6"}
            strokeWidth="1.4"
          />
          <ellipse
            cx="0"
            cy="-14"
            rx="26"
            ry="7.5"
            fill={cur.readerCut ? "#381820" : "#1a2b44"}
            stroke={cur.readerCut ? "#e06074" : "#7ca4d6"}
            strokeWidth="1.4"
          />
          <text y="34" textAnchor="middle" fill="#edf4ff" fontSize="10" fontWeight="600">
            Secondary
          </text>
          <text
            y="46"
            textAnchor="middle"
            fill={cur.secRows === 4 ? "#9ce6be" : "#f0b36c"}
            fontSize="8.5"
            className="mono"
          >
            {cur.secRows}/4 sətir
          </text>
        </g>

        {/* Track + 3 Checkpoints */}
        <line
          x1="86"
          y1="62"
          x2="344"
          y2="62"
          stroke="#394961"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        {[
          { x: 118, lbl: "Backup" },
          { x: 215, lbl: "Copy" },
          { x: 312, lbl: "Restore" },
        ].map((cp, idx) => (
          <g key={cp.lbl}>
            <circle
              cx={cp.x}
              cy="62"
              r="5"
              fill={idx <= step ? "#9ec2f5" : "#222c3d"}
              stroke="#5c7291"
            />
            <text x={cp.x} y="84" textAnchor="middle" fill="#889ab5" fontSize="8.5" className="mono">
              {cp.lbl}
            </text>
          </g>
        ))}

        {/* Animated travelling .trn log file packet */}
        <g
          className="lab-trn-packet"
          style={{ transform: `translateX(${cur.trnX}px)` }}
        >
          <rect
            x="-26"
            y="24"
            width="52"
            height="22"
            rx="5"
            fill="#19283e"
            stroke="#9ec2f5"
            strokeWidth="1.2"
          />
          <text x="0" y="38" textAnchor="middle" fill="#e8f2ff" fontSize="9" className="mono">
            log.trn
          </text>
        </g>

        {/* Live Lag Badge at top center */}
        <rect
          x="168"
          y="100"
          width="94"
          height="22"
          rx="11"
          fill={step === 2 ? "#2b1318" : "#131b27"}
          stroke={step === 2 ? "#d95c6f" : "#445773"}
        />
        <text
          x="215"
          y="114"
          textAnchor="middle"
          fill={step === 2 ? "#ffc2cb" : "#cfe0f7"}
          fontSize="9.5"
          className="mono"
          fontWeight="600"
        >
          Gecikmə: {cur.lag}
        </text>
      </svg>

      {/* Interactive Stage Buttons */}
      <div className="lab-stage-pills" role="tablist" aria-label="Sınaq mərhələləri">
        {LAB_STAGES.map((s, i) => (
          <button
            key={s.time}
            type="button"
            role="tab"
            aria-selected={i === step}
            className={`lab-stage-pill ${i === step ? "active" : ""}`}
            onClick={() => {
              setRunning(false);
              setStep(i);
            }}
          >
            <span className="mono">{s.time}</span>
            <strong>{s.title}</strong>
          </button>
        ))}
      </div>

      {/* Live Standby Reader Status */}
      <div className={`sv-lab-alert ${cur.readerCut ? "flash" : ""}`}>
        <strong>
          {cur.readerCut
            ? "× Hesabat istifadəçiləri sistemdən atıldı (Restore anı)"
            : "Standby hesabat oxuyur · Restore başlayanda kəsiləcək"}
        </strong>
      </div>
    </div>
  );
}

const COMPARE_OPTIONS = [
  {
    name: "Log Shipping",
    ha: false,
    dr: true,
    ro: false,
    auto: false,
    score: 1,
    rtoLabel: "15–40 dəq (əl ilə)",
    rtoPct: 24,
    verdict: "HA itkisi var · əl ilə keçid · hesabat kəsilir",
    best: false,
  },
  {
    name: "FCI + LS",
    ha: true,
    dr: true,
    ro: false,
    auto: false,
    score: 2,
    rtoLabel: "5–15 dəq (SAN riski)",
    rtoPct: 12,
    verdict: "Ortaq SAN diski tək nöqtə riski yaradır",
    best: false,
  },
  {
    name: "Hibrid AG+LS",
    ha: true,
    dr: true,
    ro: true,
    auto: false,
    score: 3,
    rtoLabel: "≤ 5 dəq HA · 2 sistem",
    rtoPct: 8,
    verdict: "Lisenziya xərci eynidir, amma ikiqat idarəetmə yükü",
    best: false,
  },
  {
    name: "Enterprise AG",
    ha: true,
    dr: true,
    ro: true,
    auto: true,
    score: 4,
    rtoLabel: "≤ 5 dəq (−97%)",
    rtoPct: 5,
    verdict: "Bütün 4 tələbi tək vahid sistemdə qarşılayır",
    best: true,
  },
] as const;

function CompareBarsVisual({ paused }: { paused: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState(3); // Default: Enterprise AG
  const sel = COMPARE_OPTIONS[selectedIdx];
  const r = 34;
  const c = 2 * Math.PI * r;
  const dashOffset = c * (1 - sel.score / 4);

  return (
    <div className={`sv-card sv-compare ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">İNTERAKTİV MÜQAYİSƏ</span>
        <span className="sv-badge ok">−97% RTO · 3 SAAT → ≤ 5 DƏQ</span>
      </div>

      <div className="sv-compare-split">
        {/* Left: Clickable 4-row matrix */}
        <div className="sv-matrix" role="table" aria-label="Yanaşmaların müqayisəsi">
          <div className="sv-matrix-row head" role="row">
            <span role="columnheader">Yanaşma</span>
            <span role="columnheader">HA</span>
            <span role="columnheader">DR</span>
            <span role="columnheader">RO</span>
            <span role="columnheader">1-Sys</span>
          </div>
          {COMPARE_OPTIONS.map((opt, i) => (
            <button
              type="button"
              key={opt.name}
              role="row"
              onClick={() => setSelectedIdx(i)}
              className={`sv-matrix-row clickable ${opt.best ? "best sheen" : ""} ${selectedIdx === i ? "selected" : ""}`}
            >
              <strong role="cell">{opt.name}</strong>
              <span role="cell" className={opt.ha ? "yes" : "no"}>
                {opt.ha ? "✓" : "×"}
              </span>
              <span role="cell" className={opt.dr ? "yes" : "no"}>
                {opt.dr ? "✓" : "×"}
              </span>
              <span role="cell" className={opt.ro ? "yes" : "no"}>
                {opt.ro ? "✓" : "×"}
              </span>
              <span role="cell" className={opt.auto ? "yes" : "no"}>
                {opt.auto ? "✓" : "×"}
              </span>
            </button>
          ))}
        </div>

        {/* Right: Animated Verdict & Score Inspector */}
        <div
          className={`sv-verdict-card ${sel.best ? "win" : "warn"}`}
          key={sel.name}
          aria-live="polite"
        >
          <svg viewBox="0 0 92 92" className="sv-score-svg" aria-hidden="true">
            <circle cx="46" cy="46" r={r} className="sv-gauge-track" />
            <circle
              cx="46"
              cy="46"
              r={r}
              className={`sv-score-arc ${sel.best ? "win" : "warn"}`}
              strokeDasharray={c}
              style={{ ["--dash-offset" as string]: dashOffset }}
            />
            <text x="46" y="51" textAnchor="middle" className="sv-score-num">
              {sel.score}/4
            </text>
          </svg>
          <strong>{sel.name}</strong>
          <p>{sel.verdict}</p>
          <div className="sv-verdict-rto">
            <span className="mono">RTO: {sel.rtoLabel}</span>
            <div className="sv-bar-track mini">
              <div
                className={`sv-bar-fill ${sel.best ? "ok" : "danger"}`}
                style={{ width: `${sel.rtoPct}%` }}
              />
            </div>
          </div>
        </div>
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
        <span className="sv-badge ok">~3,2% SIĞORTA · 31× QORUMA</span>
      </div>

      {/* Animated Balance Scale SVG */}
      <svg
        viewBox="0 0 420 92"
        className="sv-roi-scale"
        role="img"
        aria-label="13 milyon manatlıq dayanma riski 411 min manatlıq Enterprise qoruma investisiyasından 31 dəfə ağırdır."
      >
        <line x1="210" y1="84" x2="210" y2="36" stroke="#4f617a" strokeWidth="2.5" />
        <rect x="178" y="82" width="64" height="5" rx="2.5" fill="#4f617a" />
        <g className="roi-beam">
          <line
            x1="78"
            y1="38"
            x2="342"
            y2="38"
            stroke="#9fb5d6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="210" cy="38" r="5" fill="#dbe8fa" />
          <rect
            x="22"
            y="46"
            width="128"
            height="30"
            rx="6"
            fill="#2b1318"
            stroke="#c75365"
            strokeWidth="1.2"
          />
          <text x="86" y="64" textAnchor="middle" fill="#ffc4cd" fontSize="10.5" fontWeight="600">
            13,0M ₼ risk
          </text>
          <rect
            x="270"
            y="46"
            width="128"
            height="30"
            rx="6"
            fill="#11221c"
            stroke="#61ad87"
            strokeWidth="1.2"
          />
          <text x="334" y="64" textAnchor="middle" fill="#c7f5dd" fontSize="10" fontWeight="600">
            ~411 min ₼ ($241K)
          </text>
        </g>
      </svg>

      {/* 3.2% Insurance Ratio Bar */}
      <div className="sv-roi-ratio">
        <div className="sv-roi-ratio-head">
          <span className="mono">13,0M ₼ ZİYAN vs ~411K ₼ LİSENZİYA</span>
          <strong className="mono">3,2%</strong>
        </div>
        <div className="sv-roi-ratio-track" aria-hidden="true">
          <div className="sv-roi-ratio-shield" />
        </div>
      </div>

      <div className="sv-roi-grid">
        <div className="sv-roi-col weak" style={{ ["--i" as string]: 0 }}>
          <span className="mono">STANDARD</span>
          <strong>$63,120</strong>
          <ul>
            <li>× Maksimum 2 server (DR yox)</li>
            <li>× Ehtiyat nüsxə oxunmur</li>
            <li>× 13M ₼ risk açıq qalır</li>
          </ul>
        </div>
        <div className="sv-roi-col strong" style={{ ["--i" as string]: 1 }}>
          <span className="mono">ENTERPRISE AG</span>
          <strong>$241,968</strong>
          <ul>
            <li>✓ RPO ≈ 0 · RTO ≤ 5 dəq HA</li>
            <li>✓ 3 mərkəz (40 km + 400 km)</li>
            <li>✓ Ayrı hesabat + 31× qoruma</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const ROAD_PHASES = [
  {
    w: "Həftə 1–2",
    title: "Təməl",
    desc: "Lisenziya, 2 fiber xətt (< 2 ms), WSFC + Witness qurulur.",
    x: 54,
  },
  {
    w: "Həftə 3–4",
    title: "Sınaq",
    desc: "AG replikasiyası və Read-Only Routing test edilir.",
    x: 164,
  },
  {
    w: "Həftə 5–6",
    title: "1,5 TB Köçürmə",
    desc: "Həftəsonu sıxılmış seeding — bank dayanmadan köçür.",
    x: 274,
  },
  {
    w: "Həftə 7–8",
    title: "Canlı Keçid",
    desc: "Failover təlimi, rəsmi qəbul və rüblük bərpa planı.",
    x: 384,
  },
] as const;

function RoadmapStepperVisual({ paused }: { paused: boolean }) {
  const skip = paused || prefersReducedMotion();
  const [active, setActive] = useState(0);
  const [autoDrive, setAutoDrive] = useState(!skip);

  useEffect(() => {
    if (!autoDrive || skip) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % ROAD_PHASES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [autoDrive, skip]);

  const cur = ROAD_PHASES[active];
  const progressScale = (cur.x - 54) / (384 - 54);

  return (
    <div className={`sv-card sv-roadmap ${paused ? "sv-paused" : ""}`}>
      <div className="sv-head">
        <span className="mono">8 HƏFTƏLİK İCRA YOLU</span>
        <button
          type="button"
          className="sv-retry-btn"
          onClick={() => setAutoDrive((d) => !d)}
        >
          {autoDrive ? "Dayandır" : "▶ Avto-sür"}
        </button>
      </div>

      {/* Animated Driving Car Highway SVG */}
      <svg
        viewBox="0 0 440 132"
        className="sv-road-svg"
        role="img"
        aria-label={`8 həftəlik yol xəritəsi: maşın hazırda ${cur.w} — ${cur.title} mərhələsindədir.`}
      >
        <defs>
          <linearGradient id="headlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9ce6be" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9ce6be" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Road base */}
        <rect x="26" y="74" width="388" height="14" rx="7" fill="#141c29" stroke="#2c3a4f" />
        {/* Dashed lane markings */}
        <line
          x1="40"
          y1="81"
          x2="400"
          y2="81"
          stroke="#465975"
          strokeWidth="1.5"
          strokeDasharray="8 8"
        />
        {/* Completed glowing road progress */}
        <line
          x1="54"
          y1="81"
          x2="384"
          y2="81"
          stroke="#8ee0b5"
          strokeWidth="3"
          strokeLinecap="round"
          className="road-progress-line"
          style={{ transform: `scaleX(${Math.max(0.02, progressScale)})` }}
        />

        {/* 4 Station Markers */}
        {ROAD_PHASES.map((p, i) => {
          const done = i <= active;
          return (
            <g
              key={p.w}
              className="road-station-node"
              onClick={() => {
                setAutoDrive(false);
                setActive(i);
              }}
            >
              <circle
                cx={p.x}
                cy="81"
                r={i === active ? "8" : "5.5"}
                fill={done ? "#9ce6be" : "#1b2434"}
                stroke={done ? "#e6fff2" : "#566a87"}
                strokeWidth="1.6"
              />
              <text
                x={p.x}
                y="107"
                textAnchor="middle"
                fill={i === active ? "#f4f8ff" : "#8698b3"}
                fontSize="9"
                className="mono"
              >
                {p.w}
              </text>
              <text
                x={p.x}
                y="121"
                textAnchor="middle"
                fill={i === active ? "#9ce6be" : "#6c7d96"}
                fontSize="8.5"
              >
                {p.title}
              </text>
            </g>
          );
        })}

        {/* Finish Flag at Week 7-8 */}
        <g transform="translate(396, 44)">
          <line x1="0" y1="0" x2="0" y2="28" stroke="#9ce6be" strokeWidth="1.6" />
          <path d="M0 0 L16 5 L0 11 Z" fill="#9ce6be" />
        </g>

        {/* Smoothly Driving 1.5 TB Data Van / Car */}
        <g
          className="road-car-group"
          style={{ transform: `translateX(${cur.x}px)` }}
        >
          {/* Headlight glow */}
          <polygon points="24,52 54,44 54,66 24,62" fill="url(#headlight)" />
          {/* Car body */}
          <path
            d="M-26 64 L-26 42 C-26 38, -23 36, -19 36 L6 36 C10 36, 13 38, 16 44 L24 47 C27 48, 28 51, 28 55 L28 64 Z"
            fill="#1a2a3f"
            stroke="#9ec2f5"
            strokeWidth="1.4"
          />
          {/* Window */}
          <path d="M4 40 L12 40 L16 48 L4 48 Z" fill="#8cc0f5" opacity="0.7" />
          {/* 1.5 TB Cargo Label */}
          <text x="-11" y="54" textAnchor="middle" fill="#e6f2ff" fontSize="8" className="mono" fontWeight="600">
            1,5TB
          </text>
          {/* Spinning wheels */}
          <g transform="translate(-14, 65)">
            <circle r="6" fill="#0d121a" stroke="#c8dcf8" strokeWidth="1.6" />
            <line x1="-3" y1="0" x2="3" y2="0" stroke="#9ce6be" strokeWidth="1.2" className="car-wheel" />
          </g>
          <g transform="translate(15, 65)">
            <circle r="6" fill="#0d121a" stroke="#c8dcf8" strokeWidth="1.6" />
            <line x1="-3" y1="0" x2="3" y2="0" stroke="#9ce6be" strokeWidth="1.2" className="car-wheel" />
          </g>
        </g>
      </svg>

      {/* Active Milestone Detail Card */}
      <div className="road-active-card" key={cur.w}>
        <span className="mono">{cur.w}</span>
        <strong>{cur.title}</strong>
        <p>{cur.desc}</p>
      </div>

      {/* Clickable Quick Stops + Risk Shields */}
      <div className="road-stop-btns">
        {ROAD_PHASES.map((p, i) => (
          <button
            key={p.w}
            type="button"
            className={i === active ? "active" : ""}
            onClick={() => {
              setAutoDrive(false);
              setActive(i);
            }}
          >
            {p.w}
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
