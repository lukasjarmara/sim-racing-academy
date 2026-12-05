// Complete 22-Lesson Open Sim Racing Academy Curriculum
// All YouTube IDs verified via YouTube oEmbed.
window.ACADEMY_LEVELS = [
  { id: "L1", track: "Car Handling Series", name: "Level 1: Consistency & Confidence", badgeClass: "badge-l1" },
  { id: "L2", track: "Car Handling Series", name: "Level 2: Balance & Speed", badgeClass: "badge-l2" },
  { id: "L3", track: "Car Handling Series", name: "Level 3: Cornering Precision", badgeClass: "badge-l3" },
  { id: "L4", track: "Car Handling Series", name: "Level 4: Mastery & Telemetry", badgeClass: "badge-l4" },
  { id: "L5", track: "Racecraft Series", name: "Level 5: Wheel-to-Wheel & Race IQ", badgeClass: "badge-l5" }
];

window.ACADEMY_LESSONS = [
  // ================= LEVEL 1 =================
  {
    id: "1.1",
    level: "L1",
    title: "Rig Setup, Posture & How to Train",
    subtitle: "Ergonomics, FOV discipline, and deliberate practice instead of hotlapping.",
    duration: "15m watch · 15m setup",
    videos: [
      { id: "GMnDlnKcaw0", title: "Sim Racing School Ep. 1 – Intro & Guidelines", author: "Logitech G × Suellio Almeida", duration: "4:21", scope: "full", start: 0, rangeLabel: "Full · 4:21" },
      { id: "njiMC6X8yRc", title: "Sim Racing School Ep. 2 – Posture Tips", author: "Logitech G × Suellio Almeida", duration: "5:25", scope: "full", start: 0, rangeLabel: "Full · 5:25" }
    ],
    summary: `
      <h3>Why Posture & Setup Come Before Speed</h3>
      <p>Fast, repeatable inputs come from <strong>muscle memory</strong>, not reacting at the last millisecond. If your shoulders are locked straight, your pedals slide away, or your FOV is warped, your brain gets inconsistent feedback on every lap.</p>
      <ul>
        <li><strong>Wheel distance:</strong> Rest your wrists comfortably on top of the steering rim with your shoulders relaxed back against the seat. This gives roughly a 90°–110° bend at the elbows so you can turn smoothly without tensing your traps.</li>
        <li><strong>Pedal ergonomics:</strong> Use your <strong>entire leg/hip</strong> for heavy braking (especially on load-cell pedals), not just your ankle. Keep your heel anchored only for light modulation and throttle control.</li>
        <li><strong>Deliberate practice rule:</strong> Never mindlessly hotlap for an hour. Pick <strong>one skill per 15-minute stint</strong> (e.g., braking references or light hands) and judge success by execution, not lap time.</li>
      </ul>
    `,
    telemetryCue: "If your brake trace looks jagged or peaks at a different % every lap (e.g., 72%, 88%, 64%), check chair flex, pedal slip, and seating distance before blaming your foot.",
    mistakes: [
      { bad: "Gripping the wheel with locked elbows and raised shoulders.", fix: "Pull the wheel closer until elbows sit near 90°–100° and drop your shoulders every straight." },
      { bad: "Practicing for 60 minutes chasing one lucky PB lap.", fix: "Run structured 10-lap blocks focusing on a single corner or single input technique." }
    ],
    drills: [
      { id: "1.1-d1", title: "Ergonomic & FFB Clipping Check", desc: "Adjust wheel distance so wrists rest on top of the rim; check your sim's FFB meter to confirm zero clipping in high-G corners.", goal: "Pass: 0 FFB clipping + relaxed shoulders on straights" },
      { id: "1.1-d2", title: "Baseline 10-Lap Benchmark", desc: "Pick one familiar car/track (e.g., MX-5 at Okayama or GT3 at Spa) and record 10 clean laps to establish your starting average & spread.", goal: "Pass: Record your 10-lap average & best lap in Notes below" }
    ]
  },
  {
    id: "1.2",
    level: "L1",
    title: "Vision & Reference Points",
    subtitle: "Your car goes where your eyes look—learn to read the track 2 seconds ahead.",
    duration: "20m watch · 20m track",
    videos: [
      { id: "UyCVFBeBbto", title: "Sim Racing School Ep. 4 – Vision", author: "Logitech G × Suellio Almeida", duration: "4:30", scope: "full", start: 0, rangeLabel: "Full · 4:30" },
      { id: "r4nyExkzseE", title: "Vision on Track: The Most Important Technique", author: "Driver61", duration: "5:30", scope: "full", start: 0, rangeLabel: "Full · 5:30" }
    ],
    summary: `
      <h3>The 3-Step Eye Sequence</h3>
      <p>Slow drivers stare at the asphalt 10 meters in front of the bumper and react late. Fast drivers move their focal vision one phase ahead of where the car currently is:</p>
      <ul>
        <li><strong>Approach → Brake Marker:</strong> Lock onto a permanent, stationary reference (distance board, tarmac patch, marshal post—never shadows or rubber marks that shift).</li>
        <li><strong>Before Braking Finishes → Apex:</strong> The moment you hit the brake pedal, your eyes should already snap to the apex. Your peripheral vision handles the turn-in marker.</li>
        <li><strong>Before Apex → Exit Kerb:</strong> As the nose points toward the apex, shift your eyes all the way to the exit kerb. Looking at the exit naturally makes your hands unwind the wheel smoothly.</li>
      </ul>
    `,
    telemetryCue: "Sawtooth steering inputs (micro-corrections mid-corner) almost always mean your eyes are stuck on the apex or bumper instead of looking to the exit.",
    mistakes: [
      { bad: "Staring at the braking board until you pass it, causing late turn-in.", fix: "Snap your eyes to the apex the instant your foot touches the brake." },
      { bad: "Target fixation: staring at the gravel trap or wall when you run wide.", fix: "Force your eyes back onto the clean tarmac exit—your hands will follow." }
    ],
    drills: [
      { id: "1.2-d1", title: "Out-Loud Eye Callouts", desc: "Run 5 laps at 80% pace calling out 'Brake → Apex → Exit' right as your eyes jump to each target.", goal: "Pass: Zero missed apexes for 5 consecutive laps" },
      { id: "1.2-d2", title: "Fixed Marker Audit", desc: "Write down one permanent brake marker for every heavy braking zone on your chosen track.", goal: "Pass: Hit your exact brake marker 8/10 times per corner" }
    ]
  },
  {
    id: "1.3",
    level: "L1",
    title: "Car Capabilities & Straight-Line Braking",
    subtitle: "Master initial-to-peak brake pressure before worrying about trail braking.",
    duration: "30m watch · 25m track",
    videos: [
      { id: "7MDLaBzCKZc", title: "Sim Racing School Ep. 3 – Understanding Car Capabilities", author: "Logitech G × Suellio Almeida", duration: "4:20", scope: "full", start: 0, rangeLabel: "Full · 4:20" },
      { id: "iQv91YJCqJY", title: "Sim Racing School Ep. 5 – Braking", author: "Logitech G × Suellio Almeida", duration: "4:40", scope: "full", start: 0, rangeLabel: "Full · 4:40" },
      { id: "uceoiawBBcM", title: "How to be a CONSISTENT racing driver - Part 1. Braking", author: "Suellio Almeida", duration: "19:40", scope: "full", start: 0, rangeLabel: "Full · 19:40" }
    ],
    summary: `
      <h3>Stop Bleeding Time Before You Even Turn</h3>
      <p>Braking is the #1 source of lap time and crashes. Before combining braking and steering, you must master <strong>straight-line threshold braking</strong>:</p>
      <ul>
        <li><strong>Fast, progressive initial hit:</strong> Don't stomp like a light switch (which shocks the suspension before weight transfers forward and locks the fronts), and don't creep onto the pedal slowly (which wastes 30 meters of braking zone). Reach peak pressure in ~0.15–0.25s.</li>
        <li><strong>Mechanical vs. Aero braking:</strong> High-downforce cars (F3, GT3, LMP) have massive grip at 240 km/h and much less at 80 km/h—so peak brake pressure happens immediately and must bleed down as speed drops. Low-downforce cars (MX-5, GR86) rely on mechanical grip and hold a flatter pressure curve.</li>
        <li><strong>Consistency beats bravery:</strong> Braking 5 meters earlier and hitting your apex every lap is faster over a race than braking 5 meters later and missing the apex by a car-width.</li>
      </ul>
    `,
    telemetryCue: "Look for a steep, clean rise to your target peak (e.g., 80% in a GT3 or non-ABS threshold) without a slow 1-second ramp-up or violent ABS chatter.",
    mistakes: [
      { bad: "Creeping onto the brake pedal ('lazy braking'), losing 0.2s per heavy zone.", fix: "Practice hitting target pressure within 0.2s at the exact marker." },
      { bad: "Slamming 100% brake in a GT3 and riding ABS all the way to turn-in.", fix: "Aim for ~75–85% peak pressure just below heavy ABS intervention so the tires stay cool and responsive." }
    ],
    drills: [
      { id: "1.3-d1", title: "Full-Stop Threshold Drill", desc: "On a long straight, brake from top gear to 0 km/h in a straight line 5 times, trying to stop in the shortest distance without locking or heavy ABS.", goal: "Pass: 5 repeatable stops within 5 meters of each other" },
      { id: "1.3-d2", title: "Early-Brake Rhythm Stint", desc: "Brake 10 meters earlier than your PB marker for 5 laps, focusing purely on smooth, repeatable deceleration.", goal: "Pass: All 5 laps within 0.5s of each other" }
    ]
  },
  {
    id: "1.4",
    level: "L1",
    title: "Car Positioning, Racing Lines & Learning Tracks",
    subtitle: "Use 100% of the track width and learn any new circuit in 15 minutes.",
    duration: "35m watch · 25m track",
    videos: [
      { id: "rows6ufgy8U", title: "Sim Racing School Ep. 6 – Positioning & Angle", author: "Logitech G × Suellio Almeida", duration: "2:47", scope: "full", start: 0, rangeLabel: "Full · 2:47" },
      { id: "aZlOkt1oU2k", title: "The Racing Line - How to Drive the Perfect Corner", author: "Driver61", duration: "8:37", scope: "full", start: 0, rangeLabel: "Full · 8:37" },
      { id: "dkmU_M5C_zo", title: "Beginner's Guide To Racing Lines - How They Work", author: "Danny Lee", duration: "16:40", scope: "segment", start: 99, end: 911, rangeLabel: "1:39–15:11" },
      { id: "vws09XZhiRc", title: "How to Learn a New Circuit, Fast", author: "Driver61", duration: "22:44", scope: "full", start: 0, rangeLabel: "Full · 22:44" }
    ],
    summary: `
      <h3>Track Width = Free Grip</h3>
      <p>Every meter of track you leave unused on entry, apex, or exit shrinks the radius of the corner and forces you to drive slower. Positioning is not just 'outside-inside-outside'—it's about <strong>pointing the car straight onto the next straight as early as possible</strong>.</p>
      <ul>
        <li><strong>Priority rule:</strong> Corners leading onto long straights are worth 5× more lap time than corners leading into another slow corner. Always sacrifice entry speed for a straighter, earlier exit onto a long straight.</li>
        <li><strong>Entry positioning:</strong> Get your outside wheels all the way to the white line/kerb before turn-in. Leaving 1 meter on entry costs you 2–3 km/h at the apex.</li>
        <li><strong>Learning a new track:</strong> Turn OFF the virtual racing line immediately. Do 3 slow sighting laps memorizing corner direction and braking boards, then build speed from exit backwards.</li>
      </ul>
    `,
    telemetryCue: "Compare your track map trace to a fast lap: if you aren't touching the outer edge on entry, kissing the inside kerb at the apex, and using the full exit kerb, you're leaving free tenths.",
    mistakes: [
      { bad: "Turning in too early (early apex), running out of road on exit, and having to lift off the throttle.", fix: "Delay turn-in by 2–3 meters until you can get on throttle at the apex without lifting." },
      { bad: "Keeping the sim's driving line assist turned on.", fix: "Disable it permanently—it forces your eyes down onto the road right in front of the hood." }
    ],
    drills: [
      { id: "1.4-d1", title: "Full-Width Audit", desc: "Watch your own exterior chase-cam replay for 2 laps. Note every corner where you left more than half a car-width unused on entry, apex, or exit.", goal: "Pass: Fix all unused width on your next 5-lap stint" },
      { id: "1.4-d2", title: "No-Line Sighting Drill", desc: "Load a track you've never driven (racing line OFF) and run 10 clean laps without an off-track.", goal: "Pass: 10 consecutive clean laps with fixed brake markers" }
    ]
  },
  {
    id: "1.5",
    level: "L1",
    title: "Light Hands, String Theory & Consistency",
    subtitle: "Stop fighting the steering wheel—let force feedback tell you where the limit is.",
    duration: "20m watch · 20m track",
    videos: [
      { id: "F_UALLStxH0", title: "Sim Racing School Ep. 8 – Advanced String Theory", author: "Logitech G × Suellio Almeida", duration: "5:34", scope: "full", start: 0, rangeLabel: "Full · 5:34" },
      { id: "sZG1P5hS5u4", title: "Are You Braking Early? Find MASSIVE Lap Time on the Brakes", author: "Driver61", duration: "6:02", scope: "full", start: 0, rangeLabel: "Full · 6:02" }
    ],
    summary: `
      <h3>The Invisible String Between Wheel & Pedals</h3>
      <p>Imagine a string tied from the bottom of your steering wheel to your right foot. The more you turn the wheel, the less you can press the brake or throttle. As you unwind the wheel, the string gives you slack to squeeze full throttle.</p>
      <ul>
        <li><strong>Light hands:</strong> Hold the wheel as if you're holding a baby bird—firm enough not to drop it, light enough not to crush it. A death-grip numbs your hands to the subtle FFB lightening that warns you of front-tire scrub (understeer).</li>
        <li><strong>One smooth steering arc:</strong> Aim for a single, decisive turn-in motion and a single smooth unwind on exit. Multiple stabs at the wheel upset weight transfer and scrub speed.</li>
        <li><strong>Consistency before pace:</strong> Level 1 is complete when you can run 10 consecutive laps within 0.5s with zero spins or off-tracks.</li>
      </ul>
    `,
    telemetryCue: "Your steering trace should look like a smooth bell curve—not a staircase or jagged sawtooth.",
    mistakes: [
      { bad: "Cranking MORE steering angle when the car understeers.", fix: "Over-turning scrubs the front tires hotter and slower. Open the wheel slightly (5–10°) or stay lightly on the brake to regain bite." },
      { bad: "Death-gripping the wheel under heavy braking.", fix: "Consciously relax your thumbs and fingers on every straightaway." }
    ],
    drills: [
      { id: "1.5-d1", title: "Two-Finger Light-Hands Stint", desc: "Run 5 laps at 85% pace consciously keeping a feather-light grip on the wheel, feeling FFB weight build and lighten.", goal: "Pass: Notice the exact steering angle where FFB goes light (understeer)" },
      { id: "1.5-d2", title: "Level 1 Graduation Test", desc: "Complete 10 consecutive laps at race pace with 0 spins, 0 off-tracks, and all 10 laps within 0.6s of your average.", goal: "Pass: 10/10 clean laps within 0.6s spread → Advance to Level 2!" }
    ]
  },

  // ================= LEVEL 2 =================
  {
    id: "2.1",
    level: "L2",
    title: "Weight Transfer & The Traction Circle",
    subtitle: "Grip isn't fixed—you create and move grip with your pedals.",
    duration: "25m watch · 20m track",
    diagram: "tractionCircle",
    videos: [
      { id: "qCE54-H2zkM", title: "Weight (or Load) Transfer Explained", author: "Driver61", duration: "8:51", scope: "full", start: 0, rangeLabel: "Full · 8:51" },
      { id: "0A7pTrlSy34", title: "Grip on Track Explained: Grip Circle & Driving on the Edge", author: "Driver61", duration: "16:39", scope: "full", start: 0, rangeLabel: "Full · 16:39" }
    ],
    summary: `
      <h3>You Don't Steer With Just the Wheel</h3>
      <p>Every time you brake, weight shifts forward onto the front tires—squishing them into the tarmac and giving them <strong>more grip</strong>, while lightening the rears. Every time you accelerate, weight shifts rearward—giving the rears grip and lightening the fronts.</p>
      <ul>
        <li><strong>The Grip Budget (Traction Circle):</strong> A tire has 100% total grip. If you use 100% for straight-line braking, you have 0% left for turning. To turn while braking, you must trade braking force for cornering force along the outer rim of the circle.</li>
        <li><strong>Smoothness = Speed:</strong> Abrupt pedal snaps spike the suspension and bounce load off the tires. Smoothly rolling off the brake keeps the front nose planted right through turn-in.</li>
      </ul>
    `,
    telemetryCue: "In telemetry, check for 'dead zones' where both brake and throttle are 0% while steering is still low—that means you dropped inside the traction circle and wasted grip.",
    mistakes: [
      { bad: "Popping completely off the brake before turning the wheel.", fix: "The front springs rebound, unloading the front tires right when you ask them to turn—causing entry understeer." },
      { bad: "Stabbing throttle mid-corner to 'push' through understeer.", fix: "Throttle shifts weight OFF the front tires, making understeer worse. Lift slightly to put weight back on the nose." }
    ],
    drills: [
      { id: "2.1-d1", title: "Lift-to-Turn Exercise", desc: "In a medium-speed corner, intentionally enter slightly fast on maintenance throttle, then lift 20% throttle and feel the nose tuck inward immediately.", goal: "Pass: Clearly feel the car tighten its line from a throttle lift alone" }
    ]
  },
  {
    id: "2.2",
    level: "L2",
    title: "Trail Braking Mastery",
    subtitle: "The #1 skill separating midfield drivers from aliens: steering the car with the brake pedal.",
    duration: "45m watch · 40m track",
    diagram: "trailBraking",
    videos: [
      { id: "RK6kE0ftFA0", title: "5 Steps to FINALLY Master TRAIL BRAKING in Racing", author: "Suellio Almeida", duration: "7:30", scope: "segment", start: 0, end: 445, rangeLabel: "0:00–7:25" },
      { id: "0cX116actow", title: "The Biggest Trail Braking MISTAKE in Racing", author: "Suellio Almeida", duration: "24:03", scope: "full", start: 0, rangeLabel: "Full · 24:03" },
      { id: "tvcuGoVhpxw", title: "How to Trail Brake: A Step-by-Step Guide", author: "Driver61", duration: "11:40", scope: "full", start: 0, rangeLabel: "Full · 11:40" },
      { id: "eUdaWbr1KB4", title: "Trail Braking: 5 Mistakes DESTROYING Your Laptime", author: "Driver61", duration: "6:49", scope: "full", start: 0, rangeLabel: "Full · 6:49" },
      { id: "nVDfSDfVn18", title: "Trailbraking In Sim Racing", author: "Danny Lee", duration: "10:36", scope: "full", start: 0, rangeLabel: "Full · 10:36" }
    ],
    summary: `
      <h3>Trail Braking Is About Rotation, Not Late Braking</h3>
      <p>The biggest myth in sim racing is that trail braking is just a trick to brake later. In reality, trail braking is a <strong>balance tool</strong>: by holding a light 5%–15% brake pressure past turn-in toward the apex, you keep weight on the front tires while keeping the rear light enough to pivot the nose toward the exit.</p>
      <ul>
        <li><strong>The 3-Stage Release:</strong> (1) Peak threshold braking in a straight line → (2) Smoothly bleed from peak down to ~15–20% as you begin turning in → (3) Gently feather that final 10% → 0% right at the apex/MRP.</li>
        <li><strong>The Golden Ratio:</strong> Too much brake + steering = rear snaps around (oversteer) or fronts lock (understeer). Too fast a release = nose lifts and pushes wide.</li>
        <li><strong>Don't rush to 0%:</strong> The magic happens in the final 1%–10% of brake pressure. Learn to hold 5% brake cleanly without letting your foot bounce off the pedal.</li>
      </ul>
    `,
    telemetryCue: "Your brake trace should look like a shark fin: steep vertical climb up, then a long, smooth curved slide down to 0% right at minimum speed (apex).",
    mistakes: [
      { bad: "The 'Cliff' brake trace: holding 80% then dropping vertically to 0% before turn-in.", fix: "Focus on stretching the release over 1.5–2 seconds so it tapers smoothly into the apex." },
      { bad: "Holding 30–40% brake too deep while adding full steering lock.", fix: "Bleed down to <15% before adding heavy steering angle." }
    ],
    drills: [
      { id: "2.2-d1", title: "5% Pedal Control Drill", desc: "While parked in the pits with your pedal HUD open, practice holding 80% → smoothly dropping to 20% → holding 5% for 2 full seconds → 0%.", goal: "Pass: Hit and hold 5%–10% smoothly 5 times in a row without jitter" },
      { id: "2.2-d2", title: "One-Corner Trail Brake Loop", desc: "Pick a single 90° or hairpin corner (e.g., Monza T1, Okayama Hairpin, Laguna Seca T2). Do 15 reps watching your pedal trace to shape a clean shark fin.", goal: "Pass: Nose rotates cleanly to apex with 15° less steering angle than before" }
    ]
  },
  {
    id: "2.3",
    level: "L2",
    title: "Slip Angle: The True Limit of Grip",
    subtitle: "Why tires produce peak grip slightly past straight—and how to feel it without drifting.",
    duration: "25m watch · 25m track",
    videos: [
      { id: "DT-1REn31eQ", title: "The True Limit in Motorsports - Slip Angle Explained", author: "Suellio Almeida", duration: "13:34", scope: "full", start: 0, rangeLabel: "Full · 13:34" },
      { id: "V6MX-xMY6M4", title: "Slip Angle in Sim Racing - Nail This and Smash Your Lap Times", author: "Danny Lee", duration: "10:39", scope: "full", start: 0, rangeLabel: "Full · 10:39" }
    ],
    summary: `
      <h3>Maximum Grip Happens When the Rubber Stretches</h3>
      <p><strong>Slip angle</strong> is the tiny angle (typically 4°–8° on racing slicks) between where a tire is <em>pointing</em> and where it is <em>actually traveling</em>. It is NOT drifting.</p>
      <ul>
        <li><strong>Under the peak (0°–3°):</strong> The car feels planted and silent, but you are leaving grip on the table—you aren't at the limit yet.</li>
        <li><strong>At optimal slip angle (~5°–7°):</strong> The tire contact patch deforms and generates maximum lateral force. You hear a subtle, continuous tire scrub sound and feel the car 'floating' lightly through the apex.</li>
        <li><strong>Past the peak (>10°):</strong> Grip falls off a cliff, tire surface temps spike, and you either scrub into understeer or slide into slow oversteer.</li>
      </ul>
    `,
    telemetryCue: "Compare your steering angle vs. yaw rate: at optimal slip angle, the car rotates with minimal extra steering input and carries 3–5 km/h higher minimum corner speed.",
    mistakes: [
      { bad: "Thinking 'silent tires = fast driving'.", fix: "Turn tire audio UP slightly in your sim settings and learn the difference between optimal scrub (soft hum) and overheating slide (loud screech)." },
      { bad: "Confusing slip angle with big smoky drifts.", fix: "Optimal slip angle is barely visible from outside the car—if you need huge opposite lock, you went way past it." }
    ],
    drills: [
      { id: "2.3-d1", title: "Audio-Guided Sweeper Drill", desc: "Turn tire volume to 100% and engine to 60%. Drive a long medium-speed sweeper, increasing entry speed by 2 km/h each lap until you hear the tires gently 'sing' without sliding wide.", goal: "Pass: Sustain optimal tire hum through the full mid-corner arc" }
    ]
  },
  {
    id: "2.4",
    level: "L2",
    title: "Oversteer vs. Understeer & Rotation Control",
    subtitle: "Why controlled oversteer is faster than understeer—and how to catch slides instinctively.",
    duration: "30m watch · 30m track",
    videos: [
      { id: "SD8SZ5qNLtY", title: "Why OVERSTEER is Faster than Understeer (the ULTIMATE answer)", author: "Suellio Almeida", duration: "17:10", scope: "full", start: 0, rangeLabel: "Full · 17:10" },
      { id: "98TCC6z8dB8", title: "Oversteer or Understeer? Advanced Sim Technique Explained", author: "Suellio Almeida", duration: "9:24", scope: "full", start: 0, rangeLabel: "Full · 9:24" }
    ],
    summary: `
      <h3>Front-Limited vs. Rear-Limited Driving</h3>
      <p>Most intermediates are terrified of oversteer, so they drive understeery lines/setups. The problem: <strong>understeer is a dead end</strong>—once the front tires saturate, you simply have to wait and lose time. <strong>Mild, controlled oversteer</strong> points the nose toward the exit early so you can get back to full throttle sooner.</p>
      <ul>
        <li><strong>Diagnose the phase:</strong> Entry oversteer (too much trail brake / rearward bias), Mid-corner oversteer (lifting abruptly or too much speed), Exit oversteer (too much throttle while steering wheel is still turned).</li>
        <li><strong>Micro-corrections, not panic catches:</strong> Catching rotation early takes a 10°–15° flick of the wheel and a slight pause on throttle—NOT chopping throttle to 0% (which throws weight forward and causes a worse snap spin!).</li>
      </ul>
    `,
    telemetryCue: "Watch for tiny 5°–15° counter-steer blips at the apex on pro laps—that's the car dancing right on the nose-in limit.",
    mistakes: [
      { bad: "Lifting completely off the gas (100% → 0%) the moment the rear steps out on exit.", fix: "Hold steady throttle (or ease off 20–30%) while counter-steering—a full lift snaps weight forward and spins the car." },
      { bad: "Waiting too long to counter-steer, then over-correcting into a tank-slapper.", fix: "Keep light hands so FFB naturally pulls the wheel toward the slide; unwind smoothly as the rear regains grip." }
    ],
    drills: [
      { id: "2.4-d1", title: "Intentional Oversteer Catch Drill", desc: "In a safe wide hairpin (open practice), intentionally induce mild entry rotation with extra trail brake and catch it with a small wheel unwind—without spinning.", goal: "Pass: 5 controlled entry rotations caught cleanly without losing the apex" }
    ]
  },
  {
    id: "2.5",
    level: "L2",
    title: "Corner Exit & Throttle Application",
    subtitle: "Unwind the wheel as you squeeze the throttle—exit speed pays off all the way down the straight.",
    duration: "25m watch · 25m track",
    videos: [
      { id: "CcGGK77wyg8", title: "Sim Racing School Ep. 9 – Corner Exit", author: "Logitech G × Suellio Almeida", duration: "4:01", scope: "full", start: 0, rangeLabel: "Full · 4:01" },
      { id: "0Bbekgk1tQA", title: "YOU'VE been taught the WRONG technique [THROTTLE]", author: "LastTenth", duration: "6:57", scope: "segment", start: 36, end: 386, rangeLabel: "0:36–6:26" }
    ],
    summary: `
      <h3>The Exit Rule: Only Commit When You Don't Have to Lift</h3>
      <p>Getting on the throttle 0.2 seconds too early—forcing you to hesitate or lift mid-exit—is slower than waiting 0.1 seconds until the car is rotated and then rolling cleanly to 100% throttle.</p>
      <ul>
        <li><strong>Throttle kills rotation:</strong> Pressing throttle shifts weight to the rear and locks the differential under power, which naturally wants to push the car straight. Finish rotating the car BEFORE committing to heavy throttle.</li>
        <li><strong>Progressive squeeze:</strong> Roll smoothly from 0% → 50% → 100% in direct proportion to how much steering lock you are unwinding.</li>
        <li><strong>Track-out freedom:</strong> Let the car naturally drift all the way out to the exit kerb. Fighting to stay in the middle of the track on exit means you left throttle on the table.</li>
      </ul>
    `,
    telemetryCue: "Look for a clean, monotonic throttle ramp from apex to 100%—zero 'double-pumps' (going to 60%, lifting to 30%, then going to 100%).",
    mistakes: [
      { bad: "Stabbing 50%+ throttle before the car has finished rotating, causing exit understeer.", fix: "Be patient at the apex: wait until the nose points at the exit kerb, then commit smoothly." },
      { bad: "Keeping steering angle locked while flooring the throttle in a RWD car.", fix: "Open the wheel first—let the car use the full width of the exit kerb." }
    ],
    drills: [
      { id: "2.5-d1", title: "Zero-Lift Exit Drill", desc: "For 5 laps, once your foot begins pressing the throttle after the apex, you are NOT allowed to lift. If you have to lift, you got on throttle too early.", goal: "Pass: 5 consecutive laps with zero throttle double-pumps on exit" }
    ]
  },

  // ================= LEVEL 3 =================
  {
    id: "3.1",
    level: "L3",
    title: "Maximum Rotation Point (MRP)",
    subtitle: "Forget the 'geometric apex'—find the exact point where the car finishes turning.",
    duration: "15m watch · 25m track",
    diagram: "mrpLines",
    videos: [
      { id: "B92vFKKjyB0", title: "Sim Racing School Ep. 7 – Maximum Rotation Point (MRP)", author: "Logitech G × Suellio Almeida", duration: "3:51", scope: "full", start: 0, rangeLabel: "Full · 3:51" }
    ],
    summary: `
      <h3>What Is the Maximum Rotation Point (MRP)?</h3>
      <p>One of Suellio Almeida's signature frameworks is replacing the vague word "apex" with the <strong>Maximum Rotation Point (MRP)</strong>: the single point in a corner where your car hits its lowest speed, highest yaw rotation, and transitions from <em>slowing/rotating</em> to <em>straightening/accelerating</em>.</p>
      <ul>
        <li><strong>Not always the geometric middle:</strong> On corners leading onto a long straight, the MRP sits <em>later</em> and sometimes slightly deeper than the geometric apex so your exit trajectory is straighter.</li>
        <li><strong>Everything feeds the MRP:</strong> Your braking point, trail-brake release rate, and entry angle exist solely to arrive at the MRP already pointed toward the exit.</li>
      </ul>
    `,
    telemetryCue: "On telemetry, your MRP is the exact point where Speed hits its local minimum, Brake hits 0%, and Throttle begins rising.",
    mistakes: [
      { bad: "Treating every corner's geometric midpoint as the place to finish braking.", fix: "Identify where you need the car pointed to get on full throttle earliest—place your MRP there." }
    ],
    drills: [
      { id: "3.1-d1", title: "MRP Mapping Exercise", desc: "Pick 3 key corners on your track. Experiment with moving your minimum-speed point 3 meters later (late MRP) and compare exit speed 200m down the straight.", goal: "Pass: Gain +2–4 km/h end-of-straight speed on at least one key corner" }
    ]
  },
  {
    id: "3.2",
    level: "L3",
    title: "Rotation Density Around MRP (V-Line vs. U-Line)",
    subtitle: "When to carry rolling speed (U-shape) vs. when to square off the corner (V-shape).",
    duration: "15m watch · 25m track",
    diagram: "mrpLines",
    videos: [
      { id: "dXjyXAwK0PU", title: "Sim Racing School Ep. 10 – Rotation Density Around MRP", author: "Logitech G × Suellio Almeida", duration: "2:04", scope: "full", start: 0, rangeLabel: "Full · 2:04" }
    ],
    summary: `
      <h3>Choosing Your Corner Shape</h3>
      <p><strong>Rotation density</strong> is how sharply you concentrate the car's direction change around the MRP:</p>
      <ul>
        <li><strong>Low Rotation Density (U-Shaped Line):</strong> Spread the turn evenly over a long, wide arc. Carries higher minimum speed. Best for <strong>low-horsepower momentum cars</strong> (MX-5, Formula Vee) and <strong>high-speed aero sweepers</strong>.</li>
        <li><strong>High Rotation Density (V-Shaped Line):</strong> Brake deeper and straighter, pivot sharply at a late MRP, and fire straight out. Lower minimum speed, much earlier full throttle. Best for <strong>high-horsepower cars</strong> (GT3, LMP, F1) and <strong>slow hairpins before long straights</strong>.</li>
      </ul>
    `,
    telemetryCue: "A V-line shows a lower minimum speed dip but an earlier throttle pickup and higher speed 100m past the exit than a U-line.",
    mistakes: [
      { bad: "Driving a U-line in a GT3 hairpin—carrying 5 km/h more mid-corner but getting on full throttle 15 meters later.", fix: "Test a sharper V-line on slow corners before long straights and compare sector split times." }
    ],
    drills: [
      { id: "3.2-d1", title: "V-Line vs. U-Line A/B Test", desc: "On a tight hairpin leading to a straight, run 3 laps with a wide U-line and 3 laps with a deep V-line. Compare your delta bar at the end of the following straight.", goal: "Pass: Know objectively which line is faster for your car/corner combo" }
    ]
  },
  {
    id: "3.3",
    level: "L3",
    title: "Compound Corners & Double Apexes",
    subtitle: "Linking S-curves, chicanes, and long double-apex sweepers as a single sequence.",
    duration: "25m watch · 25m track",
    videos: [
      { id: "vE6U2fOiQvs", title: "Sim Racing School Ep. 11 – Compound Corners", author: "Logitech G × Suellio Almeida", duration: "3:18", scope: "full", start: 0, rangeLabel: "Full · 3:18" },
      { id: "mqa_N1aCs0s", title: "Sim Racing School Ep. 12 – Double Apexes", author: "Logitech G × Suellio Almeida", duration: "2:51", scope: "full", start: 0, rangeLabel: "Full · 2:51" }
    ],
    summary: `
      <h3>Work Backwards From the Final Exit</h3>
      <p>In linked corners (chicanes, esses, hairpins into sweepers), driving Corner 1 like a standalone corner ruins Corner 2 and destroys your exit onto the straight.</p>
      <ul>
        <li><strong>Compound corners:</strong> Always prioritize the <strong>last corner</strong> before the longest straight. Deliberately compromise your exit of Corner 1 (stay tighter / sacrifice 3 km/h) so your car is positioned on the ideal outside edge for Corner 2.</li>
        <li><strong>Double-apex corners:</strong> Clip the first apex, let the car drift naturally toward mid-track (NOT all the way to the outside wall unless the corner is huge), then use a slight throttle lift or light brake brush to rotate back down to the second, late apex.</li>
      </ul>
    `,
    telemetryCue: "In a chicane, check your car's angle exiting the first kerb—if you are still turning away from Corner 2 when you need to switch direction, you entered Corner 1 too fast.",
    mistakes: [
      { bad: "Over-driving the first corner of an S-section and washing wide, missing the setup for corner 2.", fix: "Enter corner 1 5–10% slower so you can accelerate earlier through the final corner." }
    ],
    drills: [
      { id: "3.3-d1", title: "Backwards-Built Chicane Drill", desc: "Pick a linked section (e.g., Spa Bus Stop, Monza Ascari, Watkins Glen Esses). Focus 100% on hitting the exact entry line for the FINAL corner of the complex.", goal: "Pass: Consistent full-throttle exit out of the final corner 5/5 laps" }
    ]
  },
  {
    id: "3.4",
    level: "L3",
    title: "Compressions, Crests, Camber & Elevation",
    subtitle: "Read the vertical G-forces of the track—where grip magically appears and vanishes.",
    duration: "15m watch · 20m track",
    diagram: "elevation",
    videos: [
      { id: "TgwcT1aj_Ls", title: "Sim Racing School Ep. 13 – Compressions, Crests & Camber Changes", author: "Logitech G × Suellio Almeida", duration: "4:21", scope: "full", start: 0, rangeLabel: "Full · 4:21" }
    ],
    summary: `
      <h3>3D Track Reading</h3>
      <p>Tracks aren't flat 2D drawings. Elevation and road tilt (camber) dramatically change the vertical load on your tires:</p>
      <ul>
        <li><strong>Compressions (valleys / bottom of hills):</strong> Vertical load spikes—your tires are pushed harder into the road. You have <strong>bonus grip</strong> to brake harder or turn tighter (e.g., Eau Rouge compression, Bathurst Dipper).</li>
        <li><strong>Crests (hilltops):</strong> The suspension unloads and the car goes light. You have <strong>dramatically less grip</strong>. Finish your braking and rotation BEFORE the crest, and straighten the wheel as you go over it (e.g., Laguna Seca Corkscrew, Nordschleife Pflanzgarten).</li>
        <li><strong>Positive vs. Off-Camber:</strong> Banked (positive camber) corners catch the car—commit closer to the inside. Off-camber corners slope away from the turn—brake earlier, stay gentle on throttle, and hug the inside where the tilt is least severe.</li>
      </ul>
    `,
    telemetryCue: "Over a crest, even 60% brake pressure can trigger instant wheel lockup—always bleed pressure down BEFORE the crest.",
    mistakes: [
      { bad: "Trail braking or applying heavy steering right on top of a crest, causing an instant mystery spin.", fix: "Open your hands slightly and ease off brake/throttle right as the nose crests the hill." }
    ],
    drills: [
      { id: "3.4-d1", title: "Elevation Track Audit", desc: "Drive a hilly circuit (Laguna Seca, Road Atlanta, Bathurst, or Brands Hatch) and list every crest and compression, adjusting your brake release before each crest.", goal: "Pass: 5 clean laps with zero crest lockups or snap slides" }
    ]
  },

  // ================= LEVEL 4 =================
  {
    id: "4.1",
    level: "L4",
    title: "Brake Bias Tuning on the Fly",
    subtitle: "Use your in-car brake bias switch to fine-tune entry rotation corner-by-corner.",
    duration: "25m watch · 20m track",
    diagram: "brakeBias",
    videos: [
      { id: "vME8LLbXRxs", title: "How To Use Brake Bias - Sim Racing's Secret Switch", author: "Danny Lee", duration: "17:35", scope: "segment", start: 82, end: 965, rangeLabel: "1:22–16:05" },
      { id: "bSkKAtWbcLw", title: "Sim Racing Setup Guide 08 – Brake Bias [Brake Balance]", author: "Chris Haye", duration: "5:44", scope: "full", start: 0, rangeLabel: "Full · 5:44" }
    ],
    summary: `
      <h3>Your Most Powerful In-Car Balance Tool</h3>
      <p><strong>Brake bias (BB)</strong> controls what percentage of braking force goes to the front vs. rear wheels. Even in fixed-setup races, you can usually map BB+ and BB− to your wheel buttons.</p>
      <ul>
        <li><strong>Move BB Forward (+%):</strong> Front tires lock first. Safer, more stable straight-line braking, less entry rotation. Ideal for high-speed downhill braking zones, cold/worn rear tires, or wet track.</li>
        <li><strong>Move BB Rearward (−%):</strong> Rear tires help slow and rotate the car on entry. Shorter stopping distances in slow hairpins and sharper turn-in—but go 1% too far and the rear snaps around on trail braking.</li>
        <li><strong>Stint adaptation:</strong> As fuel burns off or rear tires overheat late in a race, nudge BB forward 0.5%–1.0% to restore entry stability.</li>
      </ul>
    `,
    telemetryCue: "If your fronts consistently trigger ABS/lockup while the rear feels dead and refuses to turn in, shift BB rearward in 0.5% steps until the car just begins to rotate on entry.",
    mistakes: [
      { bad: "Never touching brake bias all race, even as fuel drops and tires degrade.", fix: "Map BB+ and BB− to two thumb buttons and test ±1.5% in practice to feel the difference." }
    ],
    drills: [
      { id: "4.1-d1", title: "Extreme Bias Feel Test", desc: "In practice, run 3 laps with BB +3% forward, then 3 laps with BB −3% rearward, then find the sweet spot in between.", goal: "Pass: Clearly feel front-lock understeer vs. rear-lock entry rotation" }
    ]
  },
  {
    id: "4.2",
    level: "L4",
    title: "Downshifting, Engine Braking & Rev-Matching",
    subtitle: "Time your downshifts to stabilize the rear—or use them intentionally for extra rotation.",
    duration: "25m watch · 20m track",
    videos: [
      { id: "Ah0-y2Eykvg", title: "You've Been SHIFTING Wrong & It's Making You SLOW...", author: "That Sim Racing Bloke", duration: "4:31", scope: "full", start: 0, rangeLabel: "Full · 4:31" },
      { id: "f6yAO1ziQ8o", title: "How to Heel and Toe Like Senna: Rev-Matching Tutorial", author: "Driver61", duration: "14:26", scope: "full", start: 0, rangeLabel: "Full · 14:26" }
    ],
    summary: `
      <h3>Brakes Stop the Car; Gears Position the Engine</h3>
      <p>Engine braking acts like extra rear brake bias. How fast and how early you pull the downshift paddle directly changes rear-axle stability:</p>
      <ul>
        <li><strong>Rapid early downshifts:</strong> Spike rear engine braking → adds extra entry rotation (useful in tight hairpins, dangerous if you're already on the edge of rear lockup).</li>
        <li><strong>Delayed / spaced downshifts:</strong> Keep the rear axle calm and planted through fast, unstable braking zones.</li>
        <li><strong>Hold a higher gear:</strong> In many medium/fast corners, staying in 3rd instead of dropping to 2nd prevents wheelspin on exit and keeps the chassis settled for higher minimum speed.</li>
      </ul>
    `,
    telemetryCue: "If the rear steps out right on a downshift click (visible as a sudden yaw spike on the RPM jump), delay that final downshift by 0.2s.",
    mistakes: [
      { bad: "Machine-gunning downshifts the instant you hit the brakes, locking the rear wheels.", fix: "Match downshift rhythm to actual road speed; save the final gear drop until just before turn-in or mid-trail." }
    ],
    drills: [
      { id: "4.2-d1", title: "One-Gear-Higher Experiment", desc: "Pick two medium-speed corners and try running them one gear higher than usual for 3 laps. Compare minimum speed and exit traction.", goal: "Pass: Identify at least one corner where holding a higher gear is smoother or faster" }
    ]
  },
  {
    id: "4.3",
    level: "L4",
    title: "Non-ABS Threshold Braking & Aero Bleed",
    subtitle: "Unlock elite braking in downforce and non-ABS cars without flat-spotting tires.",
    duration: "20m watch · 25m track",
    videos: [
      { id: "hyty2fNRMXc", title: "Master Braking Without ABS (incl. 1 OVERLOOKED Setting)", author: "HDeeRacing", duration: "12:03", scope: "segment", start: 67, end: 723, rangeLabel: "1:07–12:03" }
    ],
    summary: `
      <h3>Bleed Pressure as Downforce Disappears</h3>
      <p>In prototypes, formula cars, Porsche Cup, and LMU/iRacing non-ABS cars, downforce creates massive tire grip at 250 km/h—and almost none at 80 km/h:</p>
      <ul>
        <li><strong>High-speed hit, continuous bleed:</strong> Hit high peak pressure immediately at max speed, then continuously bleed brake pressure off as speed (and aerodynamic load) drops. Holding a flat 85% plateau will inevitably lock the tires halfway through the braking zone.</li>
        <li><strong>Lockup recovery:</strong> If a tire locks, release 20–30% brake pressure for a split second so the wheel starts spinning again, then smoothly reapply. Never stay locked.</li>
      </ul>
    `,
    telemetryCue: "A pro non-ABS brake trace peaks early and slopes downward continuously—never a flat horizontal rectangle.",
    mistakes: [
      { bad: "Holding constant brake pressure from 250 km/h down to 70 km/h and locking up right before turn-in.", fix: "Start bleeding pressure off the moment speed drops below ~160 km/h." }
    ],
    drills: [
      { id: "4.3-d1", title: "Zero-Lockup 5-Lap Stint", desc: "Drive a non-ABS car (or turn ABS to 1/off in practice) for 5 consecutive laps at 95% pace without a single wheel lockup.", goal: "Pass: 5 clean laps with zero lockups and progressive aero bleed" }
    ]
  },
  {
    id: "4.4",
    level: "L4",
    title: "Self-Coaching With Free Telemetry (Garage 61)",
    subtitle: "Diagnose every lost tenth yourself by comparing your traces to alien laps for free.",
    duration: "30m watch · 20m analysis",
    videos: [
      { id: "85kAyM4vDgk", title: "You'll Never Look at Telemetry the Same Way", author: "Suellio Almeida", duration: "23:13", scope: "full", start: 0, rangeLabel: "Full · 23:13" },
      { id: "VG-k00sUCDM", title: "iRacing Garage 61 Telemetry App Integration", author: "S1 Racing", duration: "12:37", scope: "segment", start: 79, end: 361, rangeLabel: "1:19–6:01" }
    ],
    summary: `
      <h3>The 4-Trace Self-Coaching Checklist</h3>
      <p>You don't need a paid 3D telemetry subscription to improve fast. Free tools like <strong>Garage 61</strong> (iRacing), <strong>MoTeC i2</strong> (ACC/LMU/rF2), or <strong>SimHub / Track Titan free tier</strong> give you the exact same core channels. Always inspect in this order:</p>
      <ol style="padding-left:18px;margin-bottom:10px;color:#cfd8e3;font-size:14.5px;">
        <li><strong>Time Delta:</strong> Find the 2 corners where you lose the most time (ignore 0.03s losses until the 0.3s losses are fixed).</li>
        <li><strong>Speed Trace:</strong> Are you losing time on braking entry, minimum apex speed, or down the following straight (exit)?</li>
        <li><strong>Brake & Throttle Traces:</strong> Compare peak brake timing, trail-brake slope, and exact throttle pickup point.</li>
        <li><strong>Steering Angle:</strong> If you use 25° more steering than the fast lap, you're understeering—either over-slowing entry or releasing brakes too early.</li>
      </ol>
    `,
    telemetryCue: "If your speed trace stays parallel to the alien lap down the straight, you aren't losing on exit—if the gap widens all the way down the straight, your exit throttle or MRP is too late.",
    mistakes: [
      { bad: "Trying to fix all 14 corners at once after looking at telemetry.", fix: "Pick ONLY the 2 biggest time-loss corners, fix them on track, then re-check." }
    ],
    drills: [
      { id: "4.4-d1", title: "First Telemetry Overlay Audit", desc: "Install Garage 61 (or MoTeC/SimHub), overlay your best lap against a lap 1.0–1.5s faster (not a 4-second alien gap yet), and write down your top 2 time-loss corners.", goal: "Pass: Cut at least 0.4s off those 2 corners in your next session" }
    ]
  },

  // ================= LEVEL 5: RACECRAFT =================
  {
    id: "5.1",
    level: "L5",
    title: "Racecraft Foundations, Vision & Anxiety Control",
    subtitle: "Keep your heart rate down, read opponents' body language, and stop making unforced errors.",
    duration: "35m watch · 1 race",
    videos: [
      { id: "R6yb7Fm8m6o", title: "Top 5 RACECRAFT Skills in Racing!", author: "Suellio Almeida", duration: "10:11", scope: "segment", start: 26, end: 527, rangeLabel: "0:26–8:47" },
      { id: "PBIYZkAJx5Q", title: "Sim Racing School Ep. 15 – Racecraft: Vision & Anxiety", author: "Logitech G × Suellio Almeida", duration: "2:55", scope: "full", start: 0, rangeLabel: "Full · 2:55" },
      { id: "JjC1W1NNGmQ", title: "Analyzing the RACECRAFT of My Students", author: "Suellio Almeida", duration: "27:51", scope: "full", start: 0, rangeLabel: "Full · 27:51" }
    ],
    summary: `
      <h3>Race the Track First, the Opponent Second</h3>
      <p>Most sim racers lose 0.5–1.0s/lap the moment another car appears in their mirrors or bumper—because their eyes lock onto the opponent's rear bumper instead of their own braking markers.</p>
      <ul>
        <li><strong>Don't stare at the bumper ahead:</strong> Look <em>past</em> the car in front to your braking markers. When following closely in the slipstream, you're moving faster and have less aero downforce—brake <strong>5–10 meters earlier</strong> and modulate.</li>
        <li><strong>Mirror discipline:</strong> Glance at mirrors only on straights and just before braking—never mid-apex.</li>
        <li><strong>Race anxiety reset:</strong> Exhale slowly on the main straight, loosen your grip on the wheel, and focus on hitting your next 3 apexes cleanly.</li>
      </ul>
    `,
    telemetryCue: "In close traffic, lift off throttle 15–20 meters before your normal brake marker ('lift and coast') so you never rear-end a slower car under braking.",
    mistakes: [
      { bad: "Following 0.2s behind a car and braking at your normal hotlap marker—causing an avoidable rear-end collision.", fix: "Lift slightly before the braking zone when directly in a car's slipstream." }
    ],
    drills: [
      { id: "5.1-d1", title: "AI Pack-Following Drill", desc: "Start an AI race in the middle of the pack and deliberately shadow the car ahead within 0.5s for 5 full laps WITHOUT overtaking—practicing early lifts and looking past their bumper.", goal: "Pass: 5 consecutive laps within 0.5s with 0x contact" }
    ]
  },
  {
    id: "5.2",
    level: "L5",
    title: "The Vortex of Danger & Incident Avoidance",
    subtitle: "Understand blind-spot geometry so you stop getting wrecked—and stop causing divebombs.",
    duration: "30m watch · 1 race",
    diagram: "vortexOfDanger",
    videos: [
      { id: "rfiRwS8bkW8", title: "The Vortex Of Danger - How To Avoid Dive Bombs & Pass Safely", author: "Sambo iRacing", duration: "3:02", scope: "full", start: 0, rangeLabel: "Full · 3:02" },
      { id: "qwjZu-S67Os", title: "How to Stop Getting Wrecked - [VORTEX of DANGER]", author: "LastTenth", duration: "8:31", scope: "segment", start: 27, end: 465, rangeLabel: "0:27–7:45" },
      { id: "5vPfvzSrYxU", title: "These Battle Mistakes Can DESTROY Your Race", author: "Suellio Almeida", duration: "28:53", scope: "full", start: 0, rangeLabel: "Full · 28:53" }
    ],
    summary: `
      <h3>Survive First, Finish Fast</h3>
      <p>The <strong>Vortex of Danger</strong> (coined by Randy Pobst) is the triangular wedge between a lead car's turn-in point and the apex. Once the lead driver starts turning in, their eyes are locked on the apex—they literally cannot see a car lunging late into that triangle.</p>
      <ul>
        <li><strong>As the attacker:</strong> If your front axle is NOT meaningfully alongside BEFORE turn-in, back out and set up a better exit. Sticking your nose in late is a gamble with both races.</li>
        <li><strong>As the defender:</strong> Never leave a half-car-width 'inviting gap' on the inside if an aggressive driver is within 0.4s. Either commit decisively to the inside early, or stay wide and prepare to switchback if they dive deep.</li>
        <li><strong>Avoidable incidents:</strong> Even if a wreck is 'technically the other guy's fault', a DNF still ruins your race. Always ask: <em>"What cue did I miss 2 seconds earlier?"</em></li>
      </ul>
    `,
    telemetryCue: "If you have to brake 15 meters past your limit just to get your nose alongside at turn-in, you will overshoot the apex and cause contact.",
    mistakes: [
      { bad: "Leaving the inside half-open while defending, inviting a desperate late lunge.", fix: "Claim the inside cleanly before the braking zone so the attacker has zero ambiguity." }
    ],
    drills: [
      { id: "5.2-d1", title: "Replay Fault-Free Review", desc: "After your next online race, review any 2+ car incident from BOTH cockpits. Identify the exact moment the Vortex of Danger opened.", goal: "Pass: Write one concrete habit change in your lesson notes" }
    ]
  },
  {
    id: "5.3",
    level: "L5",
    title: "Setting Up & Executing Clean Overtakes",
    subtitle: "Build overtakes two corners early using exit speed, switchbacks, and positioning.",
    duration: "30m watch · 1 race",
    diagram: "switchback",
    videos: [
      { id: "4IX-93FNl_A", title: "How To Overtake - The Basics Of Taking Positions", author: "Danny Lee", duration: "13:26", scope: "full", start: 0, rangeLabel: "Full · 13:26" },
      { id: "adDKujvgVeQ", title: "How I Create Overtakes Against Tough Defensive Drivers", author: "Danny Lee", duration: "7:59", scope: "full", start: 0, rangeLabel: "Full · 7:59" },
      { id: "iZbB3UZ0fGM", title: "How To Use Mind Games To Easily Overtake in Sim Racing", author: "Danny Lee", duration: "10:53", scope: "segment", start: 74, end: 605, rangeLabel: "1:14–10:05" }
    ],
    summary: `
      <h3>Passes Are Won on the Previous Exit</h3>
      <p>Amateurs try to overtake by braking ridiculously late. Pros overtake by <strong>compromising the opponent's exit</strong> and driving past them down the straight.</p>
      <ul>
        <li><strong>The Switchback (Over-Under):</strong> Show your nose in their mirrors on the inside so they move to defend. Then move back outside, brake slightly early, rotate late, and blast past underneath them while they struggle off the tight inside line.</li>
        <li><strong>Showing your nose early:</strong> Move off-line <em>before</em> the braking zone so the defender sees you clearly in their mirrors and has to respect the space.</li>
        <li><strong>Patience pays:</strong> Follow for 1–2 laps to spot which corner your opponent consistently over-slows or exits poorly—then strike specifically at the straight after that corner.</li>
      </ul>
    `,
    telemetryCue: "A successful switchback often shows a slightly EARLIER brake point than normal, followed by a 0.3s earlier full-throttle pickup.",
    mistakes: [
      { bad: "Attacking into a tight corner with no straight after it, losing 1.5s to the pack ahead.", fix: "Pick high-percentage passing zones: heavy braking zones at the end of the longest straights." }
    ],
    drills: [
      { id: "5.3-d1", title: "Switchback Execution Drill", desc: "In an AI race, deliberately bait a defender onto the inside line before a hairpin, stay wide, and execute a clean over-under pass on exit.", goal: "Pass: Complete 3 clean switchback passes in one AI session" }
    ]
  },
  {
    id: "5.4",
    level: "L5",
    title: "Defending Legally, Pack Racing & Race Starts",
    subtitle: "Hold position without blocking, survive Lap 1 chaos, and finish where your pace belongs.",
    duration: "35m watch · 1 race",
    videos: [
      { id: "QapYvqt7uyU", title: "How To Defend - Become Harder To Pass in Sim Racing", author: "Danny Lee", duration: "11:16", scope: "full", start: 0, rangeLabel: "Full · 11:16" },
      { id: "f-dWMrSP9H4", title: "A SIMULTANEOUS Overtake And Defense", author: "Danny Lee", duration: "6:29", scope: "full", start: 0, rangeLabel: "Full · 6:29" },
      { id: "wwsgLeKsPu4", title: "From Sim to Radical Champion - Ep. 6 - Racing From Last With No Practice", author: "Suellio Almeida", duration: "27:17", scope: "segment", start: 62, end: 422, rangeLabel: "1:02–7:02" }
    ],
    summary: `
      <h3>Smart Defense Loses Minimum Time</h3>
      <p>Good defending makes the attacker's life hard <strong>without destroying your own lap time</strong>:</p>
      <ul>
        <li><strong>One proactive move:</strong> Move to the inside <em>before</em> the braking zone—never reactively swerve under braking (blocking).</li>
        <li><strong>The Mid-Track Squeeze:</strong> You don't always have to hug the inside white line. Positioning your car slightly right-of-center denies the inside dive while preserving a much wider, faster radius than hugging the wall.</li>
        <li><strong>Lap 1 Survival Rules:</strong> Tires are cold (less grip), cars are bunched (accordion effect), and everyone is full of adrenaline. Brake 15–20m early into T1, keep your eyes 3 cars ahead, and remember: you can't win the race in Turn 1, but you can easily lose it there.</li>
      </ul>
    `,
    telemetryCue: "On Lap 1 T1, prioritize leaving an escape lane (outside or inside) over gaining 1 position—finishing cleanly gains you 5+ positions from others crashing.",
    mistakes: [
      { bad: "Fighting tooth-and-nail on Lap 2 against a driver who is 1.5s/lap faster, losing time to everyone else.", fix: "Pick your battles: let much faster cars go cleanly and use their draft to pull away from cars behind." }
    ],
    drills: [
      { id: "5.4-d1", title: "Last-to-Front Pack Survival Drill", desc: "Start a 10-lap AI race from P20 (last place) with realistic aggression. Goal: reach the top 5 with ZERO contact (0x).", goal: "Pass: Gain 10+ spots cleanly with zero car-to-car contact" }
    ]
  }
];
