import { useId } from "react";
export default function Orbit({
  active = 0,
  hero = false,
}: {
  active?: number;
  hero?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const haloId = `halo-${uid}`;
  const glowId = `glow-${uid}`;
  return (
    <svg
      className={`orbit-art ${hero ? "hero-orbit" : ""}`}
      viewBox="0 0 680 620"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={haloId}>
          <stop stopColor="#b9c9df" stopOpacity=".09" />
          <stop offset="1" stopColor="#b9c9df" stopOpacity="0" />
        </radialGradient>
        <filter id={glowId} x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <circle cx="340" cy="310" r="290" fill={`url(#${haloId})`} />
      <g fill="none" stroke="#b8c4d7">
        <circle className="orbit-faint" cx="340" cy="310" r="265" />
        <circle className="orbit-dashed slow-spin" cx="340" cy="310" r="225" />
        <circle className="orbit-faint" cx="340" cy="310" r="183" />
        <circle
          className="orbit-dashed reverse-spin"
          cx="340"
          cy="310"
          r="150"
        />
        <ellipse
          className="orbit-ellipse"
          cx="340"
          cy="310"
          rx="294"
          ry="94"
          transform="rotate(-34 340 310)"
        />
        <ellipse
          className="orbit-ellipse"
          cx="340"
          cy="310"
          rx="294"
          ry="94"
          transform="rotate(34 340 310)"
        />
        <path className="orbital-cross" d="M330 310h20m-10-10v20" />
      </g>
      <g className="orbit-traveler traveler-outer">
        <circle
          cx="340"
          cy="85"
          r="11"
          fill="#c5dafa"
          opacity=".7"
          filter={`url(#${glowId})`}
        />
        <path
          d="M274 95 A225 225 0 0 1 340 85"
          fill="none"
          stroke="#c8dcf8"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".75"
        />
        <path d="M335 85h10m-5-5v10" stroke="#eef5ff" strokeWidth="1" />
        <circle cx="340" cy="85" r="3" fill="#fff" />
      </g>
      <g className="orbit-traveler traveler-inner">
        <circle
          cx="490"
          cy="310"
          r="9"
          fill="#cfdef5"
          filter={`url(#${glowId})`}
        />
        <path
          d="M486 276 A150 150 0 0 1 490 310"
          fill="none"
          stroke="#cfdef5"
          strokeWidth="1.2"
          opacity=".7"
        />
        <circle cx="490" cy="310" r="2.6" fill="#fff" />
      </g>
      <g className="orbit-stars" fill="#d8e7ff">
        <circle cx="244" cy="73" r="1.2" />
        <circle cx="552" cy="386" r="1.5" />
        <circle cx="103" cy="227" r="1" />
        <circle cx="376" cy="549" r="1.2" />
      </g>
      {!hero && (
        <path
          d="M 340 85 A 225 225 0 0 1 565 310"
          transform={`rotate(${active * 90} 340 310)`}
          fill="none"
          stroke="#c5d5ed"
          strokeWidth="1.4"
          strokeDasharray="3 9"
          opacity=".65"
        />
      )}
      <g className="orbit-core">
        <circle
          cx="340"
          cy="310"
          r="52"
          fill="#0e1117"
          stroke="#d3dfef"
          strokeOpacity=".3"
        />
        <circle
          cx="340"
          cy="310"
          r="40"
          fill="none"
          stroke="#d3dfef"
          strokeOpacity=".1"
        />
        <text x="340" y="307" textAnchor="middle">
          C
        </text>
        <text className="core-caption" x="340" y="326" textAnchor="middle">
          ALWAYS ON
        </text>
      </g>
      {[
        [500, 150],
        [500, 470],
        [180, 470],
        [180, 150],
      ].map(([x, y], i) => (
        <g key={i} opacity={hero || i === active ? 1 : 0.25}>
          <circle
            cx={x}
            cy={y}
            r="12"
            fill="#d2e0f3"
            filter={`url(#${glowId})`}
          />
          <circle cx={x} cy={y} r="4" fill="#f4f7fc" />
          <circle
            cx={x}
            cy={y}
            r="8"
            fill="none"
            stroke="#e4edfa"
            strokeOpacity=".4"
          />
        </g>
      ))}
      {hero && (
        <g className="orbit-labels">
          <path d="M500 150h70m-6-4 6 4-6 4M500 470h65m-6-4 6 4-6 4M180 470H100m6-4-6 4 6 4" />
          <text x="525" y="128">
            40 KM / HA
          </text>
          <text x="520" y="500">
            400 KM / DR
          </text>
          <text x="61" y="500">
            1,5 TB / BAZA
          </text>
        </g>
      )}
    </svg>
  );
}
