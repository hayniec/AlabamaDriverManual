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
    title: "Your License to Drive",
    content: `
      <p>Driving on public roads is a privilege, not a right. Under Alabama law, the Alabama Law Enforcement Agency (ALEA) issues driver licenses to ensure all operators meet required safety standards.</p>
      
      <h3>Licensing Requirements</h3>
      <p>Every Alabama resident who operates a motor vehicle must possess a valid driver license or learner permit. Applicants must pass a vision screening, a written knowledge test, and a road test.</p>
      
      <h3>Graduated Driver License (GDL) Program</h3>
      <p>Alabama enforces a GDL program to give young drivers supervised experience. It consists of three stages:</p>
      <ul>
        <li><strong>Stage 1 (Learner License - Age 15):</strong> May drive only when accompanied by a parent, guardian, or a licensed driver who is at least 21 years old occupying the front passenger seat.</li>
        <li><strong>Stage 2 (Restricted License - Age 16-17):</strong> May drive unsupervised, but cannot drive between midnight and 6:00 AM unless traveling for school, employment, or religious events. Cannot carry more than 1 non-family passenger.</li>
        <li><strong>Stage 3 (Unrestricted License - Age 17+):</strong> Regular Class D driver license after completing Stage 2 restrictions or reaching age 18.</li>
      </ul>

      <div class="study-highlight-box">
        <p>IDENTIFICATION DOCUMENTS:</p>
        <p>To obtain your license, you must provide proof of enrollment in school (if under 19), a Social Security Card, a certified birth certificate, and two proofs of Alabama physical residency.</p>
      </div>
    `
  },
  {
    chapter: 2,
    badge: "Chapter 2",
    title: "You May Lose Your License",
    content: `
      <p>Your license can be cancelled, suspended, revoked, or restricted if you violate traffic laws or prove to be an unsafe driver.</p>
      
      <h3>Key Administrative Actions</h3>
      <ul>
        <li><strong>Cancellation:</strong> The state voids a license that was issued in error or through fraud.</li>
        <li><strong>Suspension:</strong> The temporary withdrawal of driving privileges. It can be reinstated after paying a fee and meeting requirements.</li>
        <li><strong>Revocation:</strong> The termination of driving privileges. You must wait a specified period and reapply as a new driver.</li>
      </ul>

      <h3>The Point System</h3>
      <p>Alabama assigns points for traffic convictions. If you accumulate 12 or more points in a 2-year period, your license will be suspended:</p>
      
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
            <td>180 days</td>
          </tr>
          <tr>
            <td>24 points and above</td>
            <td>365 days</td>
          </tr>
        </tbody>
      </table>

      <div class="study-highlight-box">
        <p>COMMON POINT VALUES:</p>
        <p>• 6 points: DUI, Reckless Driving.</p>
        <p>• 5 points: Passing a stopped school bus, Speeding 26+ mph over limit.</p>
        <p>• 4 points: Driving on wrong side of road, Illegal passing.</p>
        <p>• 3 points: Following too closely, Disregarding traffic signals.</p>
        <p>• 2 points: Speeding (1-25 mph over), Failure to signal.</p>
      </div>
    `
  },
  {
    chapter: 3,
    badge: "Chapter 3",
    title: "The Driving Task",
    content: `
      <p>Operating a vehicle safely requires focus, proper physical control of the vehicle, and awareness of your surroundings.</p>
      
      <h3>Hand Position & Steering</h3>
      <p>Keep both hands on the steering wheel. The manual recommends holding the wheel at the <strong>9 and 3 o'clock</strong> positions, or the <strong>8 and 4 o'clock</strong> positions. Avoid steering with one hand or letting the wheel slip through your fingers.</p>
      
      <h3>Following Distance</h3>
      <p>To avoid rear-end collisions, use the <strong>Two-Second Rule</strong>. When the car ahead passes a fixed point, count 'one-thousand-one, one-thousand-two'. If you pass the same point before you finish counting, you are following too closely. Increase this distance to 3 or 4 seconds in rain, fog, or night driving.</p>

      <h3>Parking on Hills</h3>
      <ul>
        <li><strong>Uphill WITH a curb:</strong> Turn front wheels away from the curb (left) so the back of the tire rests against the curb.</li>
        <li><strong>Uphill WITHOUT a curb:</strong> Turn front wheels to the right (toward the road edge).</li>
        <li><strong>Downhill (with or without curb):</strong> Turn front wheels to the right (toward the curb or road edge).</li>
      </ul>

      <div class="study-highlight-box">
        <p>PARALLEL PARKING:</p>
        <p>When parallel parked, your vehicle's tires must be within 18 inches of the curb, and you must park in the direction of traffic flow.</p>
      </div>
    `
  },
  {
    chapter: 4,
    badge: "Chapter 4",
    title: "The Driver (Impairment & Avoidance)",
    content: `
      <p>A driver's physical and mental condition directly affects traffic safety. Impairment, distraction, and drowsiness are primary causes of accidents.</p>
      
      <h3>Blood Alcohol Concentration (BAC) Limits</h3>
      <p>Alcohol slows reflexes and impairs judgment. Alabama law enforces the following statutory limits:</p>
      <ul>
        <li><strong>Adult Drivers (21+):</strong> Legally impaired at <strong>0.08% BAC</strong> or higher.</li>
        <li><strong>Underage Drivers (under 21):</strong> Subject to zero-tolerance limit of <strong>0.02% BAC</strong>.</li>
        <li><strong>School Bus & Commercial Drivers:</strong> Limit is <strong>0.02% BAC</strong>.</li>
      </ul>

      <h3>Implied Consent Law</h3>
      <p>Under the Implied Consent Law, by driving on Alabama roads, you automatically agree to take a breath, blood, or urine test if an officer suspects impairment. Refusing this test results in an automatic <strong>90-day license suspension</strong>, even for a first offense.</p>

      <div class="study-highlight-box">
        <p>DISTRACTED DRIVING & CRASHES:</p>
        <p>• Over 90% of all traffic crashes are caused by driver error.</p>
        <p>• Sending or reading text messages while driving is illegal for all drivers in Alabama.</p>
      </div>
    `
  },
  {
    chapter: 5,
    badge: "Chapter 5",
    title: "Signs, Signals, and Road Markings",
    content: `
      <p>Traffic control signs and lines provide important regulatory information, warnings about hazards, and directional guidance.</p>
      
      <h3>Sign Colors and Shapes</h3>
      <ul>
        <li><strong>Red:</strong> Stop or prohibition (Stop, Yield, Do Not Enter).</li>
        <li><strong>Yellow:</strong> General warning of hazards ahead (curves, crossings).</li>
        <li><strong>Orange:</strong> Construction or maintenance warning.</li>
        <li><strong>Green:</strong> Guide information (distances, destinations).</li>
        <li><strong>Blue:</strong> Driver services (hospital, food, lodging).</li>
        <li><strong>Octagon (8-sided):</strong> Used exclusively for Stop signs.</li>
        <li><strong>Inverted Triangle:</strong> Used exclusively for Yield signs.</li>
        <li><strong>Pentagon (5-sided):</strong> Used for School Zones and school crossings.</li>
        <li><strong>Circle:</strong> Advance warning for Railroad Crossings.</li>
      </ul>

      <h3>Pavement Markings</h3>
      <ul>
        <li><strong>Solid Double Yellow Lines:</strong> Separate traffic flowing in opposite directions. Passing is prohibited in both directions.</li>
        <li><strong>Broken Yellow Line:</strong> You may pass if the way is clear.</li>
        <li><strong>Solid White Line:</strong> Used to mark the right edge of the road, or lanes going in the same direction where changing lanes is discouraged.</li>
      </ul>
    `
  },
  {
    chapter: 6,
    badge: "Chapter 6",
    title: "Traffic Laws & Speed Limits",
    content: `
      <p>Obeying traffic laws, yields, speed limits, and signals keeps roadways safe for everyone.</p>
      
      <h3>Statutory speed limits in Alabama:</h3>
      <ul>
        <li><strong>Urban Districts:</strong> 30 mph</li>
        <li><strong>Unpaved County Roads:</strong> 35 mph</li>
        <li><strong>Paved County Roads:</strong> 45 mph</li>
        <li><strong>State Highways:</strong> 55 mph</li>
        <li><strong>4-Lane Highways:</strong> 65 mph</li>
        <li><strong>Rural Interstates:</strong> 70 mph</li>
      </ul>

      <h3>Turning and Signals</h3>
      <p>You must turn on your turn signal at least <strong>100 feet</strong> before turning or changing lanes. When turning, turn into the lane closest to you going in your direction.</p>

      <h3>Right-of-Way Rules</h3>
      <p>Yield to pedestrians at all times. At intersections without signals, yield to vehicles already in the intersection, or to the vehicle on your right if you arrive at the same time.</p>

      <div class="study-highlight-box">
        <p>MOVE OVER LAW & SCHOOL BUSES:</p>
        <p>• Move Over Law: When approaching stopped emergency vehicles with active lights, change lanes away or slow down to 15 mph below speed limit.</p>
        <p>• Stopped School Bus: You must stop when a bus activates flashing red lights, unless you are traveling in the opposite direction on a divided highway with a physical barrier.</p>
      </div>
    `
  },
  {
    chapter: 7,
    badge: "Chapter 7",
    title: "Adjusting to Driving Conditions",
    content: `
      <p>Weather, visibility, and road surfaces require drivers to alter their driving habits to maintain control.</p>
      
      <h3>Night Driving</h3>
      <p>Drive within the range of your headlights. Use high-beams when safe, but dim them within 500 feet of an oncoming vehicle or within 350 feet of a vehicle you are following.</p>
      
      <h3>Driving in Wet Conditions</h3>
      <p>Rain makes roads slick. Hydroplaning occurs when your tires lose contact with the road and ride on a sheet of water. This can begin at speeds as low as <strong>35 mph</strong>. If you begin to hydroplane, ease off the gas—do not slam on the brakes.</p>

      <h3>Headlight Requirements</h3>
      <p>You must turn on your headlights from a half-hour after sunset to a half-hour before sunrise, or whenever visibility is less than 500 feet. You must also turn on headlights whenever your windshield wipers are in continuous use.</p>

      <div class="study-highlight-box">
        <p>DRIVING IN FOG:</p>
        <p>Always use low-beam headlights in fog. High-beams reflect light back off the moisture droplets, creating blinding glare.</p>
      </div>
    `
  },
  {
    chapter: 8,
    badge: "Chapter 8",
    title: "Driving the Freeways",
    content: `
      <p>Freeway driving involves high speeds and multi-lane traffic, requiring quick decisions and constant scanning.</p>
      
      <h3>Entering the Freeway</h3>
      <p>Use the acceleration lane to match the speed of freeway traffic. Signal, scan for a gap, and merge safely. Do not stop in the acceleration lane unless traffic is extremely heavy and there is no gap.</p>

      <h3>Freeway Safety</h3>
      <ul>
        <li>Stay in the right lane except when passing or preparing to turn left.</li>
        <li>Avoid 'highway hypnosis'—a drowsy state brought on by long drives—by scanning left and right, and taking breaks every 100 miles or 2 hours.</li>
        <li>Never back up or make a U-turn on a freeway. If you miss your exit, proceed to the next exit.</li>
      </ul>
    `
  },
  {
    chapter: 9,
    badge: "Chapter 9",
    title: "Your Vehicle (Safety Equipment)",
    content: `
      <p>Keeping your vehicle in good mechanical condition is critical for safety. Alabama law requires specific safety equipment.</p>
      
      <h3>Mandatory Vehicle Checks</h3>
      <ul>
        <li><strong>Brakes:</strong> Must be able to stop the vehicle within a safe distance. The parking brake must hold the car on any hill.</li>
        <li><strong>Lights:</strong> Headlights, tail lights, brake lights, license plate light, and turn signals must function properly.</li>
        <li><strong>Tires:</strong> Must have at least 2/32-inch tread depth and be free of cracks or bulges.</li>
        <li><strong>Windshield Wipers & Glass:</strong> Windshield must be free of cracks that obstruct vision, and wipers must clear rain or snow effectively.</li>
        <li><strong>Mirrors:</strong> You must have a rearview mirror that allows you to see at least 200 feet behind you.</li>
      </ul>

      <div class="study-highlight-box">
        <p>EMERGENCY KIT RECOMMENDATIONS:</p>
        <p>Keep jumper cables, a flashlight, a first-aid kit, flares, and a spare tire in your vehicle at all times.</p>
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

  // Render Related Resources & Quizzes
  renderRelatedResources(c);
}

const CHAPTER_PAGE_MAP = {
  1: { start: 4, end: 15, signs: [] },
  2: { start: 16, end: 22, signs: [] },
  3: { start: 23, end: 38, signs: [] },
  4: { start: 39, end: 47, signs: [] },
  5: { start: 48, end: 60, signs: ["stop", "yield", "school", "railroad", "nopass", "pedestrian", "slippery", "interstate", "hospital"] },
  6: { start: 61, end: 75, signs: ["stop", "yield", "speed55", "school"] },
  7: { start: 76, end: 83, signs: ["slippery"] },
  8: { start: 84, end: 88, signs: ["interstate"] },
  9: { start: 89, end: 92, signs: [] }
};

function getQuestionChapter(q) {
  const id = q.id;
  if (id === 17) return 1;
  if ([8, 9, 10, 31].includes(id)) return 2;
  if ([13, 18, 19, 20, 21].includes(id)) return 3;
  if ([5, 6, 7, 29, 30].includes(id)) return 4;
  if ([25, 33, 34, 35, 36].includes(id)) return 5;
  if ([1, 2, 3, 4, 12, 14, 15, 16, 22, 24, 26, 27, 28].includes(id)) return 6;
  if ([11, 23, 32].includes(id)) return 7;
  
  if (q.category === "rules") return 6;
  if (q.category === "alcohol") return 4;
  if (q.category === "points") return 2;
  if (q.category === "signs") return 5;
  return 3;
}

function startChapterQuiz(chapterNum) {
  const chapterQs = QUESTIONS.filter(q => getQuestionChapter(q) === chapterNum);
  if (chapterQs.length === 0) return;
  
  const shuffled = [...chapterQs].sort(() => 0.5 - Math.random());
  activeExam.questionsList = shuffled;
  activeExam.currentIndex = 0;
  activeExam.score = 0;
  activeExam.selectedAnswer = null;
  activeExam.incorrectQuestions = [];
  activeExam.mode = shuffled.length;
  activeExam.startTime = new Date();
  activeExam.answersLog = [];
  
  document.getElementById("quiz-mode-text").innerText = `Chapter ${chapterNum} Quiz`;
  
  switchTab("exam");
  document.getElementById("exam-lobby").classList.add("hidden");
  document.getElementById("exam-results").classList.add("hidden");
  document.getElementById("exam-active").classList.remove("hidden");
  
  renderQuestion();
}

function renderRelatedResources(c) {
  const info = CHAPTER_PAGE_MAP[c.chapter] || { start: 1, end: 92, signs: [] };
  const chapterQs = QUESTIONS.filter(q => getQuestionChapter(q) === c.chapter);
  
  let quizButtonHtml = "";
  if (chapterQs.length > 0) {
    quizButtonHtml = `
      <button class="btn btn-primary btn-sm" onclick="startChapterQuiz(${c.chapter})" style="align-self: flex-start;">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" style="margin-right: 0.3rem;"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        Practice Chapter ${c.chapter} Quiz (${chapterQs.length} Qs)
      </button>
    `;
  } else {
    quizButtonHtml = `<p style="font-size: 0.85rem; color: var(--text-secondary); font-style: italic;">No specific questions logged for this chapter. Try the general Mock Exam!</p>`;
  }

  let signsSectionHtml = "";
  if (info.signs && info.signs.length > 0) {
    signsSectionHtml = `
      <div style="margin-top: 0.6rem;">
        <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary); display: block; margin-bottom: 0.5rem;">Related Road Signs:</span>
        <div class="related-signs-row">
          ${info.signs.map(sid => {
            const sign = ROAD_SIGNS.find(s => s.id === sid);
            if (!sign) return "";
            return `
              <button class="mini-sign-badge" onclick="openSignModal('${sid}')">
                <span class="mini-sign-svg">${sign.svg}</span>
                <span>${sign.name}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  document.getElementById("chapter-related-resources").innerHTML = `
    <div class="resources-card">
      <h3>
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        Chapter Reference & Practice Resources
      </h3>
      <div class="resources-grid">
        <div class="resource-item-box">
          <div>
            <h4>Official Handbook Pages</h4>
            <p>Read the official scanned Alabama Driver Manual for this chapter.</p>
            <p style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary); margin: 0.2rem 0 0.5rem 0;">📖 ALEA Manual: Pages ${info.start} - ${info.end}</p>
          </div>
          <a href="DriversManual.pdf#page=${info.start}" target="_blank" class="btn btn-secondary btn-sm" style="text-decoration: none; align-self: flex-start; display: inline-flex; align-items: center; gap: 0.4rem;">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Open Official PDF
          </a>
        </div>
        <div class="resource-item-box">
          <div>
            <h4>Targeted Practice Quiz</h4>
            <p>Test your knowledge on this chapter's specific topics before taking the full mock exam.</p>
          </div>
          ${quizButtonHtml}
        </div>
      </div>
      ${signsSectionHtml}
    </div>
  `;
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
