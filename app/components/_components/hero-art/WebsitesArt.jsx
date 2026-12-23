// Websites hub: three browser windows fanned out — a custom build, a store and
// a content site — one for each way we build, with a cursor picking between them.
export default function WebsitesArt() {
  return (
    <svg className="eh-illo w-full h-auto" viewBox="0 0 560 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of three website windows: a custom site, an online store and a content site">
      <defs>
        <radialGradient id="eh-sg-web" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4D57" stopOpacity=".3" />
          <stop offset="100%" stopColor="#FF4D57" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="eh-glowp" cx="290" cy="220" rx="190" ry="140" fill="url(#eh-sg-web)" />
      <ellipse cx="290" cy="396" rx="190" ry="8" fill="#000" opacity=".28" />

      {/* back-left: content site (WordPress) */}
      <g className="eh-bob eh-bob2">
        <rect x="24" y="92" width="210" height="160" rx="12" fill="#151A25" stroke="#8b93a5" strokeWidth="2.5" />
        <path d="M24 116 h210" stroke="#2E3446" strokeWidth="2" />
        <circle cx="40" cy="104" r="3.5" fill="#556" /><circle cx="52" cy="104" r="3.5" fill="#556" /><circle cx="64" cy="104" r="3.5" fill="#556" />
        <rect x="42" y="132" width="88" height="8" rx="4" fill="#E8EAF0" />
        <rect x="42" y="148" width="120" height="5" rx="2.5" fill="#556" />
        <rect x="42" y="160" width="104" height="5" rx="2.5" fill="#556" />
        <rect x="42" y="180" width="54" height="50" rx="6" fill="#262E3E" />
        <rect x="104" y="180" width="54" height="50" rx="6" fill="#262E3E" />
        <rect x="166" y="180" width="50" height="50" rx="6" fill="#262E3E" />
        <rect x="150" y="98" width="70" height="12" rx="6" fill="#0b0d12" />
        <text x="185" y="107.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#8b93a5" fontFamily="sans-serif">WORDPRESS</text>
      </g>

      {/* back-right: store (Shopify) */}
      <g className="eh-bob eh-bob3">
        <rect x="326" y="74" width="210" height="160" rx="12" fill="#151A25" stroke="#8b93a5" strokeWidth="2.5" />
        <path d="M326 98 h210" stroke="#2E3446" strokeWidth="2" />
        <circle cx="342" cy="86" r="3.5" fill="#556" /><circle cx="354" cy="86" r="3.5" fill="#556" /><circle cx="366" cy="86" r="3.5" fill="#556" />
        <rect x="344" y="114" width="80" height="70" rx="8" fill="#262E3E" />
        <circle cx="384" cy="146" r="16" fill="#FF6A3D" opacity=".85" />
        <rect x="436" y="118" width="80" height="8" rx="4" fill="#E8EAF0" />
        <rect x="436" y="134" width="44" height="6" rx="3" fill="#FF4D57" />
        <rect x="436" y="160" width="80" height="22" rx="11" fill="#FF4D57" />
        <rect x="456" y="168" width="40" height="6" rx="3" fill="#fff" />
        <rect x="344" y="196" width="172" height="5" rx="2.5" fill="#556" />
        <rect x="344" y="208" width="120" height="5" rx="2.5" fill="#556" />
        <rect x="452" y="80" width="70" height="12" rx="6" fill="#0b0d12" />
        <text x="487" y="89.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#8b93a5" fontFamily="sans-serif">SHOPIFY</text>
      </g>

      {/* front: custom build */}
      <g className="eh-bob">
        <rect x="140" y="170" width="280" height="200" rx="14" fill="#0E1219" stroke="#FF4D57" strokeWidth="3.5" />
        <path d="M140 198 h280" stroke="#2E3446" strokeWidth="2" />
        <circle cx="158" cy="184" r="4" fill="#FF4D57" /><circle cx="172" cy="184" r="4" fill="#FF6A3D" /><circle cx="186" cy="184" r="4" fill="#556" />
        <rect x="206" y="178" width="150" height="12" rx="6" fill="#151A25" />
        <rect x="214" y="182" width="60" height="4" rx="2" fill="#556" />
        <rect x="162" y="218" width="130" height="12" rx="6" fill="#E8EAF0" />
        <rect x="162" y="238" width="96" height="12" rx="6" fill="#E8EAF0" />
        <rect className="eh-fillbar" x="162" y="258" width="112" height="6" rx="3" fill="#FF6A3D" />
        <rect x="162" y="276" width="120" height="5" rx="2.5" fill="#556" />
        <rect x="162" y="288" width="100" height="5" rx="2.5" fill="#556" />
        <rect x="162" y="312" width="78" height="24" rx="12" fill="#FF4D57" />
        <rect x="178" y="321" width="46" height="6" rx="3" fill="#fff" />
        <rect x="312" y="216" width="90" height="120" rx="10" fill="#151A25" stroke="#2E3446" strokeWidth="2" />
        <path d="M326 300 l18 -26 14 16 12 -20 18 30 z" fill="#262E3E" />
        <circle className="eh-pop" cx="380" cy="244" r="9" fill="#FF6A3D" />
        <rect x="160" y="346" width="66" height="12" rx="6" fill="#151A25" />
        <text x="193" y="355" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FF6A3D" fontFamily="sans-serif">CUSTOM</text>
      </g>

      {/* cursor */}
      <g className="eh-bob eh-bob2">
        <path d="M430 300 l0 40 l11 -10 l8 18 l8 -4 l-8 -17 l15 -1 z" fill="#E8EAF0" stroke="#0b0d12" strokeWidth="2" strokeLinejoin="round" />
      </g>

      <g strokeWidth="2" strokeLinecap="round">
        <path className="eh-twk" d="M290 40 v10 M285 45 h10" stroke="#FF4D57" />
        <path className="eh-twk eh-twk2" d="M40 300 v8 M36 304 h8" stroke="#FF6A3D" />
        <path className="eh-twk eh-twk3" d="M530 290 v8 M526 294 h8" stroke="#6D5EF6" />
      </g>
    </svg>
  );
}
