// Inline technical motorsport SVG diagrams for key lessons
window.ACADEMY_DIAGRAMS = {
  tractionCircle: {
    caption: "The Traction Circle (Grip Budget): You only have 100% total tire grip. As steering (lateral G) increases, you must bleed off braking (longitudinal G) along the outer arc—never exceeding the circle.",
    svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
        </marker>
        <marker id="arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
        </marker>
      </defs>
      <!-- Left: Grip Circle -->
      <g transform="translate(170,150)">
        <circle r="115" fill="#12161d" stroke="#344054" stroke-width="2" stroke-dasharray="5 5"/>
        <circle r="80" fill="none" stroke="#1e2531" stroke-width="1"/>
        <line x1="-125" y1="0" x2="125" y2="0" stroke="#252d3b" stroke-width="1.5"/>
        <line x1="0" y1="-125" x2="0" y2="125" stroke="#252d3b" stroke-width="1.5"/>
        <!-- Ideal trail braking path along rim -->
        <path d="M 0 112 A 112 112 0 0 0 112 0 A 112 112 0 0 0 0 -112" fill="none" stroke="#10b981" stroke-width="3.5" marker-end="url(#arr-g)"/>
        <!-- Novice diamond path -->
        <path d="M 0 105 L 35 35 L 95 0 L 35 -35 L 0 -105" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="0" cy="112" r="5" fill="#f59e0b"/>
        <circle cx="80" cy="78" r="5" fill="#38bdf8"/>
        <circle cx="112" cy="0" r="5" fill="#10b981"/>
        <text x="0" y="-130" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="11" font-weight="700">100% ACCEL</text>
        <text x="0" y="139" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="11" font-weight="700">100% BRAKE</text>
        <text x="122" y="4" text-anchor="start" fill="#38bdf8" font-family="monospace" font-size="11" font-weight="700">RIGHT</text>
        <text x="-122" y="4" text-anchor="end" fill="#6b7688" font-family="monospace" font-size="11">LEFT</text>
      </g>
      <!-- Legend -->
      <g transform="translate(360,55)" font-family="sans-serif">
        <text x="0" y="0" fill="#edf2f7" font-size="14" font-weight="700">Reading the Grip Budget</text>
        <line x1="0" y1="26" x2="28" y2="26" stroke="#10b981" stroke-width="3.5"/>
        <text x="38" y="30" fill="#cfd8e3" font-size="12.5">Pro Trace: rides 98–100% rim</text>
        <text x="38" y="47" fill="#9aa5b5" font-size="11.5">(Smooth brake release into turn-in)</text>

        <line x1="0" y1="78" x2="28" y2="78" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="38" y="82" fill="#cfd8e3" font-size="12.5">Novice Trace: drops inside circle</text>
        <text x="38" y="99" fill="#9aa5b5" font-size="11.5">(Off brake completely before turning)</text>

        <rect x="0" y="126" width="250" height="72" rx="6" fill="#15181e" stroke="#252d3b"/>
        <text x="12" y="148" fill="#f59e0b" font-family="monospace" font-size="11" font-weight="700">GOLDEN RULE</text>
        <text x="12" y="167" fill="#cfd8e3" font-size="12">70% Brake + 30% Steer = OK</text>
        <text x="12" y="185" fill="#ef4444" font-size="12">70% Brake + 70% Steer = UNDERSTEER</text>
      </g>
    </svg>`
  },

  trailBraking: {
    caption: "Ideal Trail Braking Telemetry Trace: Fast initial hit to peak threshold pressure, brief plateau, then a smooth, progressive ramp-off as steering angle climbs toward the apex.",
    svg: `<svg viewBox="0 0 660 250" xmlns="http://www.w3.org/2000/svg">
      <!-- Grid -->
      <line x1="55" y1="30" x2="55" y2="205" stroke="#344054" stroke-width="1.5"/>
      <line x1="55" y1="205" x2="630" y2="205" stroke="#344054" stroke-width="1.5"/>
      <line x1="55" y1="75" x2="630" y2="75" stroke="#1e2531" stroke-dasharray="4 4"/>
      <line x1="55" y1="140" x2="630" y2="140" stroke="#1e2531" stroke-dasharray="4 4"/>
      <!-- Phase dividers -->
      <line x1="175" y1="30" x2="175" y2="205" stroke="#252d3b" stroke-dasharray="3 3"/>
      <line x1="400" y1="30" x2="400" y2="205" stroke="#252d3b" stroke-dasharray="3 3"/>
      <text x="115" y="22" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="11">1. THRESHOLD</text>
      <text x="287" y="22" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="11">2. TRAIL-OFF (ROTATION)</text>
      <text x="515" y="22" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="11">3. APEX → EXIT</text>
      <!-- Brake trace (Red/Amber) -->
      <path d="M 65 205 L 88 52 L 175 58 C 235 80, 295 165, 398 205" fill="none" stroke="#ef4444" stroke-width="3.5"/>
      <!-- Bad square brake trace -->
      <path d="M 88 52 L 210 52 L 222 205" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.5"/>
      <!-- Steering trace (Cyan) -->
      <path d="M 65 205 L 170 205 C 235 190, 315 95, 400 88 C 460 92, 520 175, 610 205" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <!-- Throttle trace (Green) -->
      <path d="M 398 205 C 445 195, 505 85, 565 48 L 620 48" fill="none" stroke="#10b981" stroke-width="3.5"/>
      <!-- Labels -->
      <text x="12" y="56" fill="#9aa5b5" font-family="monospace" font-size="10">100%</text>
      <text x="18" y="144" fill="#9aa5b5" font-family="monospace" font-size="10">50%</text>
      <text x="24" y="208" fill="#9aa5b5" font-family="monospace" font-size="10">0%</text>
      <text x="400" y="224" text-anchor="middle" fill="#edf2f7" font-family="monospace" font-size="11">MRP / APEX</text>
      <text x="175" y="224" text-anchor="middle" fill="#9aa5b5" font-family="monospace" font-size="11">TURN-IN</text>
      <!-- Legend -->
      <g transform="translate(80,238)" font-family="monospace" font-size="11">
        <rect x="0" y="-8" width="12" height="3" fill="#ef4444"/><text x="18" y="-4" fill="#cfd8e3">Brake Pressure</text>
        <rect x="145" y="-8" width="12" height="3" fill="#38bdf8"/><text x="163" y="-4" fill="#cfd8e3">Steering Angle</text>
        <rect x="295" y="-8" width="12" height="3" fill="#10b981"/><text x="313" y="-4" fill="#cfd8e3">Throttle</text>
        <line x1="405" y1="-6" x2="420" y2="-6" stroke="#ef4444" stroke-dasharray="3 3"/><text x="426" y="-4" fill="#9aa5b5">Bad "Cliff" Release</text>
      </g>
    </svg>`
  },

  mrpLines: {
    caption: "Maximum Rotation Point (MRP) & V-Line vs. U-Line: A U-line carries higher minimum speed (momentum cars / fast sweepers). A V-line brakes deeper, rotates sharply at the MRP, and straightens exit earlier (high-power cars / corners before long straights).",
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <!-- Track ribbon (90-deg hairpin/corner) -->
      <path d="M 60 220 L 380 220 Q 520 220 520 120 Q 520 40 380 40 L 60 40" fill="none" stroke="#1e2531" stroke-width="68" stroke-linecap="round"/>
      <path d="M 60 220 L 380 220 Q 520 220 520 120 Q 520 40 380 40 L 60 40" fill="none" stroke="#344054" stroke-width="70" stroke-linecap="round" opacity="0.35"/>
      <!-- U-Line (Cyan) -->
      <path d="M 70 242 L 355 242 C 460 242, 488 185, 488 120 C 488 65, 455 55, 360 55 L 70 18" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
      <!-- V-Line (Emerald/Red) -->
      <path d="M 70 242 L 420 242 Q 535 232 532 135 Q 528 85 450 70 L 70 28" fill="none" stroke="#ef4444" stroke-width="3.5"/>
      <!-- MRP Marker -->
      <circle cx="530" cy="135" r="7" fill="#f59e0b" stroke="#0b0d11" stroke-width="2"/>
      <text x="545" y="132" fill="#f59e0b" font-family="monospace" font-size="11" font-weight="700">MRP</text>
      <text x="545" y="146" fill="#9aa5b5" font-size="10.5">(Peak Rotation)</text>
      <!-- Geometric Apex -->
      <circle cx="488" cy="120" r="5" fill="#38bdf8"/>
      <text x="395" y="124" fill="#38bdf8" font-family="monospace" font-size="10.5">U-LINE APEX</text>
      <!-- Direction arrows -->
      <text x="120" y="216" fill="#9aa5b5" font-family="monospace" font-size="11">ENTRY →</text>
      <text x="120" y="54" fill="#10b981" font-family="monospace" font-size="11">← STRAIGHTER EXIT (FULL THROTTLE EARLIER)</text>
      <!-- Legend -->
      <g transform="translate(80,122)" font-family="sans-serif" font-size="12">
        <line x1="0" y1="0" x2="24" y2="0" stroke="#ef4444" stroke-width="3.5"/>
        <text x="32" y="4" fill="#edf2f7">V-Line (Late MRP → Earlier Exit)</text>
        <line x1="0" y1="22" x2="24" y2="22" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="32" y="26" fill="#cfd8e3">U-Line (Higher Min Speed)</text>
      </g>
    </svg>`
  },

  elevation: {
    caption: "Vertical Load & Grip: In a compression (valley), suspension compresses and pushes tires into the tarmac = BONUS GRIP. Over a crest (hilltop), the car goes light = SUDDEN LOSS OF GRIP (straighten wheel & ease inputs).",
    svg: `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg">
      <!-- Road elevation profile -->
      <path d="M 30 100 C 120 100, 160 175, 240 175 C 320 175, 370 60, 460 60 C 530 60, 570 130, 610 130" fill="none" stroke="#344054" stroke-width="10" stroke-linecap="round"/>
      <path d="M 30 100 C 120 100, 160 175, 240 175 C 320 175, 370 60, 460 60 C 530 60, 570 130, 610 130" fill="none" stroke="#9aa5b5" stroke-width="2" stroke-dasharray="6 6"/>
      <!-- Compression zone -->
      <circle cx="240" cy="175" r="8" fill="#10b981"/>
      <line x1="240" y1="115" x2="240" y2="160" stroke="#10b981" stroke-width="3"/>
      <polygon points="234,156 246,156 240,166" fill="#10b981"/>
      <text x="240" y="96" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="11.5" font-weight="700">COMPRESSION (+GRIP)</text>
      <text x="240" y="111" text-anchor="middle" fill="#9aa5b5" font-size="11">Car loads into tarmac: brake/turn harder</text>
      <!-- Crest zone -->
      <circle cx="460" cy="60" r="8" fill="#ef4444"/>
      <line x1="460" y1="52" x2="460" y2="18" stroke="#ef4444" stroke-width="3"/>
      <polygon points="454,22 466,22 460,12" fill="#ef4444"/>
      <text x="460" y="96" text-anchor="middle" fill="#ef4444" font-family="monospace" font-size="11.5" font-weight="700">CREST (-GRIP)</text>
      <text x="460" y="111" text-anchor="middle" fill="#9aa5b5" font-size="11">Car goes light: finish rotation BEFORE crest</text>
    </svg>`
  },

  brakeBias: {
    caption: "Brake Bias Balance: Shifting bias forward stabilizes corner entry (front locks first → understeer). Shifting bias rearward increases entry rotation (rear helps turn the car, but too far = rear lockup/spin).",
    svg: `<svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg">
      <!-- Car silhouette top-down -->
      <rect x="210" y="65" width="220" height="80" rx="22" fill="#15181e" stroke="#344054" stroke-width="2"/>
      <!-- Tires -->
      <rect x="375" y="53" width="38" height="14" rx="4" fill="#ef4444"/>
      <rect x="375" y="143" width="38" height="14" rx="4" fill="#ef4444"/>
      <rect x="227" y="53" width="38" height="14" rx="4" fill="#38bdf8"/>
      <rect x="227" y="143" width="38" height="14" rx="4" fill="#38bdf8"/>
      <text x="320" y="109" text-anchor="middle" fill="#9aa5b5" font-family="monospace" font-size="12">DIRECTION →</text>
      <!-- Left Callout: Rearward -->
      <text x="30" y="82" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="700">← REARWARD (e.g. 52%)</text>
      <text x="30" y="102" fill="#cfd8e3" font-size="12">• More entry rotation</text>
      <text x="30" y="120" fill="#cfd8e3" font-size="12">• Shorter stopping in slow hairpins</text>
      <text x="30" y="138" fill="#f59e0b" font-size="11.5">⚠ Risk: Rear snap on trail-brake</text>
      <!-- Right Callout: Forward -->
      <text x="455" y="82" fill="#ef4444" font-family="monospace" font-size="12" font-weight="700">FORWARD (e.g. 58%) →</text>
      <text x="455" y="102" fill="#cfd8e3" font-size="12">• Stable under heavy braking</text>
      <text x="455" y="120" fill="#cfd8e3" font-size="12">• Better on worn rear tires / rain</text>
      <text x="455" y="138" fill="#f59e0b" font-size="11.5">⚠ Risk: Front lockup / push wide</text>
    </svg>`
  },

  vortexOfDanger: {
    caption: "The Vortex of Danger (Randy Pobst): The red triangle between the lead car's turn-in point and the apex is a blind spot. If your nose isn't meaningfully alongside BEFORE turn-in, do NOT stick it in the vortex.",
    svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg">
      <!-- Track corner -->
      <path d="M 40 190 L 340 190 Q 470 190 470 70 L 470 20" fill="none" stroke="#1e2531" stroke-width="110"/>
      <!-- Apex kerb -->
      <path d="M 340 135 Q 415 135 415 70" fill="none" stroke="#ef4444" stroke-width="6" stroke-dasharray="10 8"/>
      <!-- Vortex Triangle -->
      <polygon points="270,205 412,132 340,135" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Lead Car -->
      <rect x="245" y="195" width="64" height="30" rx="6" fill="#38bdf8" stroke="#0b0d11" stroke-width="2"/>
      <text x="277" y="214" text-anchor="middle" fill="#06202e" font-family="monospace" font-size="10" font-weight="800">LEAD</text>
      <!-- Lead car path -->
      <path d="M 309 210 Q 390 205 415 135 Q 430 95 470 40" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5 4"/>
      <!-- Trailing Car (Too far back) -->
      <rect x="145" y="152" width="64" height="30" rx="6" fill="#f59e0b" stroke="#0b0d11" stroke-width="2"/>
      <text x="177" y="171" text-anchor="middle" fill="#231602" font-family="monospace" font-size="10" font-weight="800">TRAIL</text>
      <path d="M 209 167 L 330 152" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="3 3"/>
      <!-- Labels -->
      <text x="480" y="155" fill="#ef4444" font-family="monospace" font-size="12" font-weight="700">VORTEX OF DANGER</text>
      <text x="480" y="173" fill="#cfd8e3" font-size="12">Lead driver's eyes are</text>
      <text x="480" y="190" fill="#cfd8e3" font-size="12">already on the apex.</text>
      <text x="480" y="212" fill="#10b981" font-size="12">✓ Safe: Overlap BEFORE</text>
      <text x="480" y="229" fill="#10b981" font-size="12">  turn-in, or wait for exit.</text>
    </svg>`
  },

  switchback: {
    caption: "The Switchback (Over-Under): When the defender covers the inside, brake slightly earlier on the wide line, rotate late, and cut underneath their slow exit with far more throttle.",
    svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
      <!-- Track -->
      <path d="M 40 190 L 360 190 Q 490 190 490 115 Q 490 45 360 45 L 40 45" fill="none" stroke="#1e2531" stroke-width="72" stroke-linecap="round"/>
      <!-- Defender (Inside, pushed wide on exit) -->
      <path d="M 70 164 L 360 164 C 455 164, 495 140, 495 95 C 495 55, 455 20, 350 20 L 70 20" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"/>
      <!-- Attacker Switchback (Wide entry, late apex, tight fast exit) -->
      <path d="M 70 212 L 385 212 C 495 212, 520 140, 480 95 C 445 65, 410 66, 355 68 L 70 68" fill="none" stroke="#10b981" stroke-width="3.5"/>
      <!-- Labels -->
      <text x="120" y="156" fill="#ef4444" font-family="monospace" font-size="11">DEFENDER (tight entry → forced wide)</text>
      <text x="110" y="232" fill="#10b981" font-family="monospace" font-size="11">ATTACKER (stay wide → late apex)</text>
      <text x="100" y="92" fill="#10b981" font-family="monospace" font-size="11.5" font-weight="700">← FULL THROTTLE UNDERNEATH</text>
    </svg>`
  }
};
