// Web apps: a working product dashboard — sidebar, live KPIs, a chart filling
// in — with teammates and a notification floating around it.
export default function WebAppArt() {
  return (
    <svg className="eh-illo w-full h-auto" viewBox="0 0 560 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a web app dashboard with charts, stats, a notification and team members">
      <defs>
        <radialGradient id="eh-sg-app" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4D57" stopOpacity=".3" />
          <stop offset="100%" stopColor="#FF4D57" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="eh-glowp" cx="280" cy="220" rx="200" ry="150" fill="url(#eh-sg-app)" />
      <ellipse cx="280" cy="392" rx="210" ry="8" fill="#000" opacity=".28" />

      <g className="eh-bob">
        <rect x="40" y="70" width="440" height="300" rx="16" fill="#0E1219" stroke="#FF4D57" strokeWidth="3.5" />
        {/* sidebar */}
        <path d="M40 86 a16 16 0 0 1 16 -16 h84 v300 h-84 a16 16 0 0 1 -16 -16 z" fill="#151A25" />
        <rect x="58" y="90" width="22" height="22" rx="6" fill="#FF4D57" />
        <rect x="86" y="97" width="40" height="8" rx="4" fill="#E8EAF0" />
        {[136, 160, 184, 208, 232].map((y, i) => (
          <g key={y}>
            <rect x="56" y={y - 6} width="70" height="18" rx="6" fill={i === 1 ? "#262E3E" : "none"} />
            <rect x="64" y={y} width="8" height="6" rx="2" fill={i === 1 ? "#FF6A3D" : "#556"} />
            <rect x="80" y={y} width={i === 1 ? 38 : 30} height="6" rx="3" fill={i === 1 ? "#E8EAF0" : "#556"} />
          </g>
        ))}
        {/* top bar */}
        <rect x="160" y="88" width="150" height="18" rx="9" fill="#151A25" />
        <rect x="172" y="95" width="60" height="4" rx="2" fill="#556" />
        <circle cx="452" cy="97" r="11" fill="#262E3E" stroke="#FF6A3D" strokeWidth="2" />
        {/* KPI cards */}
        {[
          [160, "#FF4D57", 54],
          [266, "#FF6A3D", 40],
          [372, "#6D5EF6", 48],
        ].map(([x, c, w]) => (
          <g key={x}>
            <rect x={x} y="122" width="96" height="60" rx="10" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
            <rect x={x + 12} y="134" width="34" height="5" rx="2.5" fill="#556" />
            <rect x={x + 12} y="148" width={w} height="11" rx="5.5" fill="#E8EAF0" />
            <rect className="eh-fillbar" x={x + 12} y="168" width="72" height="5" rx="2.5" fill={c} />
          </g>
        ))}
        {/* bar chart */}
        <rect x="160" y="196" width="190" height="156" rx="10" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
        <rect x="174" y="208" width="60" height="6" rx="3" fill="#E8EAF0" />
        {[
          [182, 60], [206, 88], [230, 50], [254, 104], [278, 76], [302, 118], [326, 92],
        ].map(([x, h], i) => (
          <rect key={x} className={`eh-pop ${i % 3 === 1 ? "eh-pop2" : i % 3 === 2 ? "eh-pop3" : ""}`} x={x} y={340 - h} width="14" height={h} rx="4" fill={i === 5 ? "#FF4D57" : "#262E3E"} />
        ))}
        {/* line chart / table */}
        <rect x="362" y="196" width="104" height="156" rx="10" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
        <path d="M374 262 l16 -14 14 8 16 -22 14 10 18 -20" stroke="#FF6A3D" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[284, 302, 320, 338].map((y) => (
          <g key={y}>
            <circle cx="380" cy={y} r="5" fill="#262E3E" />
            <rect x="392" y={y - 3} width="44" height="6" rx="3" fill="#556" />
          </g>
        ))}
      </g>

      {/* notification toast */}
      <g className="eh-bob eh-bob2">
        <rect x="390" y="30" width="150" height="48" rx="12" fill="#151A25" stroke="#E8EAF0" strokeWidth="2.5" />
        <circle cx="414" cy="54" r="10" fill="#36F4A4" opacity=".9" />
        <path d="M409 54 l4 4 7 -8" stroke="#0b0d12" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="432" y="45" width="86" height="7" rx="3.5" fill="#E8EAF0" />
        <rect x="432" y="58" width="60" height="5" rx="2.5" fill="#556" />
      </g>

      {/* teammates */}
      <g className="eh-bob eh-bob3">
        <rect x="470" y="300" width="74" height="40" rx="20" fill="#151A25" stroke="#8b93a5" strokeWidth="2" />
        <circle cx="492" cy="320" r="11" fill="#EFC3A0" stroke="#151A25" strokeWidth="2" />
        <circle cx="508" cy="320" r="11" fill="#C98E6B" stroke="#151A25" strokeWidth="2" />
        <circle cx="524" cy="320" r="11" fill="#FF6A3D" stroke="#151A25" strokeWidth="2" />
        <text x="524" y="324" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="sans-serif">+4</text>
      </g>

      <g strokeWidth="2" strokeLinecap="round">
        <path className="eh-twk" d="M24 50 v10 M19 55 h10" stroke="#FF4D57" />
        <path className="eh-twk eh-twk2" d="M20 380 v8 M16 384 h8" stroke="#FF6A3D" />
        <path className="eh-twk eh-twk3" d="M350 30 v8 M346 34 h8" stroke="#6D5EF6" />
      </g>
    </svg>
  );
}
