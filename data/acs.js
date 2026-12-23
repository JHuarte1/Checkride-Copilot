// What the examiner is actually testing: the FAA Airman Certification Standards (ACS) for each checkride.
// Areas of Operation and Tasks come from the current ACS documents on faa.gov:
//   Private Pilot FAA-S-ACS-6C, Instrument Rating FAA-S-ACS-8C, Commercial Pilot FAA-S-ACS-7B, Flight Instructor FAA-S-ACS-25.
// Each question is linked to the ACS task it belongs to: either its own "acs" field, or the rules below.
CTP.acs = {
 "private": {
  "code": "PA",
  "name": "Private Pilot",
  "doc": "FAA-S-ACS-6C",
  "areas": {
   "I": "Preflight Preparation",
   "II": "Preflight Procedures",
   "III": "Airport and Seaplane Base Operations",
   "IV": "Takeoffs, Landings, and Go-Arounds",
   "V": "Performance Maneuvers and Ground Reference Maneuvers",
   "VI": "Navigation",
   "VII": "Slow Flight and Stalls",
   "VIII": "Basic Instrument Maneuvers",
   "IX": "Emergency Operations",
   "XI": "Night Operations",
   "XII": "Postflight Procedures"
  },
  "tasks": {
   "I.A": "Pilot Qualifications",
   "I.B": "Airworthiness Requirements",
   "I.C": "Weather Information",
   "I.D": "Cross-Country Flight Planning",
   "I.E": "National Airspace System",
   "I.F": "Performance and Limitations",
   "I.G": "Operation of Systems",
   "I.H": "Human Factors",
   "II.A": "Preflight Assessment",
   "II.B": "Flight Deck Management",
   "II.C": "Engine Starting",
   "II.D": "Taxiing",
   "II.F": "Before Takeoff Check",
   "III.A": "Communications, Light Signals, and Runway Lighting Systems",
   "III.B": "Traffic Patterns",
   "IV.A": "Normal Takeoff and Climb",
   "IV.B": "Normal Approach and Landing",
   "IV.C": "Soft-Field Takeoff and Climb",
   "IV.D": "Soft-Field Approach and Landing",
   "IV.E": "Short-Field Takeoff and Maximum Performance Climb",
   "IV.F": "Short-Field Approach and Landing",
   "IV.M": "Forward Slip to a Landing",
   "IV.N": "Go-Around/Rejected Landing",
   "V.A": "Steep Turns",
   "V.B": "Ground Reference Maneuvers",
   "VI.A": "Pilotage and Dead Reckoning",
   "VI.B": "Navigation Systems and Radar Services",
   "VI.C": "Diversion",
   "VI.D": "Lost Procedures",
   "VII.A": "Maneuvering During Slow Flight",
   "VII.B": "Power-Off Stalls",
   "VII.C": "Power-On Stalls",
   "VII.D": "Spin Awareness",
   "VIII.A": "Straight-and-Level Flight",
   "VIII.B": "Constant Airspeed Climbs",
   "VIII.C": "Constant Airspeed Descents",
   "VIII.D": "Turns to Headings",
   "VIII.E": "Recovery from Unusual Flight Attitudes",
   "VIII.F": "Radio Communications, Navigation Systems/Facilities, and Radar Services",
   "IX.A": "Emergency Descent",
   "IX.B": "Emergency Approach and Landing (Simulated)",
   "IX.C": "Systems and Equipment Malfunctions",
   "IX.D": "Emergency Equipment and Survival Gear",
   "XI.A": "Night Operations",
   "XII.A": "After Landing, Parking, and Securing"
  }
 },
 "instrument": {
  "code": "IR",
  "name": "Instrument Rating",
  "doc": "FAA-S-ACS-8C",
  "areas": {
   "I": "Preflight Preparation",
   "II": "Preflight Procedures",
   "III": "Air Traffic Control (ATC) Clearances and Procedures",
   "IV": "Flight by Reference to Instruments",
   "V": "Navigation Systems",
   "VI": "Instrument Approach Procedures",
   "VII": "Emergency Operations",
   "VIII": "Postflight Procedures"
  },
  "tasks": {
   "I.A": "Pilot Qualifications",
   "I.B": "Weather Information",
   "I.C": "Cross-Country Flight Planning",
   "II.A": "Aircraft Systems Related to Instrument Flight Rules (IFR) Operations",
   "II.B": "Aircraft Flight Instruments and Navigation Equipment",
   "II.C": "Instrument Flight Deck Check",
   "III.A": "Compliance with Air Traffic Control Clearances",
   "III.B": "Holding Procedures",
   "IV.A": "Instrument Flight",
   "IV.B": "Recovery from Unusual Flight Attitudes",
   "V.A": "Intercepting and Tracking Navigational Systems and DME Arcs",
   "V.B": "Departure, En Route, and Arrival Operations",
   "VI.A": "Non-precision Approach",
   "VI.B": "Precision Approach",
   "VI.C": "Missed Approach",
   "VI.D": "Circling Approach",
   "VI.E": "Landing from an Instrument Approach",
   "VII.A": "Loss of Communications",
   "VII.D": "Approach with Loss of Primary Flight Instrument Indicators",
   "VIII.A": "Checking Instruments and Equipment"
  }
 },
 "commercial": {
  "code": "CA",
  "name": "Commercial Pilot",
  "doc": "FAA-S-ACS-7B",
  "areas": {
   "I": "Preflight Preparation",
   "II": "Preflight Procedures",
   "III": "Airport and Seaplane Base Operations",
   "IV": "Takeoffs, Landings, and Go-Arounds",
   "V": "Performance Maneuvers and Ground Reference Maneuvers",
   "VI": "Navigation",
   "VII": "Slow Flight and Stalls",
   "VIII": "High-Altitude Operations",
   "IX": "Emergency Operations",
   "XI": "Postflight Procedures"
  },
  "tasks": {
   "I.A": "Pilot Qualifications",
   "I.B": "Airworthiness Requirements",
   "I.C": "Weather Information",
   "I.D": "Cross-Country Flight Planning",
   "I.E": "National Airspace System",
   "I.F": "Performance and Limitations",
   "I.G": "Operation of Systems",
   "I.H": "Human Factors",
   "II.A": "Preflight Assessment",
   "II.B": "Flight Deck Management",
   "II.C": "Engine Starting",
   "II.D": "Taxiing",
   "II.F": "Before Takeoff Check",
   "III.A": "Communications, Light Signals, and Runway Lighting Systems",
   "III.B": "Traffic Patterns",
   "IV.A": "Normal Takeoff and Climb",
   "IV.B": "Normal Approach and Landing",
   "IV.C": "Soft-Field Takeoff and Climb",
   "IV.D": "Soft-Field Approach and Landing",
   "IV.E": "Short-Field Takeoff and Maximum Performance Climb",
   "IV.F": "Short-Field Approach and Landing",
   "IV.M": "Power-Off 180° Accuracy Approach and Landing",
   "IV.N": "Go-Around/Rejected Landing",
   "V.A": "Steep Turns",
   "V.B": "Steep Spiral",
   "V.C": "Chandelles",
   "V.D": "Lazy Eights",
   "V.E": "Eights on Pylons",
   "VI.A": "Pilotage and Dead Reckoning",
   "VI.B": "Navigation Systems and Radar Services",
   "VI.C": "Diversion",
   "VI.D": "Lost Procedures",
   "VII.A": "Maneuvering During Slow Flight",
   "VII.B": "Power-Off Stalls",
   "VII.C": "Power-On Stalls",
   "VII.D": "Accelerated Stalls",
   "VII.E": "Spin Awareness",
   "VIII.A": "Supplemental Oxygen",
   "VIII.B": "Pressurization",
   "IX.A": "Emergency Descent",
   "IX.B": "Emergency Approach and Landing (Simulated)",
   "IX.C": "Systems and Equipment Malfunctions",
   "IX.D": "Emergency Equipment and Survival Gear",
   "XI.A": "After Landing, Parking, and Securing"
  }
 },
 "cfi": {
  "code": "FI",
  "name": "Flight Instructor",
  "doc": "FAA-S-ACS-25",
  "areas": {
   "I": "Fundamentals of Instructing",
   "II": "Technical Subject Areas",
   "III": "Preflight Preparation",
   "IV": "Preflight Lesson on a Maneuver to be Performed in Flight",
   "V": "Preflight Procedures",
   "VI": "Airport and Seaplane Base Operations",
   "VII": "Takeoffs, Landings, and Go-Arounds",
   "VIII": "Fundamentals of Flight",
   "IX": "Performance and Ground Reference Maneuvers",
   "X": "Slow flight, Stalls, and Spins",
   "XI": "Basic Instrument Maneuvers",
   "XII": "Emergency Operations",
   "XIV": "Postflight Procedures"
  },
  "tasks": {
   "I.A": "Effects of Human Behavior and Communication on the Learning Process",
   "I.B": "Learning Process",
   "I.C": "Course Development, Lesson Plans, and Classroom Training Techniques",
   "I.D": "Student Evaluation, Assessment, and Testing",
   "I.E": "Elements of Effective Teaching in a Professional Environment",
   "I.F": "Elements of Effective Teaching that Include Risk Management and Accident Prevention",
   "II.A": "Human Factors",
   "II.B": "Visual Scanning and Collision Avoidance",
   "II.C": "Runway Incursion Avoidance",
   "II.D": "Principles of Flight",
   "II.E": "Aircraft Flight Controls and Operation of Systems",
   "II.F": "Performance and Limitations",
   "II.G": "National Airspace System",
   "II.H": "Navigation Systems and Radar Services",
   "II.I": "Navigation and Cross-Country Flight Planning",
   "II.J": "14 CFR and Publications",
   "II.K": "Endorsements and Logbook Entries",
   "II.M": "Night Operations",
   "II.N": "High Altitude Operations - Supplemental Oxygen",
   "II.O": "High Altitude Operations - Pressurization",
   "III.A": "Pilot Qualifications",
   "III.B": "Airworthiness Requirements",
   "III.C": "Weather Information",
   "IV.A": "Maneuver Lesson",
   "V.A": "Preflight Assessment",
   "V.B": "Flight Deck Management",
   "V.C": "Engine Starting",
   "V.D": "Taxiing, Airport Signs, and Lighting",
   "V.F": "Before Takeoff Check",
   "VI.A": "Communications, Light Signals, and Runway Lighting Systems",
   "VI.B": "Traffic Patterns",
   "VII.A": "Normal Takeoff and Climb",
   "VII.B": "Normal Approach and Landing",
   "VII.C": "Soft-Field Takeoff and Climb",
   "VII.D": "Soft-Field Approach and Landing",
   "VII.E": "Short-Field Takeoff and Maximum Performance Climb",
   "VII.F": "Short-Field Approach and Landing",
   "VII.M": "Slip to a Landing",
   "VII.N": "Go-Around/Rejected Landing",
   "VII.O": "Power-Off 180° Accuracy Approach and Landing",
   "VIII.A": "Straight-and-Level Flight",
   "VIII.B": "Level Turns",
   "VIII.C": "Straight Climbs and Climbing Turns",
   "VIII.D": "Straight Descents and Descending Turns",
   "IX.A": "Steep Turns",
   "IX.B": "Steep Spiral",
   "IX.C": "Chandelles",
   "IX.D": "Lazy Eights",
   "IX.E": "Ground Reference Maneuvers",
   "IX.F": "Eights on Pylons",
   "X.A": "Maneuvering During Slow Flight",
   "X.C": "Power-Off Stalls",
   "X.D": "Power-On Stalls",
   "X.E": "Accelerated Stalls",
   "X.F": "Cross-Controlled Stall Demonstration",
   "X.G": "Elevator Trim Stall Demonstration",
   "X.H": "Secondary Stall Demonstration",
   "X.I": "Spin Awareness and Spins",
   "XI.A": "Straight-and-Level Flight",
   "XI.B": "Constant Airspeed Climbs",
   "XI.C": "Constant Airspeed Descents",
   "XI.D": "Turns to Headings",
   "XI.E": "Recovery from Unusual Flight Attitudes",
   "XII.A": "Emergency Descent",
   "XII.B": "Emergency Approach and Landing (Simulated)",
   "XII.C": "Systems and Equipment Malfunctions",
   "XII.D": "Emergency Equipment and Survival Gear",
   "XIV.A": "After Landing, Parking, and Securing"
  }
 }
};

