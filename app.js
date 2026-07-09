// ALABAMA DRIVER MANUAL STUDY SUITE LOGIC

// --- Databases ---

// 1. Practice Questions Database (36 questions)
const QUESTIONS = [
  {
    id: 1,
    category: "rules",
    text: "What is the statutory speed limit on an unpaved county road in Alabama unless otherwise posted?",
    choices: [
      "25 miles per hour",
      "30 miles per hour",
      "35 miles per hour",
      "45 miles per hour"
    ],
    correct: 2,
    explanation: "Under Alabama law, the speed limit on unpaved county roads is 35 mph unless a different limit is posted."
  },
  {
    id: 2,
    category: "rules",
    text: "What is the statutory speed limit on a rural interstate highway in Alabama?",
    choices: [
      "55 miles per hour",
      "65 miles per hour",
      "70 miles per hour",
      "75 miles per hour"
    ],
    correct: 2,
    explanation: "The maximum speed limit on rural interstates in Alabama is 70 mph unless posted otherwise."
  },
  {
    id: 3,
    category: "rules",
    text: "What is the statutory speed limit in an urban district in Alabama?",
    choices: [
      "25 miles per hour",
      "30 miles per hour",
      "35 miles per hour",
      "40 miles per hour"
    ],
    correct: 1,
    explanation: "The default speed limit in any urban district is 30 mph unless posted otherwise."
  },
  {
    id: 4,
    category: "rules",
    text: "What is the statutory speed limit on a paved county road in Alabama unincorporated areas?",
    choices: [
      "35 miles per hour",
      "45 miles per hour",
      "55 miles per hour",
      "60 miles per hour"
    ],
    correct: 1,
    explanation: "On paved county roads in unincorporated areas of Alabama, the speed limit is 45 mph unless posted otherwise."
  },
  {
    id: 5,
    category: "alcohol",
    text: "For drivers over 21 years of age, a Blood Alcohol Concentration (BAC) of ____ or higher is considered legally impaired.",
    choices: [
      "0.02%",
      "0.04%",
      "0.08%",
      "0.10%"
    ],
    correct: 2,
    explanation: "In Alabama, a person 21 years of age or older is legally under the influence of alcohol if their BAC is 0.08% or greater."
  },
  {
    id: 6,
    category: "alcohol",
    text: "What is the Blood Alcohol Concentration (BAC) limit under the zero-tolerance law for drivers under 21?",
    choices: [
      "0.00%",
      "0.02%",
      "0.05%",
      "0.08%"
    ],
    correct: 1,
    explanation: "Alabama enforces a zero-tolerance policy for underage drinking and driving, making it illegal for anyone under 21 to drive with a BAC of 0.02% or higher."
  },
  {
    id: 7,
    category: "alcohol",
    text: "What is the Blood Alcohol Concentration (BAC) limit for school bus and commercial truck drivers in Alabama?",
    choices: [
      "0.02%",
      "0.04%",
      "0.08%",
      "0.10%"
    ],
    correct: 0,
    explanation: "For school bus drivers, public transit drivers, and commercial drivers, the legal limit of BAC is 0.02% in Alabama."
  },
  {
    id: 8,
    category: "points",
    text: "How many points must a driver accumulate within a 2-year period to face a 60-day license suspension?",
    choices: [
      "6 to 8 points",
      "10 to 11 points",
      "12 to 14 points",
      "15 to 17 points"
    ],
    correct: 2,
    explanation: "Accumulating 12 to 14 points within a two-year period results in an automatic 60-day license suspension."
  },
  {
    id: 9,
    category: "points",
    text: "Which of the following violations carries a value of 6 points on an Alabama driver license record?",
    choices: [
      "Reckless Driving",
      "Passing a Stopped School Bus",
      "Speeding 26 mph over the limit",
      "Following too closely"
    ],
    correct: 0,
    explanation: "DUI (where license is not mandatorily revoked) and Reckless Driving both carry 6 points on the driver license point system."
  },
  {
    id: 10,
    category: "points",
    text: "How many points are assigned for passing a stopped school bus in Alabama?",
    choices: [
      "3 points",
      "4 points",
      "5 points",
      "6 points"
    ],
    correct: 2,
    explanation: "Passing a stopped school bus is a serious traffic violation and carries a penalty of 5 points."
  },
  {
    id: 11,
    category: "rules",
    text: "Under Alabama law, headlights must be turned on in which of the following scenarios?",
    choices: [
      "Only after midnight",
      "Only when driving on interstates",
      "Whenever windshield wipers are in use",
      "Only when driving in heavy snow"
    ],
    correct: 2,
    explanation: "Alabama law requires drivers to turn on headlights whenever windshield wipers are in continuous use due to rain, sleet, or snow, or when visibility is less than 500 feet."
  },
  {
    id: 12,
    category: "rules",
    text: "When approaching a railroad crossing, a driver must stop within how many feet of the nearest rail?",
    choices: [
      "Between 5 and 15 feet",
      "Between 15 and 50 feet",
      "Between 20 and 75 feet",
      "Between 10 and 30 feet"
    ],
    correct: 1,
    explanation: "Drivers must stop between 15 and 50 feet from the nearest rail when a signal is active or a train is approaching."
  },
  {
    id: 13,
    category: "rules",
    text: "When parallel parking, your vehicle's wheels must be within ____ inches of the curb.",
    choices: [
      "12 inches",
      "18 inches",
      "24 inches",
      "6 inches"
    ],
    correct: 1,
    explanation: "Alabama law requires that when parallel parked, the vehicle's wheels must be within 18 inches of the curb."
  },
  {
    id: 14,
    category: "rules",
    text: "You must signal your intent to turn at least ____ feet before making the turn.",
    choices: [
      "50 feet",
      "100 feet",
      "150 feet",
      "200 feet"
    ],
    correct: 1,
    explanation: "Drivers are required to activate their turn signal at least 100 feet before executing a turn or changing lanes."
  },
  {
    id: 15,
    category: "rules",
    text: "What hand signal represents a right turn?",
    choices: [
      "Left arm extended straight out the window",
      "Left arm bent upward at a 90-degree angle",
      "Left arm bent downward at a 90-degree angle",
      "Right arm extended out the passenger window"
    ],
    correct: 1,
    explanation: "A right turn is signaled by extending the left arm out the window and bending it upward at a 90-degree angle."
  },
  {
    id: 16,
    category: "rules",
    text: "What hand signal represents stopping or slowing down?",
    choices: [
      "Left arm extended straight out",
      "Left arm bent upward",
      "Left arm bent downward",
      "Waving the arm back and forth"
    ],
    correct: 2,
    explanation: "A slow down or stop is signaled by extending the left arm out the window and bending it downward at a 90-degree angle."
  },
  {
    id: 17,
    category: "rules",
    text: "Under the Alabama GDL (Graduated Driver License) program, a 15-year old with a learner license must be accompanied by a licensed driver who is at least:",
    choices: [
      "18 years old",
      "21 years old",
      "25 years old",
      "Any age, as long as they have a license"
    ],
    correct: 1,
    explanation: "A learner license holder must have a licensed driver who is 21 years of age or older occupying the front passenger seat."
  },
  {
    id: 18,
    category: "rules",
    text: "What rule should you use to maintain a safe following distance behind the vehicle in front of you?",
    choices: [
      "The One-Second Rule",
      "The Two-Second Rule",
      "The Three-Second Rule",
      "The Four-Second Rule"
    ],
    correct: 1,
    explanation: "The official Alabama handbook recommends using the 'Two-Second Rule' to measure a safe following distance under normal driving conditions."
  },
  {
    id: 19,
    category: "rules",
    text: "When parking uphill alongside a road that has a curb, you should turn your front wheels:",
    choices: [
      "Away from the curb (left)",
      "Toward the curb (right)",
      "Straight ahead",
      "It does not matter"
    ],
    correct: 0,
    explanation: "When parking uphill with a curb, turn the wheels away from the curb (left) so that if the car rolls, the back of the tire will catch on the curb."
  },
  {
    id: 20,
    category: "rules",
    text: "When parking downhill alongside a road with a curb, you should turn your front wheels:",
    choices: [
      "Away from the curb",
      "Toward the curb (right)",
      "Straight ahead",
      "To the left"
    ],
    correct: 1,
    explanation: "When parking downhill, turn your front wheels toward the curb (right) so the vehicle rolls into the curb instead of traffic."
  },
  {
    id: 21,
    category: "rules",
    text: "When parking uphill alongside a road that has NO curb, you should turn your front wheels:",
    choices: [
      "To the left (away from road edge)",
      "To the right (toward road edge)",
      "Straight ahead",
      "To the center of the road"
    ],
    correct: 1,
    explanation: "When parking uphill without a curb, turn the wheels to the right. If the vehicle rolls, it will roll off the road instead of into traffic."
  },
  {
    id: 22,
    category: "rules",
    text: "What must you do when an emergency vehicle approaches you from behind with flashing lights and sirens?",
    choices: [
      "Speed up to stay ahead of it",
      "Stop immediately in your lane",
      "Pull over to the right edge of the road and stop",
      "Pull over to the left edge of the road and stop"
    ],
    correct: 2,
    explanation: "Alabama law requires drivers to yield the right of way to emergency vehicles by pulling to the right edge of the road and stopping."
  },
  {
    id: 23,
    category: "rules",
    text: "At what speed can tires lose contact with the road (hydroplane) during a heavy rainstorm?",
    choices: [
      "As low as 35 miles per hour",
      "Starting at 55 miles per hour",
      "Only over 70 miles per hour",
      "Hydroplaning only occurs on ice"
    ],
    correct: 0,
    explanation: "Hydroplaning can begin at speeds as low as 35 mph in heavy rain when tires lose contact with the road surface and ride on a thin film of water."
  },
  {
    id: 24,
    category: "rules",
    text: "When two vehicles enter an uncontrolled intersection at the same time, which driver must yield?",
    choices: [
      "The driver on the right must yield to the driver on the left",
      "The driver on the left must yield to the driver on the right",
      "The larger vehicle has the right of way",
      "Whoever blows their horn first"
    ],
    correct: 1,
    explanation: "When two vehicles arrive at an uncontrolled intersection at the same time, the driver on the left must yield the right of way to the driver on the right."
  },
  {
    id: 25,
    category: "signs",
    text: "A solid double yellow line down the center of a two-lane highway means:",
    choices: [
      "Passing is permitted in both directions when safe",
      "Passing is permitted only on your side of the road",
      "Passing is prohibited in both directions",
      "The lane is reserved for turning vehicles only"
    ],
    correct: 2,
    explanation: "A solid double yellow line indicates that passing is prohibited in both directions."
  },
  {
    id: 26,
    category: "rules",
    text: "It is illegal to park within ____ feet of a fire hydrant.",
    choices: [
      "10 feet",
      "15 feet",
      "20 feet",
      "25 feet"
    ],
    correct: 1,
    explanation: "Alabama law prohibits parking within 15 feet of a fire hydrant."
  },
  {
    id: 27,
    category: "rules",
    text: "It is illegal to park within ____ feet of a crosswalk at an intersection.",
    choices: [
      "15 feet",
      "20 feet",
      "30 feet",
      "50 feet"
    ],
    correct: 1,
    explanation: "You are not permitted to park within 20 feet of a crosswalk at an intersection."
  },
  {
    id: 28,
    category: "rules",
    text: "Alabama's 'Move Over Law' requires drivers to do what when approaching emergency vehicles parked on the roadside with active lights?",
    choices: [
      "Maintain speed and honk the horn",
      "Move over to an adjacent lane if safe, or slow down significantly if lane changes are not possible",
      "Bring the vehicle to a complete stop on the road",
      "Speed up to pass the scene quickly"
    ],
    correct: 1,
    explanation: "The Move Over Law requires drivers to change lanes away from the emergency vehicle if possible, or reduce speed to at least 15 mph below the speed limit if changing lanes is unsafe or impossible."
  },
  {
    id: 29,
    category: "rules",
    text: "According to statistics in the Alabama Driver Manual, over ____ percent of all traffic crashes are caused by driver error.",
    choices: [
      "50 percent",
      "75 percent",
      "90 percent",
      "99 percent"
    ],
    correct: 2,
    explanation: "Statistical records indicate that more than 90% of traffic collisions are the direct result of human/driver error."
  },
  {
    id: 30,
    category: "alcohol",
    text: "If you are convicted of a first DUI offense in Alabama, your driver license will be suspended for:",
    choices: [
      "30 days",
      "90 days",
      "6 months",
      "1 year"
    ],
    correct: 1,
    explanation: "A first conviction for driving under the influence (DUI) carries a mandatory driver license suspension of 90 days."
  },
  {
    id: 31,
    category: "rules",
    text: "In Alabama, you must file a crash report if a collision results in injury, death, or property damage of at least:",
    choices: [
      "$100",
      "$250",
      "$500",
      "$1,000"
    ],
    correct: 1,
    explanation: "If you are involved in a traffic crash resulting in injury, death, or property damage of $250 or more, you must report it within 30 days."
  },
  {
    id: 32,
    category: "rules",
    text: "When driving in fog, heavy rain, or snow, a driver should use:",
    choices: [
      "High-beam headlights for maximum vision",
      "Low-beam headlights to reduce glare",
      "Parking lights only",
      "Hazard warning lights only"
    ],
    correct: 1,
    explanation: "Low-beams should be used in fog, rain, or snow because high-beams reflect light back off the precipitation, creating a blinding glare."
  },
  {
    id: 33,
    category: "signs",
    text: "What shape is a standard School Zone warning sign?",
    choices: [
      "Octagonal (8-sided)",
      "Diamond (4-sided)",
      "Pentagonal (5-sided)",
      "Triangular (3-sided)"
    ],
    correct: 2,
    explanation: "School crossing and school zone signs are five-sided pentagonal signs, colored yellow or fluorescent yellow-green."
  },
  {
    id: 34,
    category: "signs",
    text: "What shape is a Railroad Crossing advance warning sign?",
    choices: [
      "Square",
      "Diamond",
      "Circle",
      "Crossbuck (X-shape)"
    ],
    correct: 2,
    explanation: "A circular yellow sign with a black 'X' and 'RR' letters is used as an advance warning sign for railroad crossings."
  },
  {
    id: 35,
    category: "signs",
    text: "A flashing circular red traffic signal light means:",
    choices: [
      "Stop, and do not proceed until the light turns green",
      "Stop completely, and proceed only when it is safe to do so (treat like a stop sign)",
      "Slow down and yield right of way",
      "The signal is broken, proceed immediately"
    ],
    correct: 1,
    explanation: "A flashing red light has the exact same meaning as a stop sign: you must come to a complete stop, yield to cross traffic, and go when safe."
  },
  {
    id: 36,
    category: "signs",
    text: "A flashing circular yellow traffic signal light means:",
    choices: [
      "Stop completely",
      "Proceed with caution, slowing down if necessary",
      "The lane is closing",
      "Accelerate to clear the intersection quickly"
    ],
    correct: 1,
    explanation: "A flashing yellow light warns drivers to proceed through the intersection with caution, scanning for cross traffic and hazards."
  }
];

