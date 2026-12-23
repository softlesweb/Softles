// AI automations: a customer chat on the left is answered by the AI core, which
// then files the work into the tools on the right — inbox, sheet, CRM.
export default function AIArt() {
  return (
    <svg className="eh-illo w-full h-auto" viewBox="0 0 560 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a chat answered by an AI engine that updates email, a spreadsheet and a CRM">
      <defs>
        <radialGradient id="eh-sg-ai" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4D57" stopOpacity=".34" />
          <stop offset="100%" stopColor="#FF4D57" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="eh-glowp" cx="300" cy="214" rx="150" ry="130" fill="url(#eh-sg-ai)" />
      <ellipse cx="280" cy="392" rx="210" ry="8" fill="#000" opacity=".28" />

      {/* chat phone */}
      <g className="eh-bob eh-bob2">
        <rect x="24" y="86" width="150" height="270" rx="22" fill="#151A25" stroke="#E8EAF0" strokeWidth="3" />
        <rect x="74" y="96" width="50" height="7" rx="3.5" fill="#0b0d12" />
        <rect x="36" y="114" width="126" height="230" rx="12" fill="#0b0d12" />
        <rect x="46" y="128" width="88" height="34" rx="12" fill="#262E3E" />
        <rect x="56" y="138" width="60" height="5" rx="2.5" fill="#E8EAF0" />
        <rect x="56" y="148" width="40" height="5" rx="2.5" fill="#8b93a5" />
        <rect x="70" y="174" width="82" height="48" rx="12" fill="#FF4D57" />
        <rect x="80" y="184" width="60" height="5" rx="2.5" fill="#fff" />
        <rect x="80" y="194" width="54" height="5" rx="2.5" fill="#fff" opacity=".8" />
        <rect x="80" y="204" width="34" height="5" rx="2.5" fill="#fff" opacity=".8" />
        <rect x="46" y="234" width="70" height="30" rx="12" fill="#262E3E" />
        <rect x="56" y="246" width="44" height="5" rx="2.5" fill="#E8EAF0" />
        <rect x="70" y="276" width="56" height="26" rx="12" fill="#FF4D57" />
        <circle className="eh-pop" cx="86" cy="289" r="3.5" fill="#fff" />
        <circle className="eh-pop eh-pop2" cx="98" cy="289" r="3.5" fill="#fff" />
        <circle className="eh-pop eh-pop3" cx="110" cy="289" r="3.5" fill="#fff" />
        <rect x="46" y="316" width="106" height="18" rx="9" fill="#151A25" />
      </g>

      {/* chat → core */}
      <g stroke="#2E3446" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M176 198 C206 198 216 212 240 214" />
        <path d="M176 290 C210 290 220 240 246 236" />
      </g>
      <path className="eh-flow" d="M176 198 C206 198 216 212 240 214" stroke="#FF4D57" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path className="eh-flow" d="M176 290 C210 290 220 240 246 236" stroke="#FF6A3D" strokeWidth="3" fill="none" strokeLinecap="round" style={{ animationDelay: "1s" }} />

      {/* AI core */}
      <g>
        <polygon points="300,150 356,182 356,246 300,278 244,246 244,182" fill="#0E1219" stroke="#FF4D57" strokeWidth="3.5" strokeLinejoin="round" />
        <polygon className="eh-pop" points="300,136 368,175 368,253 300,292 232,253 232,175" stroke="#FF4D57" strokeWidth="1.5" fill="none" opacity=".3" strokeLinejoin="round" />
        <path d="M300 186 C304 204 310 210 328 214 C310 218 304 224 300 242 C296 224 290 218 272 214 C290 210 296 204 300 186 Z" fill="#FF6A3D" />
        <path className="eh-twk" d="M330 186 v10 M325 191 h10" stroke="#E8EAF0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M300 278 v44" stroke="#E8EAF0" strokeWidth="6" strokeLinecap="round" />
        <path d="M272 322 h56" stroke="#E8EAF0" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* core → tools */}
      <g stroke="#2E3446" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M356 190 C388 182 396 150 420 140" />
        <path d="M358 214 h62" />
        <path d="M356 238 C388 246 396 280 420 290" />
      </g>
      <path className="eh-flow" d="M356 190 C388 182 396 150 420 140" stroke="#FF4D57" strokeWidth="3" fill="none" strokeLinecap="round" style={{ animationDelay: "0.4s" }} />
      <path className="eh-flow" d="M358 214 h62" stroke="#FF6A3D" strokeWidth="3" fill="none" strokeLinecap="round" style={{ animationDelay: "1.2s" }} />
      <path className="eh-flow" d="M356 238 C388 246 396 280 420 290" stroke="#FF4D57" strokeWidth="3" fill="none" strokeLinecap="round" style={{ animationDelay: "2s" }} />

      {/* tools */}
      <g className="eh-bob">
        <rect x="420" y="112" width="120" height="56" rx="10" fill="#151A25" stroke="#E8EAF0" strokeWidth="2.5" />
        <rect x="434" y="128" width="26" height="20" rx="4" stroke="#FF4D57" strokeWidth="2.5" fill="none" />
        <path d="M434 130 l13 10 13 -10" stroke="#FF4D57" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <rect x="470" y="128" width="54" height="6" rx="3" fill="#E8EAF0" />
        <rect x="470" y="140" width="36" height="5" rx="2.5" fill="#556" />
      </g>
      <g className="eh-bob eh-bob2">
        <rect x="420" y="186" width="120" height="56" rx="10" fill="#151A25" stroke="#E8EAF0" strokeWidth="2.5" />
        <rect x="434" y="200" width="26" height="28" rx="3" fill="#36F4A4" opacity=".85" />
        <path d="M434 210 h26 M434 219 h26 M447 200 v28" stroke="#0b0d12" strokeWidth="2" />
        <rect x="470" y="202" width="54" height="6" rx="3" fill="#E8EAF0" />
        <rect className="eh-fillbar" x="470" y="214" width="44" height="5" rx="2.5" fill="#FF6A3D" />
      </g>
      <g className="eh-bob eh-bob3">
        <rect x="420" y="262" width="120" height="56" rx="10" fill="#151A25" stroke="#E8EAF0" strokeWidth="2.5" />
        <circle cx="447" cy="282" r="7" stroke="#6D5EF6" strokeWidth="2.5" fill="none" />
        <path d="M434 302 q13 -14 26 0" stroke="#6D5EF6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="470" y="278" width="54" height="6" rx="3" fill="#E8EAF0" />
        <rect x="470" y="290" width="30" height="5" rx="2.5" fill="#556" />
      </g>

      <g strokeWidth="2" strokeLinecap="round">
        <path className="eh-twk" d="M300 70 v10 M295 75 h10" stroke="#FF4D57" />
        <path className="eh-twk eh-twk2" d="M200 120 v8 M196 124 h8" stroke="#FF6A3D" />
        <path className="eh-twk eh-twk3" d="M540 360 v8 M536 364 h8" stroke="#6D5EF6" />
      </g>
    </svg>
  );
}