// Rules: [pattern on the question text, task]. First match wins, then the topic default. null = no single task.
CTP.acsRules = {
  private: {
    rules: [
      [/night/i, 'XI.A'], [/carburetor ice|carb ice/i, 'I.G'],
      [/spin/i, 'VII.D'], [/stall/i, 'VII.B'], [/steep turn|load factor/i, 'V.A'], [/turns? around a point|ground reference/i, 'V.B'],
      [/forward slip/i, 'IV.M'], [/go-around/i, 'IV.N'], [/soft-field|soft field/i, 'IV.C'], [/short-field|short field/i, 'IV.E'],
      [/wake turbulence|ground effect|vx|vy|takeoff performance|crosswind/i, 'IV.A'], [/stabilized approach/i, 'IV.B'],
      [/engine fails|engine failure|lose engine power|power loss|off-airport/i, 'IX.B'], [/\belt\b|121\.5|survival/i, 'IX.D'],
      [/fire|smoke|ammeter|low-voltage|flaps only extend|door/i, 'IX.C'], [/into clouds|unusual attitude|under the hood/i, 'VIII.E'],
      [/lose your radio|light gun|beacon|pilot-controlled lighting|papi|vasi|lahso|lights at an airport/i, 'III.A'],
      [/non-towered|traffic pattern|right-of-way|overtaking/i, 'III.B'],
      [/runway incursion|taxi|displaced threshold|hold-short|hold short/i, 'II.D'],
      [/magneto check|run-?up|before takeoff/i, 'II.F'], [/start|flood/i, 'II.C'],
      [/passenger.*brief|brief me|seat belt|electronic device|cell phone|database/i, 'II.B'],
      [/oxygen|hypoxia|alcohol|drug|fit to fly|scuba|sinus|cold or|hyperventilation|dehydration/i, 'I.H'],
      [/lost|position using/i, 'VI.D'], [/divert/i, 'VI.C'], [/vor|gps|flight following|ads-b|transponder/i, 'VI.B'],
      [/fuel requirement|minimum safe altitude|cross-country|flight plan|notam|intercept|zulu|utc|cruising altitude/i, 'I.D'],
      [/sectional|mef\b/i, 'I.E'], [/aerobatic|parachute|drop something|careless|ntsb/i, null]
    ],
    topics: { 'Certificates & Documents': 'I.A', 'Airworthiness': 'I.B', 'Weather': 'I.C', 'Airspace': 'I.E', 'Regulations': null,
      'Performance & W&B': 'I.F', 'Aerodynamics': 'I.F', 'Systems': 'I.G', 'Navigation': 'VI.A', 'Human Factors & ADM': 'I.H',
      'Airport Operations': 'III.A', 'Emergencies': 'IX.C', 'Checkride Skills': null }
  },
  instrument: {
    rules: [
      [/lose comms|lost comms/i, 'VII.A'], [/\bicing|\bice\b|fiki|freezing rain/i, 'II.A'], [/vestibular|disorientation|scan|control and performance|standard-rate|unusual attitude/i, 'IV.A'],
      [/vacuum|partial panel|ahrs|primary flight display|loi\b|loss of integrity/i, 'VII.D'],
      [/during the taxi|instrument check|vor receiver check|check your vor|inspections?|transponder.*inspect|equipment is required|expired|inoperative|database/i, 'II.C'],
      [/missed approach|missed-approach point|missed approach point/i, 'VI.C'], [/circling|side-step/i, 'VI.D'],
      [/descend below|visual references|land from/i, 'VI.E'], [/non-precision|stepdown/i, 'VI.A'], [/\bils\b|glideslope|lpv|lnav\/vnav|decision altitude|\bda\b|precision approach/i, 'VI.B'],
      [/dme arc|intercept|localizer compared/i, 'V.A'], [/alternate|takeoff minimums|ifr fuel|flight plan|chart supplement|preferred route/i, 'I.C'],
      [/personal minimums|currency|current|ipc|proficiency|safety pilot|log instrument|aeronautical experience|simulator/i, 'I.A'],
      [/sid\b|odp|departure|star\b|mea|moca|changeover|airway|gps direct|radar coverage|altitude when no altitude/i, 'V.B'],
      [/approach/i, 'VI.A']
    ],
    topics: { 'Currency & Regs': 'I.A', 'Clearances & ATC': 'III.A', 'Departures & Enroute': 'V.B', 'Holding': 'III.B',
      'Approaches': 'VI.A', 'Lost Communications': 'VII.A', 'Instruments & Systems': 'II.B', 'Weather & Icing': 'I.B', 'Checkride Skills': null }
  },
  commercial: {
    rules: [
      [/chandelle/i, 'V.C'], [/lazy eight/i, 'V.D'], [/pylon/i, 'V.E'], [/steep spiral/i, 'V.B'], [/steep turn/i, 'V.A'],
      [/power-off 180|accuracy approach/i, 'IV.M'], [/short-field/i, 'IV.F'], [/soft-field/i, 'IV.D'],
      [/accelerated stall|cross-control/i, 'VII.D'], [/spin/i, 'VII.E'], [/power-off stall|secondary stall/i, 'VII.B'],
      [/pressuriz|decompression|cabin differential/i, 'VIII.B'], [/useful consciousness|oxygen|hypoxia|hyperventilation/i, 'VIII.A'],
      [/emergency descent/i, 'IX.A'], [/engine failure|precautionary landing/i, 'IX.B'],
      [/single-pilot resource|fatigue|pressure from a customer/i, 'I.H'], [/grass strip|density altitude/i, 'I.F']
    ],
    topics: { 'Privileges & Limitations': 'I.A', 'Airworthiness & Maintenance': 'I.B', 'Complex Systems': 'I.G', 'Commercial Maneuvers': null,
      'Aerodynamics & Performance': 'I.F', 'High Altitude & Human Factors': 'I.H', 'Emergencies': 'IX.C', 'Weather': 'I.C', 'Checkride Skills': null }
  },
  cfi: {
    rules: [
      [/eligibility|limitations apply to you|spin training endorsement/i, 'III.A'],
      [/hazardous attitudes|risk management|safety culture|frat/i, 'I.F'], [/communication|listen/i, 'I.A'],
      [/power-off stall/i, 'X.C'], [/steep turn/i, 'IX.A'], [/slow flight/i, 'X.A'], [/crosswind|landings|stabilized approach/i, 'VII.B'],
      [/emergency procedures/i, 'XII.B'], [/unusual attitude/i, 'XI.E'], [/ground reference/i, 'IX.E'], [/instrument flying/i, 'XI.A'],
      [/checklist/i, 'V.B'], [/scenario-based/i, 'I.B'], [/lesson on|preflight lesson/i, 'IV.A']
    ],
    topics: { 'CFI Regulations': 'II.K', 'Learning Process': 'I.B', 'Human Behavior': 'I.A', 'Teaching Process': 'I.C',
      'Assessment & Communication': 'I.D', 'Instructor Responsibilities': 'I.E', 'Teaching Flight Skills': null }
  }
};