// 2. Road Signs Database
const ROAD_SIGNS = [
  {
    id: "stop",
    name: "Stop Sign",
    category: "regulatory",
    desc: "An octagonal (8-sided) red sign with white lettering. Requires drivers to bring their vehicle to a complete stop before the stop line, crosswalk, or intersection, and yield to pedestrians and cross traffic.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#ef4444" stroke="#ffffff" stroke-width="2" />
            <text x="50" y="58" font-family="'Outfit', sans-serif" font-weight="800" font-size="20" fill="#ffffff" text-anchor="middle">STOP</text>
          </svg>`
  },
  {
    id: "yield",
    name: "Yield Sign",
    category: "regulatory",
    desc: "An inverted triangle sign (pointing down), colored red and white. Tells drivers to slow down and prepare to stop if necessary to yield the right of way to vehicles and pedestrians already in the intersection.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <polygon points="5,15 95,15 50,90" fill="#ffffff" stroke="#ef4444" stroke-width="8" />
            <polygon points="20,22 80,22 50,72" fill="none" stroke="#ef4444" stroke-width="3" />
            <text x="50" y="38" font-family="'Outfit', sans-serif" font-weight="800" font-size="11" fill="#ef4444" text-anchor="middle">YIELD</text>
          </svg>`
  },
  {
    id: "speed55",
    name: "Speed Limit 55",
    category: "regulatory",
    desc: "A rectangular vertical white sign with black border and numbers. Sets the maximum legal speed limit under ideal road and weather conditions.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <rect x="20" y="5" width="60" height="90" rx="3" fill="#ffffff" stroke="#000000" stroke-width="3" />
            <text x="50" y="25" font-family="'Outfit', sans-serif" font-weight="700" font-size="8" fill="#000000" text-anchor="middle">SPEED</text>
            <text x="50" y="36" font-family="'Outfit', sans-serif" font-weight="700" font-size="8" fill="#000000" text-anchor="middle">LIMIT</text>
            <text x="50" y="78" font-family="'Outfit', sans-serif" font-weight="800" font-size="34" fill="#000000" text-anchor="middle">55</text>
          </svg>`
  },
  {
    id: "school",
    name: "School Zone Crossing",
    category: "warning",
    desc: "A five-sided pentagonal sign pointing upward, colored fluorescent yellow-green or yellow. Warns of a school zone or school crossing ahead. Slow down and watch for children.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <polygon points="50,5 95,38 95,95 5,95 5,38" fill="#eab308" stroke="#000000" stroke-width="3" />
            <!-- Silhouettes of kids walking -->
            <circle cx="40" cy="50" r="5" fill="#000000" />
            <path d="M40,55 L40,75 M40,60 L33,70 M40,60 L47,70" stroke="#000000" stroke-width="4" stroke-linecap="round" />
            <circle cx="60" cy="55" r="4.5" fill="#000000" />
            <path d="M60,60 L60,75 M60,63 L55,72 M60,63 L65,72" stroke="#000000" stroke-width="3.5" stroke-linecap="round" />
            <!-- Ground Line -->
            <line x1="20" y1="78" x2="80" y2="78" stroke="#000000" stroke-width="3" />
          </svg>`
  },
  {
    id: "railroad",
    name: "Railroad Crossing Warning",
    category: "warning",
    desc: "A round yellow sign with a black border, a black cross (X), and the letters 'RR'. Warns of a railroad crossing ahead. Slow down, listen, and look for trains.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="#eab308" stroke="#000000" stroke-width="3" />
            <line x1="18" y1="18" x2="82" y2="82" stroke="#000000" stroke-width="4" />
            <line x1="82" y1="18" x2="18" y2="82" stroke="#000000" stroke-width="4" />
            <text x="28" y="55" font-family="'Outfit', sans-serif" font-weight="800" font-size="18" fill="#000000" text-anchor="middle">R</text>
            <text x="72" y="55" font-family="'Outfit', sans-serif" font-weight="800" font-size="18" fill="#000000" text-anchor="middle">R</text>
          </svg>`
  },
  {
    id: "nopass",
    name: "No Passing Zone",
    category: "warning",
    desc: "A pennant-shaped (triangular) yellow sign pointing horizontally to the right. Placed on the left side of the road at the beginning of a zone where passing is prohibited.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <polygon points="5,15 95,50 5,85" fill="#eab308" stroke="#000000" stroke-width="3" />
            <text x="35" y="44" font-family="'Outfit', sans-serif" font-weight="700" font-size="8" fill="#000000" text-anchor="middle">NO</text>
            <text x="35" y="54" font-family="'Outfit', sans-serif" font-weight="700" font-size="8" fill="#000000" text-anchor="middle">PASSING</text>
            <text x="35" y="64" font-family="'Outfit', sans-serif" font-weight="700" font-size="8" fill="#000000" text-anchor="middle">ZONE</text>
          </svg>`
  },
  {
    id: "pedestrian",
    name: "Pedestrian Crossing",
    category: "warning",
    desc: "A diamond-shaped yellow warning sign showing a pedestrian walking. Warns that pedestrians may be crossing the road ahead. Be prepared to yield.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <polygon points="50,5 95,50 50,95 5,50" fill="#eab308" stroke="#000000" stroke-width="3" />
            <circle cx="50" cy="35" r="6" fill="#000000" />
            <path d="M50,41 L50,65 M50,45 L40,55 M50,45 L60,55 M50,65 L43,80 M50,65 L57,80" stroke="#000000" stroke-width="4.5" stroke-linecap="round" />
          </svg>`
  },
  {
    id: "slippery",
    name: "Slippery When Wet",
    category: "warning",
    desc: "A diamond-shaped yellow sign showing a car skidding with curved tread lines. Warns that the roadway can become extremely slippery when wet. Slow down in wet weather.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <polygon points="50,5 95,50 50,95 5,50" fill="#eab308" stroke="#000000" stroke-width="3" />
            <!-- Car and Skids -->
            <rect x="42" y="32" width="16" height="12" rx="2" fill="#000000" />
            <path d="M38,44 L62,44 M35,48 L65,48" stroke="#000000" stroke-width="2.5" />
            <path d="M30,60 Q40,50 45,65 T60,55 T70,60" fill="none" stroke="#000000" stroke-width="3" stroke-linecap="round" />
          </svg>`
  },
  {
    id: "interstate",
    name: "Interstate Highway Marker",
    category: "guide",
    desc: "A shield-shaped sign colored red, white, and blue. Shows the route number for interstates.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <path d="M10,20 Q50,15 90,20 L90,50 Q90,80 50,95 Q10,80 10,50 Z" fill="#1e3a8a" stroke="#ffffff" stroke-width="2" />
            <path d="M10,20 Q50,15 90,20 L90,35 H10 Z" fill="#ef4444" />
            <text x="50" y="75" font-family="'Outfit', sans-serif" font-weight="800" font-size="34" fill="#ffffff" text-anchor="middle">65</text>
          </svg>`
  },
  {
    id: "hospital",
    name: "Hospital Service Sign",
    category: "guide",
    desc: "A square blue sign with a large white letter 'H'. Directs drivers to a nearby hospital or emergency medical services facility.",
    svg: `<svg class="sign-svg" viewBox="0 0 100 100">
            <rect x="10" y="10" width="80" height="80" rx="10" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
            <path d="M28,25 V75 M72,25 V75 M28,50 H72" stroke="#ffffff" stroke-width="14" stroke-linecap="square" />
          </svg>`
  }
];

// 3. Study Guide Content Database
const STUDY_GUIDE = [
  {
    chapter: 1,
    badge: "Chapter 1",
    title: "Your Alabama Driver License",
    content: `
      <p>Driving on public highways is a privilege, not a right. The Alabama Law Enforcement Agency (ALEA) issues driver licenses to qualified individuals to operate motor vehicles safely.</p>
      
      <h3>License Classes</h3>
      <p>Most regular passenger vehicle operators will require a <strong>Class D</strong> driver license. For larger vehicles, motorcycles, or commercial operations, different classes apply:</p>
      <ul>
        <li><strong>Class D:</strong> Regular passenger vehicles, pickup trucks, and SUVs under 26,001 lbs.</li>
        <li><strong>Motorcycle License:</strong> Class M endorsement or standalone license.</li>
        <li><strong>Commercial Driver License (CDL):</strong> Classes A, B, and C for operating heavy commercial vehicles or school buses.</li>
      </ul>

      <div class="study-highlight-box">
        <p>IMPORTANT GDL RESTRICTIONS (Ages 15-17):</p>
        <p>• 15-Year-Old (Learner License): Must be accompanied by a parent, guardian, or licensed driver 21+ occupying the front seat.</p>
        <p>• 16-Year-Old (Restricted License): May drive unsupervised, but cannot drive between midnight and 6:00 AM unless traveling for work/school, and cannot carry more than 1 non-family passenger.</p>
      </div>

      <h3>Identification Requirements</h3>
      <p>When applying for a permit or license, you must establish identity and residence. Bring your social security card, birth certificate, proof of school enrollment (if under 19), and two documents verifying physical address.</p>
    `
  },
  {
    chapter: 2,
    badge: "Chapter 2",
    title: "Rules of the Road & Traffic Control",
    content: `
      <p>Traffic laws prevent collisions and keep traffic moving orderly. Understanding speed regulations, right-of-way rules, and intersections is vital to safe operation.</p>
      
      <h3>Statutory speed limits in Alabama:</h3>
      <ul>
        <li><strong>Urban Districts:</strong> 30 mph</li>
        <li><strong>Unpaved County Roads:</strong> 35 mph</li>
        <li><strong>Paved County Roads:</strong> 45 mph</li>
        <li><strong>State Highways (Regular):</strong> 55 mph</li>
        <li><strong>4-Lane Highways:</strong> 65 mph</li>
        <li><strong>Rural Interstates:</strong> 70 mph</li>
      </ul>

      <div class="study-highlight-box">
        <p>THE BASIC SPEED LAW:</p>
        <p>You may never drive faster than is safe for the current road conditions (rain, fog, traffic, night). If conditions demand a lower speed, a posted speed limit sign does not authorize driving at that speed.</p>
      </div>

      <h3>Intersections & Right-of-Way</h3>
      <p>When entering intersections, yield to vehicles already in the intersection. At 4-way stops, vehicles yield to those arriving first. If arriving at the same time, the vehicle on the left yields to the vehicle on the right.</p>
      
      <h3>Signaling Turns</h3>
      <p>Continuous signals are required at least <strong>100 feet</strong> before a turn or lane change. Hand signals must be used if vehicle tail lights are broken or obscured:</p>
      <ul>
        <li><strong>Left Turn:</strong> Hand and arm extended straight out.</li>
        <li><strong>Right Turn:</strong> Hand and arm extended upward (90 degrees).</li>
        <li><strong>Stop / Slow down:</strong> Hand and arm extended downward (90 degrees).</li>
      </ul>
    `
  },
  {
    chapter: 3,
    badge: "Chapter 3",
    title: "Traffic Signs, Signals, and Markings",
    content: `
      <p>Signs, signals, and markings are standard visual cues that govern driving behavior. They are categorized by color and shape to facilitate immediate recognition.</p>
      
      <h3>Sign Shapes and Meanings</h3>
      <ul>
        <li><strong>Octagon (8-sided):</strong> Exclusively used for Stop signs.</li>
        <li><strong>Inverted Triangle (pointing down):</strong> Exclusively used for Yield signs.</li>
        <li><strong>Pennant (pointing right):</strong> Placed on the left side of the road to mark a No Passing Zone.</li>
        <li><strong>Pentagon (5-sided, pointing up):</strong> Marks School Zones or school crosswalks.</li>
        <li><strong>Circle:</strong> Advance warning for Railroad Crossings.</li>
        <li><strong>Diamond:</strong> Warning signs indicating road hazards, curves, or merges.</li>
        <li><strong>Vertical Rectangle:</strong> Regulatory signs, such as Speed Limits and Lane Uses.</li>
      </ul>

      <div class="study-highlight-box">
        <p>PAVEMENT ROAD LINES:</p>
        <p>• Solid Yellow Line: Marks the left edge of a divided lane or a dividing line where passing is prohibited.</p>
        <p>• Double Solid Yellow Line: Absolutely no passing is allowed in either direction.</p>
        <p>• Broken Yellow Line: Passing is permitted when safe to do so.</p>
        <p>• Solid White Line: Marks lane divisions; changing lanes is discouraged or illegal in high-risk areas.</p>
      </div>

      <h3>Traffic Signal Lights</h3>
      <p><strong>Flashing Red:</strong> Stop completely, yield, and go when safe (acts as a Stop sign).</p>
      <p><strong>Flashing Yellow:</strong> Proceed through the intersection with caution.</p>
    `
  },
  {
    chapter: 4,
    badge: "Chapter 4",
    title: "Safe Driving Practices & Emergency Situations",
    content: `
      <p>Safe driving requires constant scanning, keeping a safe following distance, adjusting speed for bad weather, and responding appropriately in emergencies.</p>
      
      <h3>Following Distance</h3>
      <p>Use the <strong>Two-Second Rule</strong> to maintain a safe distance. Choose a stationary object (like a sign or tree) beside the road. As the vehicle ahead passes it, count 'one-thousand-one, one-thousand-two'. If your vehicle passes the object before you finish counting, you are following too closely.</p>
      
      <h3>Driving in Hazardous Conditions</h3>
      <ul>
        <li><strong>Fog:</strong> Turn on your <strong>low-beam</strong> headlights. High-beams reflect off fog particles, creating blinding glare.</li>
        <li><strong>Rain:</strong> Roads are most slippery during the first few minutes of a rainstorm as oil mixes with water. Hydroplaning can start at speeds as low as <strong>35 mph</strong>.</li>
        <li><strong>Windshield Wipers:</strong> Alabama law states headlights must be turned on whenever windshield wipers are in continuous use.</li>
      </ul>

      <div class="study-highlight-box">
        <p>PARKING ON A HILL:</p>
        <p>• Uphill WITH a curb: Turn wheels away from the curb (left).</p>
        <p>• Uphill WITHOUT a curb: Turn wheels to the right (toward road edge).</p>
        <p>• Downhill with or without a curb: Turn wheels to the right (toward road edge/curb).</p>
      </div>

      <h3>Emergency Responses</h3>
      <p>If an emergency vehicle (police, fire, ambulance) approaches with sirens/lights, safely pull to the <strong>right edge</strong> of the road and stop. Under the <strong>Move Over Law</strong>, when passing emergency vehicles stopped on the roadside, you must shift lanes or slow down to 15 mph below the speed limit.</p>
    `
  },
  {
    chapter: 5,
    badge: "Chapter 5",
    title: "Alcohol, Drugs, and Driving Laws",
    content: `
      <p>Driving under the influence of alcohol or drugs is one of the leading causes of fatal traffic crashes. Alabama strictly enforces chemical impairment laws.</p>
      
      <h3>Legal Limits (BAC)</h3>
      <p>Blood Alcohol Concentration (BAC) measures the level of alcohol in your bloodstream:</p>
      <ul>
        <li><strong>Adults (21+):</strong> Legally intoxicated at <strong>0.08%</strong> or higher.</li>
        <li><strong>Underage Drivers (under 21):</strong> Alabama zero-tolerance limit is <strong>0.02%</strong>.</li>
        <li><strong>Commercial Drivers:</strong> Limit is <strong>0.02%</strong>.</li>
      </ul>

      <div class="study-highlight-box">
        <p>IMPLIED CONSENT LAW:</p>
        <p>By operating a motor vehicle on Alabama public roadways, you automatically consent to take a chemical test (breath, blood, or urine) to determine impairment. Refusing this test results in an automatic 90-day license suspension, regardless of whether you are convicted of DUI.</p>
      </div>

      <h3>First Offense DUI Penalties</h3>
      <ul>
        <li>Mandatory driver license suspension of <strong>90 days</strong>.</li>
        <li>Fines ranging from $600 to $2,100.</li>
        <li>Up to 1 year in jail.</li>
        <li>Required completion of a DUI school program.</li>
        <li>Possible Ignition Interlock Device installation.</li>
      </ul>
    `
  },
  {
    chapter: 6,
    badge: "Chapter 6",
    title: "Administrative Rules & Point System",
    content: `
      <p>ALEA monitors your driving record using a points system. Accumulating too many points within a 2-year period indicates high risk and leads to administrative suspensions.</p>
      
      <h3>The Point System (Violations)</h3>
      <p>Different infractions assign points. Points remain active on your record for suspension calculation for 2 years:</p>
      <ul>
        <li><strong>6 Points:</strong> DUI (non-revocation), Reckless Driving.</li>
        <li><strong>5 Points:</strong> Passing a stopped school bus, Speeding 26 mph or more over the limit.</li>
        <li><strong>4 Points:</strong> Driving on the wrong side of the road, Illegal passing.</li>
        <li><strong>3 Points:</strong> Following too closely, Disregarding traffic control devices.</li>
        <li><strong>2 Points:</strong> Speeding 1 to 25 mph over the limit, Failure to signal, Drinking while driving.</li>
      </ul>

      <h3>Suspension Schedule</h3>
      <table>
        <thead>
          <tr>
            <th>Points in 2 Years</th>
            <th>Suspension Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>12 to 14 points</td>
            <td>60 days</td>
          </tr>
          <tr>
            <td>15 to 17 points</td>
            <td>90 days</td>
          </tr>
          <tr>
            <td>18 to 20 points</td>
            <td>120 days</td>
          </tr>
          <tr>
            <td>21 to 23 points</td>
            <td>188 days</td>
          </tr>
          <tr>
            <td>24 points and above</td>
            <td>365 days</td>
          </tr>
        </tbody>
      </table>

      <div class="study-highlight-box">
        <p>ACCIDENT REPORTING REQUIREMENTS:</p>
        <p>You must file an accident report (SR-13 form) within 30 days of a crash if there is an injury, a fatality, or if total property damage to any one person exceeds $250, unless investigated by law enforcement.</p>
      </div>
    `
  }
];

// --- App State variables ---
let currentTab = "exam";
let activeExam = {
  questionsList: [],
  currentIndex: 0,
  score: 0,
  selectedAnswer: null,
  incorrectQuestions: [],
  mode: 15,
  startTime: null,
  answersLog: [] // tracks selected, correct, and index
};
let activeChapterIndex = 0;
let selectedSignsCategory = "all";

// --- Initialization and Event Handling ---
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Restore theme
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  
  // Set tab active state on page load
  switchTab("exam");
  
  // Populate Lobby Stats
  updateLobbyStats();
  
  // Render Study Guide Sidebar Chapters
  renderGuideSidebar();
  
  // Load first Chapter
  loadChapter(0);
  
  // Render Signs
  renderSigns();

  // Update overall progress dashboard
  updateProgressDashboard();
}

// --- Tab Navigation ---
function switchTab(tabId) {
  currentTab = tabId;
  
  // Hide all panels
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  
  // Show target panel
  const targetPanel = document.getElementById(`panel-${tabId}`);
  const targetBtn = document.getElementById(`tab-${tabId}`);
  if (targetPanel) {
    targetPanel.classList.remove("hidden");
  }
  if (targetBtn) {
    targetBtn.classList.add("active");
    targetBtn.setAttribute("aria-selected", "true");
  }
  
  // Update dashboard if navigating to stats
  if (tabId === "stats") {
    updateProgressDashboard();
  }
}

// --- Theme Switching ---
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

// --- Practice Exam Logic ---
function startExam(numQs) {
  // Shuffle questions and select the slice
  const shuffled = [...QUESTIONS].sort(() => 0.5 - Math.random());
  activeExam.questionsList = shuffled.slice(0, numQs);
  activeExam.currentIndex = 0;
  activeExam.score = 0;
  activeExam.selectedAnswer = null;
  activeExam.incorrectQuestions = [];
  activeExam.mode = numQs;
  activeExam.startTime = new Date();
  activeExam.answersLog = [];
  
  document.getElementById("quiz-mode-text").innerText = numQs === 15 ? "Quick Quiz" : "Mock Exam";
  
  // UI Switch
  document.getElementById("exam-lobby").classList.add("hidden");
  document.getElementById("exam-results").classList.add("hidden");
  document.getElementById("exam-active").classList.remove("hidden");
  
  renderQuestion();
}

function renderQuestion() {
  const q = activeExam.questionsList[activeExam.currentIndex];
  activeExam.selectedAnswer = null;
  
  // Progress tracking
  document.getElementById("quiz-progress-text").innerText = `Question ${activeExam.currentIndex + 1} of ${activeExam.mode}`;
  const progressPct = (activeExam.currentIndex / activeExam.mode) * 100;
  document.getElementById("quiz-progress-bar").style.width = `${progressPct}%`;
  
  // Question text
  document.getElementById("question-text").innerText = q.text;
  
  // Sign graphic if it's a sign-related question and matches a road sign
  const signPreview = document.getElementById("question-sign-preview");
  if (q.category === "signs") {
    // See if we have an SVG for this sign in our sign list
    let signObj = null;
    if (q.text.toLowerCase().includes("stop")) {
      signObj = ROAD_SIGNS.find(s => s.id === "stop");
    } else if (q.text.toLowerCase().includes("yield")) {
      signObj = ROAD_SIGNS.find(s => s.id === "yield");
    } else if (q.text.toLowerCase().includes("school")) {
      signObj = ROAD_SIGNS.find(s => s.id === "school");
    } else if (q.text.toLowerCase().includes("railroad")) {
      signObj = ROAD_SIGNS.find(s => s.id === "railroad");
    } else if (q.text.toLowerCase().includes("passing")) {
      signObj = ROAD_SIGNS.find(s => s.id === "nopass");
    }
    
    if (signObj) {
      signPreview.innerHTML = signObj.svg;
      signPreview.classList.remove("hidden");
    } else {
      signPreview.classList.add("hidden");
      signPreview.innerHTML = "";
    }
  } else {
    signPreview.classList.add("hidden");
    signPreview.innerHTML = "";
  }
  
  // Choices rendering
  const optionsList = document.getElementById("options-list");
  optionsList.innerHTML = "";
  
  q.choices.forEach((choice, index) => {
    const letter = String.fromCharCode(65 + index);
    const card = document.createElement("button");
    card.className = "choice-card";
    card.id = `choice-${index}`;
    card.onclick = () => selectChoice(index);
    card.innerHTML = `
      <span class="choice-index">${letter}</span>
      <span class="choice-text">${choice}</span>
    `;
    optionsList.appendChild(card);
  });
  
  // Hide feedback panel
  document.getElementById("quiz-feedback").classList.add("hidden");
  
  // Reset Action Button
  const btnNext = document.getElementById("btn-next");
  btnNext.innerText = "Check Answer";
  btnNext.disabled = true;
  btnNext.onclick = checkAnswer;
}

function selectChoice(index) {
  // If feedback is already showing, ignore clicks
  if (!document.getElementById("quiz-feedback").classList.contains("hidden")) return;
  
  activeExam.selectedAnswer = index;
  
  // Clear other selections
  document.querySelectorAll(".choice-card").forEach(card => card.classList.remove("selected"));
  
  // Mark active selection
  const selectedCard = document.getElementById(`choice-${index}`);
  if (selectedCard) {
    selectedCard.classList.add("selected");
  }
  
  // Enable submit button
  document.getElementById("btn-next").disabled = false;
}

function checkAnswer() {
  const q = activeExam.questionsList[activeExam.currentIndex];
  const selected = activeExam.selectedAnswer;
  const correct = q.correct;
  
  // Highlight selections
  document.querySelectorAll(".choice-card").forEach(card => {
    card.classList.remove("selected");
  });
  
  const correctCard = document.getElementById(`choice-${correct}`);
  const wrongCard = document.getElementById(`choice-${selected}`);
  
  if (correctCard) {
    correctCard.classList.add("correct");
  }
  
  const isCorrect = selected === correct;
  if (isCorrect) {
    activeExam.score++;
  } else {
    if (wrongCard) {
      wrongCard.classList.add("wrong");
    }
    // Record incorrect question details
    activeExam.incorrectQuestions.push({
      question: q,
      selectedAnswer: selected,
      correctAnswer: correct
    });
  }
  
  // Display feedback panel
  const feedbackPanel = document.getElementById("quiz-feedback");
  const feedbackBadge = document.getElementById("feedback-badge");
  const feedbackExpl = document.getElementById("feedback-explanation");
  
  feedbackPanel.className = isCorrect ? "feedback-panel correct-feedback" : "feedback-panel wrong-feedback";
  feedbackBadge.innerText = isCorrect ? "Correct!" : "Incorrect";
  feedbackExpl.innerText = q.explanation;
  feedbackPanel.classList.remove("hidden");
  
  // Set next button state
  const btnNext = document.getElementById("btn-next");
  const isLast = activeExam.currentIndex === activeExam.mode - 1;
  btnNext.innerText = isLast ? "View Results" : "Next Question";
  btnNext.onclick = nextQuestion;
}

function nextQuestion() {
  activeExam.currentIndex++;
  
  if (activeExam.currentIndex < activeExam.mode) {
    renderQuestion();
  } else {
    finishExam();
  }
}

function finishExam() {
  const endTime = new Date();
  const timeDiffSec = Math.round((endTime - activeExam.startTime) / 1000);
  const minutes = Math.floor(timeDiffSec / 60);
  const seconds = timeDiffSec % 60;
  const timeStr = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  
  const percentage = Math.round((activeExam.score / activeExam.mode) * 100);
  const passed = percentage >= 80;
  
  // Update Results UI banner
  const resultsBanner = document.getElementById("results-header-banner");
  const resultsBadgeIcon = document.getElementById("result-badge-icon");
  const resultsHeadline = document.getElementById("result-headline");
  const resultsSubline = document.getElementById("result-subline");
  
  if (passed) {
    resultsBadgeIcon.className = "result-icon-wrapper pass";
    resultsBadgeIcon.innerHTML = `<svg viewBox="0 0 24 24" width="36" height="36" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    resultsHeadline.innerText = "Congratulations! You Passed";
    resultsSubline.innerText = `You are ready for the official test! You scored ${percentage}% on this exam.`;
  } else {
    resultsBadgeIcon.className = "result-icon-wrapper fail";
    resultsBadgeIcon.innerHTML = `<svg viewBox="0 0 24 24" width="36" height="36" stroke="currentColor" stroke-width="2.5" fill="none"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    resultsHeadline.innerText = "Keep Studying!";
    resultsSubline.innerText = `You need 80% or higher to pass. You scored ${percentage}% on this attempt.`;
  }
  
  // Populate result details
  document.getElementById("results-score").innerText = `${percentage}%`;
  document.getElementById("results-fraction").innerText = `${activeExam.score} / ${activeExam.mode} correct`;
  document.getElementById("results-time").innerText = timeStr;
  document.getElementById("results-type").innerText = activeExam.mode === 15 ? "Quick Quiz" : "Mock Exam";
  
  const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
  document.getElementById("results-date").innerText = new Date().toLocaleDateString("en-US", dateOptions);
  
  // Enable review button only if there are incorrect answers
  const btnReview = document.getElementById("btn-review-failed");
  if (activeExam.incorrectQuestions.length > 0) {
    btnReview.style.display = "inline-flex";
  } else {
    btnReview.style.display = "none";
  }
  
  // Save log item to local storage history
  saveExamResult({
    date: new Date().toISOString(),
    mode: activeExam.mode === 15 ? "Quick Quiz" : "Mock Exam",
    score: percentage,
    fraction: `${activeExam.score}/${activeExam.mode}`,
    passed: passed
  });
  
  // Toggle screens
  document.getElementById("exam-active").classList.add("hidden");
  document.getElementById("exam-results").classList.remove("hidden");
  
  // Update dashboards
  updateLobbyStats();
  updateProgressDashboard();
}

function quitExam() {
  if (confirm("Are you sure you want to quit this exam? Your progress will be lost.")) {
    restartLobby();
  }
}

function restartLobby() {
  document.getElementById("exam-active").classList.add("hidden");
  document.getElementById("exam-results").classList.add("hidden");
  document.getElementById("exam-lobby").classList.remove("hidden");
}

function reviewIncorrect() {
  // Temporary switch to quiz active mode using only incorrect questions
  activeExam.questionsList = activeExam.incorrectQuestions.map(item => item.question);
  activeExam.currentIndex = 0;
  activeExam.score = 0;
  activeExam.selectedAnswer = null;
  activeExam.incorrectQuestions = [];
  activeExam.mode = activeExam.questionsList.length;
  activeExam.answersLog = [];
  
  document.getElementById("quiz-mode-text").innerText = "Review Session";
  
  document.getElementById("exam-results").classList.add("hidden");
  document.getElementById("exam-active").classList.remove("hidden");
  
  renderQuestion();
}

// --- Local Storage Management ---
function getHistory() {
  try {
    const raw = localStorage.getItem("exam_history");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveExamResult(result) {
  const history = getHistory();
  history.push(result);
  localStorage.setItem("exam_history", JSON.stringify(history));
}

function getReadChapters() {
  try {
    const raw = localStorage.getItem("read_chapters");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveReadChapters(list) {
  localStorage.setItem("read_chapters", JSON.stringify(list));
}

// --- Update Lobby Stats ---
function updateLobbyStats() {
  const history = getHistory();
  const total = history.length;
  document.getElementById("stats-lobby-total").innerText = total;
  
  let passRate = 0;
  if (total > 0) {
    const passedCount = history.filter(h => h.passed).length;
    passRate = Math.round((passedCount / total) * 100);
  }
  document.getElementById("stats-lobby-pass").innerText = `${passRate}%`;
  
  // Recent results list
  const listEl = document.getElementById("lobby-recent-results");
  listEl.innerHTML = "";
  
  if (total === 0) {
    listEl.innerHTML = `<li class="empty-state">No tests recorded yet</li>`;
  } else {
    // Show top 3 recent
    const recent = [...history].reverse().slice(0, 3);
    recent.forEach(r => {
      const date = new Date(r.date);
      const dateStr = date.toLocaleDateString("en-US", { month: 'short', day: 'numeric' });
      const li = document.createElement("li");
      li.className = "recent-result-item";
      li.innerHTML = `
        <span class="result-date">${dateStr} (${r.mode})</span>
        <strong>${r.score}%</strong>
        <span class="result-badge ${r.passed ? 'badge-pass' : 'badge-fail'}">${r.passed ? 'PASS' : 'FAIL'}</span>
      `;
      listEl.appendChild(li);
    });
  }
}

// --- Study Guide Logic ---
function renderGuideSidebar() {
  const listEl = document.getElementById("chapter-list");
  listEl.innerHTML = "";
  
  const readList = getReadChapters();
  
  STUDY_GUIDE.forEach((c, idx) => {
    const isRead = readList.includes(c.chapter);
    const li = document.createElement("li");
    li.innerHTML = `
      <button class="chapter-item-btn ${idx === activeChapterIndex ? 'active' : ''} ${isRead ? 'read' : ''}" id="chap-btn-${idx}" onclick="loadChapter(${idx})">
        <span>Chapter ${c.chapter}: ${c.title}</span>
        <svg class="chapter-check-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none"><polyline points="20 6 9 17 4 12"/></svg>
      </button>
    `;
    listEl.appendChild(li);
  });
}

function loadChapter(idx) {
  activeChapterIndex = idx;
  const c = STUDY_GUIDE[idx];
  
  // Set sidebar selection
  document.querySelectorAll(".chapter-item-btn").forEach(btn => btn.classList.remove("active"));
  const activeBtn = document.getElementById(`chap-btn-${idx}`);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }
  
  // Render content
  document.getElementById("chapter-badge").innerText = c.badge;
  document.getElementById("chapter-title").innerText = c.title;
  document.getElementById("chapter-body-content").innerHTML = c.content;
  
  // Set checkbox state
  const readList = getReadChapters();
  document.getElementById("chapter-read-check").checked = readList.includes(c.chapter);
  
  // Configure navigation buttons
  document.getElementById("btn-prev-chap").disabled = idx === 0;
  document.getElementById("btn-next-chap").disabled = idx === STUDY_GUIDE.length - 1;
}

function toggleChapterRead() {
  const isChecked = document.getElementById("chapter-read-check").checked;
  const currentChapter = STUDY_GUIDE[activeChapterIndex].chapter;
  let readList = getReadChapters();
  
  if (isChecked) {
    if (!readList.includes(currentChapter)) {
      readList.push(currentChapter);
    }
  } else {
    readList = readList.filter(item => item !== currentChapter);
  }
  
  saveReadChapters(readList);
  
  // Refresh sidebar visual badges
  const btnEl = document.getElementById(`chap-btn-${activeChapterIndex}`);
  if (btnEl) {
    if (isChecked) {
      btnEl.classList.add("read");
    } else {
      btnEl.classList.remove("read");
    }
  }
  
  // Sync progress gauges
  updateProgressDashboard();
}

function navigateChapter(direction) {
  const nextIdx = activeChapterIndex + direction;
  if (nextIdx >= 0 && nextIdx < STUDY_GUIDE.length) {
    loadChapter(nextIdx);
    
    // Scroll study content back to top
    const viewPanel = document.querySelector(".study-content-panel");
    if (viewPanel) {
      viewPanel.scrollIntoView({ behavior: "smooth" });
    }
  }
}

function searchGuide() {
  const query = document.getElementById("guide-search").value.toLowerCase();
  
  STUDY_GUIDE.forEach((c, idx) => {
    const btnEl = document.getElementById(`chap-btn-${idx}`);
    if (btnEl) {
      const match = c.title.toLowerCase().includes(query) || c.content.toLowerCase().includes(query);
      if (match) {
        btnEl.parentElement.style.display = "block";
      } else {
        btnEl.parentElement.style.display = "none";
      }
    }
  });
}

// --- Road Signs Library ---
function renderSigns() {
  const container = document.getElementById("signs-grid-container");
  container.innerHTML = "";
  
  ROAD_SIGNS.forEach(sign => {
    // If not matching filter, hide
    if (selectedSignsCategory !== "all" && sign.category !== selectedSignsCategory) return;
    
    const card = document.createElement("div");
    card.className = "sign-card";
    card.onclick = () => openSignModal(sign.id);
    card.innerHTML = `
      <div class="sign-card-graphic">${sign.svg}</div>
      <h3>${sign.name}</h3>
      <span class="sign-card-badge">${sign.category}</span>
    `;
    container.appendChild(card);
  });
}

function filterSigns(category) {
  selectedSignsCategory = category;
  
  // Highlight chips
  document.querySelectorAll("#signs-category-filters .filter-chip").forEach(chip => {
    chip.classList.remove("active");
  });
  
  // Find match chip based on click
  event.target.classList.add("active");
  
  renderSigns();
}

function searchSigns() {
  const query = document.getElementById("signs-search").value.toLowerCase();
  
  document.querySelectorAll(".sign-card").forEach((card, idx) => {
    const sign = ROAD_SIGNS[idx]; // Note: index alignment is simplified. Better to do name matching
    const signName = card.querySelector("h3").innerText.toLowerCase();
    if (signName.includes(query)) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

function openSignModal(signId) {
  const sign = ROAD_SIGNS.find(s => s.id === signId);
  if (!sign) return;
  
  document.getElementById("modal-sign-graphic").innerHTML = sign.svg;
  document.getElementById("modal-sign-category").innerText = sign.category;
  document.getElementById("modal-sign-name").innerText = sign.name;
  document.getElementById("modal-sign-desc").innerText = sign.desc;
  
  document.getElementById("sign-modal").classList.remove("hidden");
}

function closeSignModal() {
  document.getElementById("sign-modal").classList.add("hidden");
}

// --- Progress & Analytics Dashboard ---
function updateProgressDashboard() {
  const history = getHistory();
  const readList = getReadChapters();
  
  // Calculate average scores and test counts
  let avgScore = 0;
  if (history.length > 0) {
    const sum = history.reduce((acc, h) => acc + h.score, 0);
    avgScore = Math.round(sum / history.length);
  }
  
  // Calculate readiness state
  const readinessVal = avgScore;
  let readinessState = "Needs Practice";
  if (history.length >= 3) {
    if (readinessVal >= 85) readinessState = "Exam Ready";
    else if (readinessVal >= 80) readinessState = "Borderline";
  } else if (history.length > 0 && readinessVal >= 80) {
    readinessState = "On Track";
  }
  
  // Update header readiness and gauge text
  document.getElementById("quick-readiness-val").innerText = history.length > 0 ? `${readinessVal}%` : "--%";
  document.getElementById("readiness-pct").innerText = history.length > 0 ? `${readinessVal}%` : "--%";
  document.getElementById("readiness-label").innerText = readinessState;
  
  // Set SVG Gauge fill offset (max stroke-dasharray = 251.2)
  const gaugeFill = document.getElementById("readiness-gauge-fill");
  if (history.length > 0) {
    const offset = 251.2 - (251.2 * readinessVal) / 100;
    gaugeFill.style.strokeDashoffset = offset;
  } else {
    gaugeFill.style.strokeDashoffset = 251.2;
  }
  
  // Update study progress bars
  const chapFractionEl = document.getElementById("stats-chapters-fraction");
  const overallBarEl = document.getElementById("stats-chapters-overall-bar");
  
  const readCount = readList.length;
  const totalChapters = STUDY_GUIDE.length;
  const overallReadPct = Math.round((readCount / totalChapters) * 100);
  
  chapFractionEl.innerText = `${readCount} / ${totalChapters}`;
  overallBarEl.style.width = `${overallReadPct}%`;
  
  // Populate individual chapter progress bars in stats panel
  const barsContainer = document.getElementById("chapter-stats-bars");
  barsContainer.innerHTML = "";
  
  STUDY_GUIDE.forEach(c => {
    const read = readList.includes(c.chapter);
    const progItem = document.createElement("div");
    progItem.className = "prog-item";
    progItem.innerHTML = `
      <div class="prog-meta-row">
        <span class="prog-title">Chapter ${c.chapter}: ${c.title}</span>
        <span class="prog-pct-val">${read ? "100%" : "0%"}</span>
      </div>
      <div class="progress-bar-container">
        <div class="progress-bar-fill" style="width: ${read ? "100%" : "0%"}; background: ${read ? "var(--status-success)" : "var(--scrollbar-thumb)"}"></div>
      </div>
    `;
    barsContainer.appendChild(progItem);
  });
  
  // Render History Chart Bars
  const chartContainer = document.getElementById("history-chart-bars");
  const chartLabels = document.getElementById("history-chart-labels");
  chartContainer.innerHTML = "";
  chartLabels.innerHTML = "";
  
  if (history.length === 0) {
    chartContainer.innerHTML = `<div class="empty-chart-text">Take mock tests to populate history chart</div>`;
  } else {
    // Show up to the last 7 tests
    const chartData = history.slice(-7);
    chartData.forEach((h, index) => {
      const col = document.createElement("div");
      col.className = "chart-bar-col";
      
      const bar = document.createElement("div");
      bar.className = `chart-bar ${h.passed ? 'passed' : 'failed'}`;
      bar.style.height = `${h.score}%`;
      
      // Tooltip content
      const tooltip = document.createElement("div");
      tooltip.className = "chart-bar-tooltip";
      tooltip.innerText = `${h.mode}: ${h.score}% (${h.fraction})`;
      
      bar.appendChild(tooltip);
      col.appendChild(bar);
      chartContainer.appendChild(col);
      
      // X axis labels
      const label = document.createElement("div");
      label.className = "chart-label-col";
      label.innerText = `T${index + 1}`;
      chartLabels.appendChild(label);
    });
  }
  
  // Populate History Data Table
  const tbody = document.getElementById("stats-history-tbody");
  tbody.innerHTML = "";
  
  if (history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-table-state">No exams logged yet</td></tr>`;
  } else {
    const reversed = [...history].reverse();
    reversed.forEach(h => {
      const date = new Date(h.date);
      const dateStr = date.toLocaleString("en-US", { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${dateStr}</td>
        <td>${h.mode}</td>
        <td>${h.fraction}</td>
        <td><strong>${h.score}%</strong></td>
        <td><span class="result-badge ${h.passed ? 'badge-pass' : 'badge-fail'}">${h.passed ? 'PASS' : 'FAIL'}</span></td>
      `;
      tbody.appendChild(tr);
    });
  }
}

function clearAllData() {
  if (confirm("Are you sure you want to clear your study history and mock test logs? This cannot be undone.")) {
    localStorage.removeItem("exam_history");
    localStorage.removeItem("read_chapters");
    initApp();
  }
}
