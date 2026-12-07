import { useState } from "react";

const series = {
  rto: {
    title: "Üç saatdan dəqiqələrə.",
    description:
      "Dayanma ssenarisi ilə bərpa hədəflərinin müqayisəsi. Daha qısa müddət daha sürətli bərpa deməkdir.",
    axis: ["0", "1 saat", "2 saat", "3 saat"],
    rows: [
      {
        label: "Əvvəlki dayanma",
        value: 180,
        text: "3 saat",
        kind: "Ssenaridəki hadisə",
      },
      { label: "Lokal HA", value: 5, text: "≤ 5 dəq", kind: "Bərpa hədəfi" },
      { label: "Uzaq DR", value: 60, text: "≤ 1 saat", kind: "Bərpa hədəfi" },
    ],
    max: 180,
    note: "RTO — qəza baş verəndən sonra sistemin bərpası üçün ayrılan maksimum müddət. HA və DR göstəriciləri sınaqda yoxlanılmalı hədəflərdir.",
  },
  rpo: {
    title: "Məlumat itkisi üçün vaxt həddi.",
    description:
      "HA və DR hədəfləri yanında lokal Log Shipping sınağında müşahidə edilən gecikmə.",
    axis: ["0", "5 dəq", "10 dəq", "15 dəq"],
    rows: [
      {
        label: "Lokal HA",
        value: 0,
        text: "≈ 0",
        kind: "Məlumat itkisi hədəfi",
      },
      {
        label: "Log Shipping sınağı",
        value: 141,
        text: "2 dəq 21 san",
        kind: "Ölçülən replikasiya gecikməsi",
      },
      {
        label: "Uzaq DR",
        value: 900,
        text: "≤ 15 dəq",
        kind: "Məlumat itkisi hədəfi",
      },
    ],
    max: 900,
    note: "RPO — mümkün məlumat itkisinin zamanla ifadəsi. 2 dəq 21 san lokal gecikmə müşahidəsidir; istehsal mühitində RPO təminatı sayılmır.",
  },
};
export default function RecoveryChart() {
  const [mode, setMode] = useState<"rto" | "rpo">("rto");
  const chart = series[mode];
  return (
    <div className="recovery-chart">
      <div className="chart-heading">
        <div>
          <p className="eyebrow">RƏQƏMLƏRLƏ MÜQAYİSƏ</p>
          <h3>{chart.title}</h3>
        </div>
        <div
          className="chart-switch"
          role="group"
          aria-label="Qrafik göstəricisi"
        >
          <button aria-pressed={mode === "rto"} onClick={() => setMode("rto")}>
            RTO · bərpa
          </button>
          <button aria-pressed={mode === "rpo"} onClick={() => setMode("rpo")}>
            RPO · itki
          </button>
        </div>
      </div>
      <p className="chart-description">{chart.description}</p>
      <div
        className="bar-chart"
        key={mode}
        role="img"
        aria-label={chart.rows
          .map((r) => `${r.label}: ${r.text}, ${r.kind}`)
          .join(". ")}
      >
        {chart.rows.map((row, i) => (
          <div className="chart-row" key={row.label}>
            <div className="chart-row-label">
              <strong>{row.label}</strong>
              <span>{row.kind}</span>
            </div>
            <div className="chart-track">
              <div
                className={`chart-bar bar-${i} ${row.value === 0 ? "zero-value" : ""}`}
                style={{ width: `${(row.value / chart.max) * 100}%` }}
              />
              <span className="chart-value">{row.text}</span>
            </div>
          </div>
        ))}
        <div className="chart-axis">
          <span />
          <div>
            {chart.axis.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
        </div>
      </div>
      <p className="fine-print">{chart.note}</p>
    </div>
  );
}