// Individual questions the rules above would place in the wrong task.
CTP.acsOverrides = {
  p005: 'I.A', p022: 'I.C', p044: 'II.B', p050: 'V.A', p100: 'I.C', p114: 'XI.A', p080: 'IX.C',
  i012: 'III.A', i016: 'III.A', i053: 'I.A', i058: 'V.B', i060: 'III.A', i065: 'III.B', i084: 'VI.A', i106: 'VI.B', i110: 'VI.A',
  c019: 'I.A', c029: 'I.C', c030: 'I.G', c085: 'VIII.A',
  f044: 'I.B', f088: 'I.C'
};

// The ACS task for a question: { code: 'PA.I.B', area: 'I', areaName, task: 'B', taskName, doc, name } or null.
CTP.acsFor = function (moduleId, q) {
  const table = CTP.acs[moduleId], cfg = CTP.acsRules[moduleId];
  if (!table || !q) return null;
  let key = 'acs' in q ? q.acs : CTP.acsOverrides[q.id];
  if (key === undefined && cfg) {
    key = undefined;
    for (const [re, task] of cfg.rules) if (re.test(q.q)) { key = task; break; }
    if (key === undefined) key = cfg.topics[q.t] ?? null;
  }
  if (!key || !table.tasks[key]) return null;
  const [area, task] = key.split('.');
  const prefix = moduleId === 'cfi' ? (area === 'I' ? 'FI' : 'AI') : table.code;
  return { code: `${prefix}.${key}`, area, areaName: table.areas[area], task, taskName: table.tasks[key], doc: table.doc, name: table.name };
};
