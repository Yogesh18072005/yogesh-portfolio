"use client";

export default function HomeIdentityAnimation() {
  return (
    <div className="hero-identity-art" role="img" aria-label="An animated illustration of Yogesh turning a complicated problem into a useful digital product by connecting design, code, data and AI.">
      <div className="identity-art-topline"><span><i /> HOW I MAKE THINGS</span><span>IDEAS → USEFUL SOFTWARE</span></div>
      <svg className="identity-art-scene" viewBox="0 0 760 560" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="identity-accent" x1="90" y1="80" x2="670" y2="470" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7657D8" /><stop offset="1" stopColor="#326C8A" />
          </linearGradient>
          <linearGradient id="identity-screen" x1="330" y1="175" x2="585" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F1EDFC" /><stop offset="1" stopColor="#E5F0F4" />
          </linearGradient>
          <filter id="identity-shadow" x="0" y="0" width="760" height="560" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="15" />
          </filter>
        </defs>
        <ellipse cx="385" cy="472" rx="265" ry="30" fill="#5742A5" opacity=".09" filter="url(#identity-shadow)" />
        <path className="identity-orbit identity-orbit-one" d="M92 294C148 92 578 54 680 252" stroke="url(#identity-accent)" strokeWidth="1.5" strokeDasharray="4 9" opacity=".55" />
        <path className="identity-orbit identity-orbit-two" d="M80 348C202 520 584 530 690 345" stroke="url(#identity-accent)" strokeWidth="1.5" strokeDasharray="3 10" opacity=".38" />
        
        <g className="identity-problem">
          <rect x="28" y="176" width="174" height="150" rx="18" fill="#fff" stroke="#D9DBE7" />
          <text x="48" y="204" fill="#77758A" fontSize="10" fontWeight="700" letterSpacing="1.5">THE PROBLEM</text>
          <path d="M49 232h111M49 250h86M49 268h101" stroke="#B8B7C7" strokeWidth="7" strokeLinecap="round" />
          <circle cx="157" cy="290" r="17" fill="#F7EAE5" />
          <path d="m151 284 12 12m0-12-12 12" stroke="#A94425" strokeWidth="2" strokeLinecap="round" />
          <text x="48" y="309" fill="#45445A" fontSize="10" fontWeight="600">Too hard to use</text>
        </g>

        <g className="identity-builder">
          <rect x="226" y="112" width="310" height="286" rx="23" fill="#fff" stroke="#CFCBDF" strokeWidth="1.5" />
          <path d="M226 158h310" stroke="#E5E3ED" />
          <circle cx="250" cy="136" r="4" fill="#A94425" /><circle cx="265" cy="136" r="4" fill="#D4B35E" /><circle cx="280" cy="136" r="4" fill="#7B9D63" />
          <text x="305" y="140" fill="#77758A" fontSize="10" fontWeight="700" letterSpacing="1.2">DESIGN · CODE · SYSTEMS</text>
          <rect x="248" y="180" width="116" height="194" rx="12" fill="#F7F6FB" />
          <rect x="263" y="198" width="86" height="9" rx="4.5" fill="#D8D2EB" />
          <rect x="263" y="219" width="69" height="6" rx="3" fill="#B9B4CC" />
          <rect x="263" y="238" width="79" height="6" rx="3" fill="#B9B4CC" />
          <rect x="263" y="270" width="86" height="42" rx="7" fill="#EAE6F6" />
          <path d="M276 291h58m-58 9h38" stroke="#7657D8" strokeWidth="4" strokeLinecap="round" />
          <rect x="263" y="326" width="56" height="30" rx="6" fill="#E3EEF1" />
          <rect x="327" y="326" width="22" height="30" rx="6" fill="#F2E8E2" />
          <rect x="382" y="180" width="132" height="84" rx="12" fill="#F0EDF9" />
          <text x="399" y="203" fill="#77758A" fontSize="9" fontWeight="700" letterSpacing="1">AI + DATA</text>
          <circle cx="410" cy="230" r="8" fill="#7657D8" opacity=".8" />
          <circle cx="448" cy="230" r="8" fill="#326C8A" opacity=".8" />
          <circle cx="486" cy="230" r="8" fill="#A94425" opacity=".8" />
          <path d="M418 230h22m16 0h22" stroke="#77758A" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="382" y="278" width="132" height="96" rx="12" fill="#F7F6FB" />
          <text x="399" y="300" fill="#77758A" fontSize="9" fontWeight="700" letterSpacing="1">MAKE IT WORK</text>
          <path d="M400 321h94m-94 16h68m-68 16h82" stroke="#B8B7C7" strokeWidth="6" strokeLinecap="round" />
          <path d="M354 398v20m54-20v20m-82 0h110" stroke="#CFCBDF" strokeWidth="5" strokeLinecap="round" />
          <g className="identity-cursor"><path d="m364 286 2 27 7-7 7 13 6-3-7-13 10-1-25-16Z" fill="#5742A5" stroke="#fff" strokeWidth="2" /></g>
        </g>

        <g className="identity-product">
          <rect x="566" y="176" width="166" height="150" rx="18" fill="#fff" stroke="#D9DBE7" />
          <text x="585" y="204" fill="#77758A" fontSize="10" fontWeight="700" letterSpacing="1.3">THE RESULT</text>
          <rect x="585" y="220" width="128" height="82" rx="10" fill="url(#identity-screen)" />
          <rect x="598" y="233" width="50" height="7" rx="3.5" fill="#7657D8" />
          <rect x="598" y="249" width="94" height="5" rx="2.5" fill="#B8B7C7" />
          <rect x="598" y="262" width="75" height="5" rx="2.5" fill="#B8B7C7" />
          <rect x="598" y="278" width="45" height="13" rx="6.5" fill="#557C20" />
          <path d="m666 281 5 5 10-11" stroke="#557C20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="585" y="316" fill="#45445A" fontSize="10" fontWeight="600">People can use it</text>
        </g>

        <g className="identity-person">
          <circle cx="378" cy="466" r="23" fill="#E8D8CE" />
          <path d="M355 462c2-23 43-31 48 0-9-7-16-10-25-10-8 0-16 4-23 10Z" fill="#29283A" />
          <path d="M341 526c3-34 18-48 37-48s35 14 38 48" fill="#5742A5" />
          <path d="M361 488c10 8 24 8 34 0" stroke="#E8D8CE" strokeWidth="3" strokeLinecap="round" />
        </g>

        <g className="identity-flow" stroke="url(#identity-accent)" strokeWidth="2.5" strokeLinecap="round">
          <path d="M202 250C216 250 215 250 226 250" strokeDasharray="5 7" />
          <path d="M536 250C548 250 554 250 566 250" strokeDasharray="5 7" />
          <circle className="identity-flow-dot dot-one" cx="214" cy="250" r="5" fill="#7657D8" stroke="none" />
          <circle className="identity-flow-dot dot-two" cx="550" cy="250" r="5" fill="#326C8A" stroke="none" />
        </g>
        <text x="380" y="548" textAnchor="middle" fill="#77758A" fontSize="11" fontWeight="700" letterSpacing="2">YOGESH CHHIKARA · PRODUCT ENGINEERING</text>
      </svg>
      <div className="identity-art-caption"><strong>Complex behind the scenes.</strong><span>Simple for the person using it.</span></div>
    </div>
  );
}
