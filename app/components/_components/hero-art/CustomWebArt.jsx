// Custom website development: hand-written code on the left compiles into the
// finished page on the right, which scores a perfect performance ring.
export default function CustomWebArt() {
  return (
    <svg className="eh-illo w-full h-auto" viewBox="0 0 560 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of code in an editor turning into a fast, finished web page with a perfect performance score">
      <defs>
        <radialGradient id="eh-sg-cw" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4D57" stopOpacity=".3" />
          <stop offset="100%" stopColor="#FF4D57" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="eh-glowp" cx="300" cy="220" rx="190" ry="140" fill="url(#eh-sg-cw)" />
      <ellipse cx="290" cy="392" rx="200" ry="8" fill="#000" opacity=".28" />

      {/* code editor */}
      <g className="eh-bob eh-bob2">
        <rect x="20" y="96" width="210" height="250" rx="12" fill="#0b0d12" stroke="#8b93a5" strokeWidth="2.5" />
        <path d="M20 122 h210" stroke="#2E3446" strokeWidth="2" />
        <circle cx="36" cy="109" r="3.5" fill="#FF4D57" /><circle cx="48" cy="109" r="3.5" fill="#FF6A3D" /><circle cx="60" cy="109" r="3.5" fill="#556" />
        <rect x="150" y="103" width="64" height="12" rx="6" fill="#151A25" />
        <text x="182" y="112.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#8b93a5" fontFamily="monospace">page.tsx</text>
        {[
          [140, 14, 44, "#6D5EF6", 64, "#E8EAF0"],
          [158, 26, 30, "#FF6A3D", 70, "#556"],
          [176, 26, 52, "#FF4D57", 40, "#E8EAF0"],
          [194, 38, 40, "#6D5EF6", 60, "#556"],
          [212, 38, 26, "#FF6A3D", 80, "#E8EAF0"],
          [230, 38, 60, "#556", 30, "#FF4D57"],
          [248, 26, 36, "#FF4D57", 50, "#556"],
          [266, 14, 28, "#6D5EF6", 44, "#E8EAF0"],
        ].map(([y, indent, w1, c1, w2, c2], i) => (
          <g key={y} className={`eh-type ${i % 3 === 1 ? "eh-t2" : i % 3 === 2 ? "eh-t3" : ""}`}>
            <text x="30" y={y + 4} fontSize="8" fill="#556" fontFamily="monospace">{i + 1}</text>
            <rect x={36 + indent} y={y - 2} width={w1} height="7" rx="3.5" fill={c1} />
            <rect x={36 + indent + w1 + 8} y={y - 2} width={w2} height="7" rx="3.5" fill={c2} />
          </g>
        ))}
        <rect className="eh-curs" x="66" y="282" width="3" height="12" fill="#FF4D57" />
      </g>

      {/* build arrow */}
      <g stroke="#2E3446" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M232 220 C262 220 262 220 292 220" />
      </g>
      <path className="eh-flow" d="M232 220 C262 220 262 220 292 220" stroke="#FF4D57" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M284 212 l10 8 -10 8" stroke="#FF4D57" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* rendered page */}
      <g className="eh-bob">
        <rect x="296" y="78" width="244" height="286" rx="14" fill="#0E1219" stroke="#FF4D57" strokeWidth="3.5" />
        <path d="M296 104 h244" stroke="#2E3446" strokeWidth="2" />
        <circle cx="312" cy="91" r="3.5" fill="#556" /><circle cx="324" cy="91" r="3.5" fill="#556" /><circle cx="336" cy="91" r="3.5" fill="#556" />
        <rect x="314" y="120" width="40" height="8" rx="4" fill="#E8EAF0" />
        <rect x="430" y="120" width="22" height="6" rx="3" fill="#556" /><rect x="458" y="120" width="22" height="6" rx="3" fill="#556" /><rect x="486" y="120" width="36" height="10" rx="5" fill="#FF4D57" />
        <rect x="314" y="148" width="150" height="13" rx="6.5" fill="#E8EAF0" />
        <rect x="314" y="168" width="118" height="13" rx="6.5" fill="#E8EAF0" />
        <rect x="314" y="190" width="160" height="5" rx="2.5" fill="#556" />
        <rect x="314" y="201" width="130" height="5" rx="2.5" fill="#556" />
        <rect x="314" y="218" width="70" height="20" rx="10" fill="#FF4D57" />
        <rect x="314" y="254" width="66" height="88" rx="8" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
        <rect x="388" y="254" width="66" height="88" rx="8" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
        <rect x="462" y="254" width="60" height="88" rx="8" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
        <circle cx="347" cy="282" r="12" fill="#262E3E" /><circle cx="421" cy="282" r="12" fill="#262E3E" /><circle cx="492" cy="282" r="12" fill="#262E3E" />
        <rect x="326" y="306" width="42" height="5" rx="2.5" fill="#556" /><rect x="400" y="306" width="42" height="5" rx="2.5" fill="#556" /><rect x="472" y="306" width="40" height="5" rx="2.5" fill="#556" />
      </g>

      {/* performance ring */}
      <g className="eh-pop">
        <circle cx="496" cy="186" r="30" fill="#0b0d12" stroke="#2E3446" strokeWidth="5" />
        <circle cx="496" cy="186" r="30" stroke="#36F4A4" strokeWidth="5" fill="none" strokeLinecap="round" transform="rotate(-90 496 186)" />
        <text x="496" y="192" textAnchor="middle" fontSize="17" fontWeight="800" fill="#36F4A4" fontFamily="sans-serif">100</text>
      </g>

      <g strokeWidth="2" strokeLinecap="round">
        <path className="eh-twk" d="M268 60 v10 M263 65 h10" stroke="#FF4D57" />
        <path className="eh-twk eh-twk2" d="M30 380 v8 M26 384 h8" stroke="#FF6A3D" />
        <path className="eh-twk eh-twk3" d="M548 60 v8 M544 64 h8" stroke="#6D5EF6" />
      </g>
    </svg>
  );
}
