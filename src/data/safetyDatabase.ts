import {
  BingoColumnMeta,
  BingoDeckConfig,
  BingoItem,
  ColumnConfig,
} from '../types/safety';

export interface SafetyIconTemplate {
  label: string;
  subCategory: string;
  description: string;
  iconKey: string;
  categoryId: 'ppe' | 'green' | 'blue' | 'red' | 'yellow' | 'traffic';
  categoryLabel: string;
  hex: string;
}

interface BaseCatalogItem {
  label: string;
  subCategory: string;
  description: string;
  iconKey: string;
}

// 20 PPE designs
export const PPE_BANK: BaseCatalogItem[] = [
  { label: 'Hard Hat', subCategory: 'Head Protection', description: 'Protects the head from falling objects, overhead impacts, and electrical hazards.', iconKey: 'hard-hat' },
  { label: 'Safety Glasses', subCategory: 'Eye Protection', description: 'Shields eyes against flying debris, dust, wood chips, and light splashes.', iconKey: 'safety-glasses' },
  { label: 'Work Gloves', subCategory: 'Hand Protection', description: 'Guards hands against cuts, abrasions, burns, and rough materials.', iconKey: 'work-gloves' },
  { label: 'Hi-Vis Vest', subCategory: 'High Visibility', description: 'Reflective vest ensuring workers remain visible around vehicles and heavy machinery.', iconKey: 'hivis-vest' },
  { label: 'Steel-Toe Boots', subCategory: 'Foot Protection', description: 'Reinforced footwear guarding toes from heavy impacts, crushing, and punctures.', iconKey: 'steel-toe-boots' },
  { label: 'Face Shield', subCategory: 'Face Protection', description: 'Full-face polycarbonate visor for grinding, cutting, and chemical splash tasks.', iconKey: 'face-shield' },
  { label: 'Dust Mask', subCategory: 'Respiratory PPE', description: 'Filtering facepiece mask reducing inhalation of airborne dust and particulates.', iconKey: 'dust-mask' },
  { label: 'Respirator', subCategory: 'Respiratory PPE', description: 'Half-face cartridge respirator filtering hazardous vapors, fumes, and fine mist.', iconKey: 'respirator' },
  { label: 'Safety Harness', subCategory: 'Fall Protection', description: 'Full-body fall arrest harness required when working at elevated heights.', iconKey: 'safety-harness' },
  { label: 'Ear Muffs', subCategory: 'Hearing Protection', description: 'Over-ear acoustic defenders protecting hearing in high-decibel work zones.', iconKey: 'ear-muffs' },
  { label: 'Ear Plugs', subCategory: 'Hearing Protection', description: 'Foam in-ear plugs reducing continuous machinery and tool noise exposure.', iconKey: 'ear-plugs' },
  { label: 'Welding Helmet', subCategory: 'Welding PPE', description: 'Auto-darkening hood shielding eyes and skin from intense arc radiation and sparks.', iconKey: 'welding-helmet' },
  { label: 'Chemical Apron', subCategory: 'Body Protection', description: 'Impervious apron protecting torso and clothing from corrosive liquid splashes.', iconKey: 'chemical-apron' },
  { label: 'Knee Pads', subCategory: 'Ergonomic PPE', description: 'Cushioned knee guards preventing joint strain during prolonged kneeling work.', iconKey: 'knee-pads' },
  { label: 'Coveralls', subCategory: 'Body Protection', description: 'Protective full-body suit keeping hazardous dust, grease, and sparks off clothing.', iconKey: 'coveralls' },
  { label: 'Safety Goggles', subCategory: 'Eye Protection', description: 'Sealed indirect-vent goggles shielding eyes from chemical splash and fine dust.', iconKey: 'safety-goggles' },
  { label: 'Cut-Resistant Gloves', subCategory: 'Hand Protection', description: 'High-tenacity knit gloves protecting hands when handling blades, glass, or sheet metal.', iconKey: 'cut-gloves' },
  { label: 'Bump Cap', subCategory: 'Head Protection', description: 'Lightweight hard-shell cap guarding against minor head bumps in low-clearance areas.', iconKey: 'bump-cap' },
  { label: 'Life Jacket (PFD)', subCategory: 'Marine Safety PPE', description: 'High-visibility personal flotation vest required when working near deep water or docks.', iconKey: 'life-jacket' },
  { label: 'Insulated Gloves', subCategory: 'Electrical PPE', description: 'Dielectric rubber gauntlet gloves protecting electricians from shock and arc hazards.', iconKey: 'insulated-gloves' },
];

// 18 Green Emergency & Safe Condition designs
export const GREEN_SIGN_BANK: BaseCatalogItem[] = [
  { label: 'First Aid', subCategory: 'Green Emergency Sign', description: 'Identifies the location of first aid kits, bandages, and medical supplies.', iconKey: 'first-aid' },
  { label: 'Emergency Exit', subCategory: 'Green Emergency Sign', description: 'Marks the quickest unobstructed evacuation route to the outside.', iconKey: 'emergency-exit' },
  { label: 'Eye Wash Station', subCategory: 'Green Emergency Sign', description: 'Directs personnel to flushing stations for immediate eye chemical exposure relief.', iconKey: 'eye-wash' },
  { label: 'Assembly Point', subCategory: 'Green Emergency Sign', description: 'Designated safe outdoor meeting zone for headcount during an evacuation.', iconKey: 'assembly-point' },
  { label: 'Safety Shower', subCategory: 'Green Emergency Sign', description: 'Emergency drench shower for rapid decontamination after chemical spills.', iconKey: 'safety-shower' },
  { label: 'Fire Exit Left', subCategory: 'Green Emergency Sign', description: 'Directional evacuation sign guiding occupants toward the left emergency door.', iconKey: 'exit-left' },
  { label: 'AED Station', subCategory: 'Green Emergency Sign', description: 'Locates the Automated External Defibrillator for cardiac emergencies.', iconKey: 'aed-station' },
  { label: 'Stretcher Point', subCategory: 'Green Emergency Sign', description: 'Indicates storage location for emergency rescue stretchers and spine boards.', iconKey: 'stretcher' },
  { label: 'Emergency Phone', subCategory: 'Green Emergency Sign', description: 'Direct hotline telephone connecting immediately to emergency dispatch.', iconKey: 'emergency-phone' },
  { label: 'Drinking Water', subCategory: 'Green Safe Condition', description: 'Marks approved potable drinking water stations for crew hydration.', iconKey: 'drinking-water' },
  { label: 'Fire Exit Right', subCategory: 'Green Emergency Sign', description: 'Directional evacuation sign guiding personnel toward the right emergency door.', iconKey: 'exit-right' },
  { label: 'Exit Downstairs', subCategory: 'Green Emergency Sign', description: 'Directs evacuees down an approved emergency stairwell to ground level.', iconKey: 'exit-down' },
  { label: 'First Aid Kit', subCategory: 'Green Emergency Sign', description: 'Marks a portable first aid briefcase stocked with trauma and burn dressings.', iconKey: 'first-aid-kit' },
  { label: 'Escape Window', subCategory: 'Green Emergency Sign', description: 'Identifies a secondary egress window approved for emergency evacuation.', iconKey: 'emergency-window' },
  { label: 'Break Glass Exit', subCategory: 'Green Emergency Sign', description: 'Indicates emergency hammer box to break glass for door release or escape.', iconKey: 'break-glass-exit' },
  { label: 'Escape Ladder', subCategory: 'Green Emergency Sign', description: 'Marks fixed or deployable vertical rescue ladder for emergency egress.', iconKey: 'rescue-ladder' },
  { label: 'Refuge Point', subCategory: 'Green Emergency Sign', description: 'Protected indoor safe waiting area for personnel needing evacuation assistance.', iconKey: 'safe-refuge' },
  { label: 'First Aid Room', subCategory: 'Green Emergency Sign', description: 'Locates the on-site clinic or medical treatment room for injured personnel.', iconKey: 'first-aid-room' },
];

// 18 Blue Mandatory designs
export const BLUE_SIGN_BANK: BaseCatalogItem[] = [
  { label: 'Hearing Protection', subCategory: 'Blue Mandatory Sign', description: 'Mandatory requirement to wear ear muffs or ear plugs before entering area.', iconKey: 'blue-hearing' },
  { label: 'Wear Hard Hat', subCategory: 'Blue Mandatory Sign', description: 'Mandatory head protection zone—safety helmets must be worn at all times.', iconKey: 'blue-hardhat' },
  { label: 'Wear Eye Protection', subCategory: 'Blue Mandatory Sign', description: 'Mandatory eye protection required due to dust, grinding, or splash risks.', iconKey: 'blue-glasses' },
  { label: 'Wear Gloves', subCategory: 'Blue Mandatory Sign', description: 'Mandatory hand protection sign for handling sharp, hot, or chemical items.', iconKey: 'blue-gloves' },
  { label: 'Wear Safety Boots', subCategory: 'Blue Mandatory Sign', description: 'Mandatory protective footwear required throughout active floor operations.', iconKey: 'blue-boots' },
  { label: 'Wear Respirator', subCategory: 'Blue Mandatory Sign', description: 'Mandatory respiratory mask or cartridge filter required in this zone.', iconKey: 'blue-mask' },
  { label: 'Wash Hands', subCategory: 'Blue Mandatory Sign', description: 'Mandatory hygiene reminder to wash hands thoroughly before leaving area.', iconKey: 'wash-hands' },
  { label: 'Wear Hi-Vis Vest', subCategory: 'Blue Mandatory Sign', description: 'Mandatory high-visibility garment required in vehicle and loading zones.', iconKey: 'blue-vest' },
  { label: 'Wear Safety Harness', subCategory: 'Blue Mandatory Sign', description: 'Mandatory fall protection harness required on scaffolds, roofs, and lifts.', iconKey: 'blue-harness' },
  { label: 'Wear Face Shield', subCategory: 'Blue Mandatory Sign', description: 'Mandatory full-face visor required during grinding, cutting, or pouring.', iconKey: 'blue-faceshield' },
  { label: 'Wear Protective Apron', subCategory: 'Blue Mandatory Sign', description: 'Mandatory chemical or heavy-duty apron required when mixing or handling fluids.', iconKey: 'blue-apron' },
  { label: 'Wear Coveralls', subCategory: 'Blue Mandatory Sign', description: 'Mandatory full-body protective clothing required before entering work zone.', iconKey: 'blue-coveralls' },
  { label: 'Wear Ear Plugs', subCategory: 'Blue Mandatory Sign', description: 'Mandatory in-ear hearing plugs required throughout high-decibel machine zones.', iconKey: 'blue-earplugs' },
  { label: 'Wear Welding Mask', subCategory: 'Blue Mandatory Sign', description: 'Mandatory welding helmet required before striking an arc or operating torches.', iconKey: 'blue-welding' },
  { label: 'Read Safety Manual', subCategory: 'Blue Mandatory Sign', description: 'Mandatory instruction to review operating procedures before starting equipment.', iconKey: 'blue-read-manual' },
  { label: 'Disconnect Power', subCategory: 'Blue Mandatory Sign', description: 'Mandatory lockout instruction to unplug mains power prior to maintenance.', iconKey: 'blue-disconnect' },
  { label: 'Use Handrail', subCategory: 'Blue Mandatory Sign', description: 'Mandatory three-point contact rule: hold the handrail when using stairs.', iconKey: 'blue-handrail' },
  { label: 'Keep Locked', subCategory: 'Blue Mandatory Sign', description: 'Mandatory security control: keep cabinets, panels, and gates locked shut.', iconKey: 'blue-keep-locked' },
];

// 18 Red Prohibition & Fire Equipment designs
export const RED_SIGN_BANK: BaseCatalogItem[] = [
  { label: 'No Smoking', subCategory: 'Red Prohibition Sign', description: 'Strictly prohibits smoking, vaping, or lit cigarettes in the area.', iconKey: 'no-smoking' },
  { label: 'Fire Extinguisher', subCategory: 'Red Fire Equipment', description: 'Marks mounted portable fire extinguisher ready for immediate fire suppression.', iconKey: 'fire-extinguisher' },
  { label: 'Do Not Enter', subCategory: 'Red Prohibition Sign', description: 'Restricted zone—authorized personnel only beyond this barrier.', iconKey: 'do-not-enter' },
  { label: 'Fire Alarm', subCategory: 'Red Fire Equipment', description: 'Identifies manual fire alarm pull station to alert building occupants.', iconKey: 'fire-alarm' },
  { label: 'No Open Flame', subCategory: 'Red Prohibition Sign', description: 'Prohibits matches, lighters, welding torches, or exposed ignition sources.', iconKey: 'no-open-flame' },
  { label: 'Fire Hose Reel', subCategory: 'Red Fire Equipment', description: 'Indicates emergency pressurized water fire hose reel cabinet.', iconKey: 'fire-hose' },
  { label: 'No Mobile Phones', subCategory: 'Red Prohibition Sign', description: 'Prohibits cell phone usage near sensitive electronics or hazardous zones.', iconKey: 'no-phones' },
  { label: 'Emergency Stop', subCategory: 'Red Safety Control', description: 'Red mushroom E-stop button to immediately cut machine power in emergencies.', iconKey: 'emergency-stop' },
  { label: 'Do Not Touch', subCategory: 'Red Prohibition Sign', description: 'Warns against touching energized switches, moving parts, or hot valves.', iconKey: 'do-not-touch' },
  { label: 'Keep Clear', subCategory: 'Red Prohibition Sign', description: 'Do not block fire doors, electrical panels, or emergency access lanes.', iconKey: 'keep-clear' },
  { label: 'No Pedestrians', subCategory: 'Red Prohibition Sign', description: 'Foot traffic prohibited due to heavy equipment and vehicle operations.', iconKey: 'no-pedestrians' },
  { label: 'No Photography', subCategory: 'Red Prohibition Sign', description: 'Cameras and flash photography restricted inside secure facility zones.', iconKey: 'no-camera' },
  { label: 'No Forklifts', subCategory: 'Red Prohibition Sign', description: 'Industrial lift trucks prohibited in pedestrian walkways or light floors.', iconKey: 'no-forklifts' },
  { label: 'Fire Blanket', subCategory: 'Red Fire Equipment', description: 'Flame-retardant blanket mounted for smothering small fires or clothing flames.', iconKey: 'fire-blanket' },
  { label: 'Fire Call Point', subCategory: 'Red Fire Equipment', description: 'Break-glass emergency call point connected directly to fire dispatch.', iconKey: 'fire-call-point' },
  { label: 'No Food or Drink', subCategory: 'Red Prohibition Sign', description: 'Eating and drinking prohibited in labs, workshops, and chemical handling zones.', iconKey: 'no-food-drink' },
  { label: 'No Running', subCategory: 'Red Prohibition Sign', description: 'Prohibits running in hallways, docks, or shop floors to prevent slips and collisions.', iconKey: 'no-running' },
  { label: 'Fire Ladder', subCategory: 'Red Fire Equipment', description: 'Marks firefighting access ladder dedicated to emergency fire response crews.', iconKey: 'fire-ladder' },
];

// 18 Yellow Caution & Warning designs
export const YELLOW_SIGN_BANK: BaseCatalogItem[] = [
  { label: 'Caution: Wet Floor', subCategory: 'Yellow Caution Sign', description: 'A-frame warning sign alerting pedestrians to freshly mopped or wet surfaces.', iconKey: 'wet-floor' },
  { label: 'High Voltage', subCategory: 'Yellow Warning Sign', description: 'Alerts workers to live electrical panels, transformers, or high-voltage lines.', iconKey: 'high-voltage' },
  { label: 'Watch Your Step', subCategory: 'Yellow Warning Sign', description: 'Caution notice for uneven floors, low thresholds, cords, or trip hazards.', iconKey: 'watch-step' },
  { label: 'Forklift Traffic', subCategory: 'Yellow Warning Sign', description: 'Warns pedestrians that forklifts and pallet trucks operate in this aisle.', iconKey: 'forklift-traffic' },
  { label: 'Overhead Hazard', subCategory: 'Yellow Warning Sign', description: 'Warns of suspended crane loads, hoists, or tools being lifted overhead.', iconKey: 'overhead-hazard' },
  { label: 'Slippery Surface', subCategory: 'Yellow Warning Sign', description: 'Triangle caution sign indicating oil, ice, or slick flooring ahead.', iconKey: 'slippery-surface' },
  { label: 'Flammable Material', subCategory: 'Yellow Warning Sign', description: 'Identifies combustible liquids, gases, or fuels requiring spark control.', iconKey: 'flammable' },
  { label: 'Corrosive Hazard', subCategory: 'Yellow Warning Sign', description: 'Alerts to strong acids or bases capable of burning skin and corroding metal.', iconKey: 'corrosive' },
  { label: 'Biohazard', subCategory: 'Yellow Warning Sign', description: 'Marks infectious medical waste, biological samples, or contaminated zones.', iconKey: 'biohazard' },
  { label: 'Hot Surface', subCategory: 'Yellow Warning Sign', description: 'Indicates heated pipes, ovens, engines, or manifolds that cause contact burns.', iconKey: 'hot-surface' },
  { label: 'Pinch Point', subCategory: 'Yellow Warning Sign', description: 'Warns operators to keep hands away from rollers, presses, and moving gears.', iconKey: 'pinch-point' },
  { label: 'Toxic Material', subCategory: 'Yellow Warning Sign', description: 'Skull warning symbol for poisonous chemicals harmful if inhaled or ingested.', iconKey: 'toxic' },
  { label: 'Radiation Hazard', subCategory: 'Yellow Warning Sign', description: 'Trefoil warning symbol for ionizing radiation or X-ray inspection equipment.', iconKey: 'radiation' },
  { label: 'Sharp Objects', subCategory: 'Yellow Warning Sign', description: 'Caution sign for blades, sheet metal edges, or cutting machinery.', iconKey: 'sharp-objects' },
  { label: 'Confined Space', subCategory: 'Yellow Warning Sign', description: 'Permit-required entry warning for tanks, silos, manholes, and tight vaults.', iconKey: 'confined-space' },
  { label: 'Laser Beam Hazard', subCategory: 'Yellow Warning Sign', description: 'Alerts personnel to active industrial or alignment laser beams requiring eye shields.', iconKey: 'laser-hazard' },
  { label: 'Explosive Material', subCategory: 'Yellow Warning Sign', description: 'Marks pressurized vessels, reactive chemicals, or explosive storage zones.', iconKey: 'explosive-hazard' },
  { label: 'High Noise Area', subCategory: 'Yellow Warning Sign', description: 'Warns of hazardous ambient noise levels exceeding 85 dB requiring ear protection.', iconKey: 'noise-hazard' },
];

// 18 Traffic designs
export const TRAFFIC_SIGN_BANK: BaseCatalogItem[] = [
  { label: 'Stop', subCategory: 'Regulatory Traffic Sign', description: 'Red octagon requiring all vehicles to come to a complete halt before proceeding.', iconKey: 'stop' },
  { label: 'Yield', subCategory: 'Regulatory Traffic Sign', description: 'Inverted triangle requiring drivers to slow down and give right-of-way.', iconKey: 'yield' },
  { label: 'Speed Limit 25', subCategory: 'Regulatory Traffic Sign', description: 'Sets maximum legal vehicle speed at 25 mph through facility or local roads.', iconKey: 'speed-limit-25' },
  { label: 'Pedestrian Crossing', subCategory: 'Traffic Warning Sign', description: 'Yellow diamond alerting drivers to watch for people crossing the roadway.', iconKey: 'pedestrian-crossing' },
  { label: 'Construction Ahead', subCategory: 'Work Zone Sign', description: 'Orange diamond warning of active road crews and work-zone equipment ahead.', iconKey: 'construction-ahead' },
  { label: 'One Way', subCategory: 'Regulatory Traffic Sign', description: 'Directs traffic to travel strictly in the arrow direction on single-flow lanes.', iconKey: 'one-way' },
  { label: 'No Left Turn', subCategory: 'Regulatory Traffic Sign', description: 'Prohibits left turns at intersection or plant loading dock entrance.', iconKey: 'no-left-turn' },
  { label: 'Railroad Crossing', subCategory: 'Traffic Warning Sign', description: 'Round yellow RXR advance warning sign for upcoming rail track crossings.', iconKey: 'railroad-crossing' },
  { label: 'Merge Ahead', subCategory: 'Traffic Warning Sign', description: 'Warns drivers of two lanes combining into one—yield and blend smoothly.', iconKey: 'merge-ahead' },
  { label: 'Detour', subCategory: 'Work Zone Sign', description: 'Reroutes traffic safely around closed lanes or active construction zones.', iconKey: 'detour' },
  { label: 'No U-Turn', subCategory: 'Regulatory Traffic Sign', description: 'Prohibits making a 180-degree U-turn across traffic lanes.', iconKey: 'no-u-turn' },
  { label: 'Flagger Ahead', subCategory: 'Work Zone Sign', description: 'Orange diamond alerting drivers to follow hand-held paddle signals from crew.', iconKey: 'flagger-ahead' },
  { label: 'No Parking', subCategory: 'Regulatory Traffic Sign', description: 'Keeps fire lanes, loading bays, and sightlines free of parked vehicles.', iconKey: 'no-parking' },
  { label: 'Two-Way Traffic', subCategory: 'Traffic Warning Sign', description: 'Alerts drivers transitioning from one-way flow into opposing two-way traffic.', iconKey: 'two-way-traffic' },
  { label: 'Speed Bump', subCategory: 'Traffic Warning Sign', description: 'Warns drivers to reduce speed for raised pavement calming humps ahead.', iconKey: 'speed-bump' },
  { label: 'School Zone', subCategory: 'Traffic Warning Sign', description: 'Pentagon warning sign requiring reduced speed and extra caution near crossings.', iconKey: 'school-zone' },
  { label: 'Slippery When Wet', subCategory: 'Traffic Warning Sign', description: 'Yellow diamond warning drivers of reduced road traction during rain or spills.', iconKey: 'slippery-road' },
  { label: 'No Right Turn', subCategory: 'Regulatory Traffic Sign', description: 'Prohibits right turns at restricted intersections or one-way plant exits.', iconKey: 'no-right-turn' },
];

export const GREEN_AND_BLUE_COMBINED_BANK: BaseCatalogItem[] = [
  ...GREEN_SIGN_BANK.slice(0, 8),
  ...BLUE_SIGN_BANK.slice(0, 7),
  ...GREEN_SIGN_BANK.slice(8),
  ...BLUE_SIGN_BANK.slice(7),
];

export const SAFETY_ICON_CATEGORIES = [
  { id: 'ppe', label: 'PPE', hex: '#1E3A5F', bank: PPE_BANK },
  { id: 'green', label: 'Green Emergency', hex: '#128048', bank: GREEN_SIGN_BANK },
  { id: 'blue', label: 'Blue Mandatory', hex: '#0284C7', bank: BLUE_SIGN_BANK },
  { id: 'red', label: 'Red Prohibition & Fire', hex: '#C62127', bank: RED_SIGN_BANK },
  { id: 'yellow', label: 'Yellow Warning', hex: '#CA8A04', bank: YELLOW_SIGN_BANK },
  { id: 'traffic', label: 'Traffic Signs', hex: '#EA6B17', bank: TRAFFIC_SIGN_BANK },
] as const;

// Complete catalog of all 110 unique built-in safety icon templates (20 + 18 + 18 + 18 + 18 + 18 = 110)
export const ALL_SAFETY_ICON_TEMPLATES: SafetyIconTemplate[] =
  SAFETY_ICON_CATEGORIES.flatMap((cat) =>
    cat.bank.map((item) => ({
      ...item,
      categoryId: cat.id,
      categoryLabel: cat.label,
      hex: cat.hex,
    }))
  );

export const SAFETY_ICON_MAP: Record<string, SafetyIconTemplate> =
  Object.fromEntries(ALL_SAFETY_ICON_TEMPLATES.map((t) => [t.iconKey, t]));

export const PALETTE_SWATCHES = [
  '#1E3A5F',
  '#128048',
  '#0284C7',
  '#C62127',
  '#CA8A04',
  '#EA6B17',
  '#6D28D9',
  '#0F766E',
  '#BE185D',
  '#334155',
];

/**
 * Default Active Preset: S-A-F-E-T-Y (6 letters -> 6x6 cards) with 10 items per letter (60 items total),
 * separating Green Emergency Signs and Blue Mandatory Signs into their own columns.
 */
export const SAFETY_6X10_PRESET: BingoDeckConfig = {
  deckTitle: 'SAFETY BINGO',
  eventTitle: 'SPOT THE SAFETY SIGNS & PPE · PLAY SAFE, WORK SAFE',
  footerSlogan: 'STAY ALERT · PREVENT ACCIDENTS · SAFETY FIRST',
  bannerBgHex: '#FACC15',
  bannerTextHex: '#0F294A',
  accentHex: '#0F294A',
  topStripeStyle: 'hazard',
  columns: [
    { letter: 'S', title: 'PPE', hex: '#1E3A5F', itemCount: 10 },
    { letter: 'A', title: 'GREEN SIGNS', hex: '#128048', itemCount: 10 },
    { letter: 'F', title: 'BLUE SIGNS', hex: '#0284C7', itemCount: 10 },
    { letter: 'E', title: 'RED SIGNS', hex: '#C62127', itemCount: 10 },
    { letter: 'T', title: 'YELLOW SIGNS', hex: '#CA8A04', itemCount: 10 },
    { letter: 'Y', title: 'TRAFFIC SIGNS', hex: '#EA6B17', itemCount: 10 },
  ],
  itemsPerLetter: 10,
  rowsPerCard: 6,
  hasFreeSpace: false,
};

/**
 * Full 110-Icon Safety Pack Preset: S-A-F-E-T-Y using all 110 unique built-in safety icon templates
 * (S: 20 PPE, A: 18 Green, F: 18 Blue, E: 18 Red, T: 18 Yellow, Y: 18 Traffic = 110 total).
 */
export const SAFETY_110_PRESET: BingoDeckConfig = {
  deckTitle: 'SAFETY BINGO',
  eventTitle: 'COMPLETE 110-SIGN EDITION · PLAY SAFE, WORK SAFE',
  footerSlogan: 'STAY ALERT · PREVENT ACCIDENTS · SAFETY FIRST',
  bannerBgHex: '#FACC15',
  bannerTextHex: '#0F294A',
  accentHex: '#0F294A',
  topStripeStyle: 'hazard',
  columns: [
    { letter: 'S', title: 'PPE', hex: '#1E3A5F', itemCount: 20 },
    { letter: 'A', title: 'GREEN SIGNS', hex: '#128048', itemCount: 18 },
    { letter: 'F', title: 'BLUE SIGNS', hex: '#0284C7', itemCount: 18 },
    { letter: 'E', title: 'RED SIGNS', hex: '#C62127', itemCount: 18 },
    { letter: 'T', title: 'YELLOW SIGNS', hex: '#CA8A04', itemCount: 18 },
    { letter: 'Y', title: 'TRAFFIC SIGNS', hex: '#EA6B17', itemCount: 18 },
  ],
  itemsPerLetter: 18,
  rowsPerCard: 6,
  hasFreeSpace: false,
};

/**
 * Classic Safety B-I-N-G-O Preset: 5 columns x 15 items per letter (75 items total, 5x5 grid)
 */
export const CLASSIC_BINGO_5X15_PRESET: BingoDeckConfig = {
  deckTitle: 'SAFETY BINGO',
  eventTitle: 'SPOT THE SAFETY SIGNS & PPE · PLAY SAFE, WORK SAFE',
  footerSlogan: 'STAY ALERT · PREVENT ACCIDENTS · SAFETY FIRST · BINGO',
  bannerBgHex: '#FACC15',
  bannerTextHex: '#0F294A',
  accentHex: '#0F294A',
  topStripeStyle: 'hazard',
  columns: [
    { letter: 'B', title: 'PPE', hex: '#16538E', itemCount: 15 },
    { letter: 'I', title: 'GREEN & BLUE', hex: '#128048', itemCount: 15 },
    { letter: 'N', title: 'RED SIGNS', hex: '#C62127', itemCount: 15 },
    { letter: 'G', title: 'YELLOW SIGNS', hex: '#CA8A04', itemCount: 15 },
    { letter: 'O', title: 'TRAFFIC SIGNS', hex: '#EA6B17', itemCount: 15 },
  ],
  itemsPerLetter: 15,
  rowsPerCard: 5,
  hasFreeSpace: true,
};

/**
 * General Celebration / Custom Event Preset for non-safety activities
 */
export const CUSTOM_PARTY_PRESET: BingoDeckConfig = {
  deckTitle: 'CELEBRATION BINGO',
  eventTitle: 'TEAM CELEBRATION EDITION · CUSTOM DESIGN',
  footerSlogan: 'GOOD LUCK · HAVE FUN · CELEBRATE TOGETHER',
  bannerBgHex: '#0F294A',
  bannerTextHex: '#FFFFFF',
  accentHex: '#1D4ED8',
  topStripeStyle: 'solid',
  columns: [
    { letter: 'P', title: 'CATEGORY 1', hex: '#1D4ED8', itemCount: 10 },
    { letter: 'A', title: 'CATEGORY 2', hex: '#0F766E', itemCount: 10 },
    { letter: 'R', title: 'CATEGORY 3', hex: '#BE185D', itemCount: 10 },
    { letter: 'T', title: 'CATEGORY 4', hex: '#D97706', itemCount: 10 },
    { letter: 'Y', title: 'CATEGORY 5', hex: '#6D28D9', itemCount: 10 },
  ],
  itemsPerLetter: 10,
  rowsPerCard: 5,
  hasFreeSpace: true,
};

export function resolveColumnItemCount(
  col: ColumnConfig,
  defaultItemsPerLetter: number
): number {
  const raw =
    typeof col.itemCount === 'number' && Number.isFinite(col.itemCount)
      ? Math.trunc(col.itemCount)
      : Math.trunc(defaultItemsPerLetter);
  return Math.min(30, Math.max(3, raw));
}

export function deriveColumnMeta(
  columns: ColumnConfig[],
  defaultItemsPerLetter: number
): BingoColumnMeta[] {
  let cursor = 1;
  return columns.map((col, idx) => {
    const itemCount = resolveColumnItemCount(col, defaultItemsPerLetter);
    const start = cursor;
    const end = cursor + itemCount - 1;
    cursor = end + 1;

    const shortTitle = col.title
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      ...col,
      itemCount,
      colIndex: idx,
      shortTitle,
      legendTitle: `${col.letter}: ${shortTitle}`,
      range: [start, end],
      borderHex: col.hex,
      textHex: col.hex,
    };
  });
}

function resolveSafetyBankForColumn(col: ColumnConfig): BaseCatalogItem[] | null {
  const t = col.title.trim().toUpperCase();
  if (t.includes('PPE') || t.includes('GEAR')) return PPE_BANK;
  if (t.includes('GREEN') && t.includes('BLUE')) return GREEN_AND_BLUE_COMBINED_BANK;
  if (t.includes('GREEN') || t.includes('EMERGENCY')) return GREEN_SIGN_BANK;
  if (t.includes('BLUE') || t.includes('MANDATORY')) return BLUE_SIGN_BANK;
  if (t.includes('RED') || t.includes('FIRE') || t.includes('PROHIBIT')) return RED_SIGN_BANK;
  if (t.includes('YELLOW') || t.includes('CAUTION') || t.includes('WARN')) return YELLOW_SIGN_BANK;
  if (t.includes('TRAFFIC') || t.includes('ROAD')) return TRAFFIC_SIGN_BANK;
  return null;
}

export interface ItemAssetOverride {
  label: string;
  description: string;
  iconKey?: string;
  imageDataUrl: string;
}

export function buildDeckItems(
  columns: ColumnConfig[],
  defaultItemsPerLetter: number,
  overrides: Record<number, ItemAssetOverride>
): BingoItem[] {
  const result: BingoItem[] = [];
  let number = 1;

  columns.forEach((col, colIndex) => {
    const bank = resolveSafetyBankForColumn(col);
    const colCount = resolveColumnItemCount(col, defaultItemsPerLetter);
    const shortCat = col.title
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

    for (let slot = 0; slot < colCount; slot++) {
      const code = `${col.letter}-${String(number).padStart(2, '0')}`;
      const base = bank && slot < bank.length ? bank[slot] : null;
      const ov = overrides[number];

      const resolvedIconKey =
        ov && typeof ov.iconKey === 'string' && ov.iconKey.length > 0
          ? ov.iconKey
          : base
          ? base.iconKey
          : '';

      const templateFromOverride =
        ov?.iconKey && SAFETY_ICON_MAP[ov.iconKey]
          ? SAFETY_ICON_MAP[ov.iconKey]
          : null;

      const label =
        ov && ov.label.trim().length > 0
          ? ov.label
          : base
          ? base.label
          : templateFromOverride
          ? templateFromOverride.label
          : `${col.letter} Item ${slot + 1}`;

      const description =
        ov && ov.description.trim().length > 0
          ? ov.description
          : base
          ? base.description
          : templateFromOverride
          ? templateFromOverride.description
          : `Custom callout for ${col.title} item #${number}.`;

      result.push({
        number,
        colIndex,
        letter: col.letter,
        code,
        label,
        subCategory: templateFromOverride
          ? templateFromOverride.subCategory
          : base
          ? base.subCategory
          : shortCat,
        description,
        iconKey: resolvedIconKey,
        imageDataUrl: ov?.imageDataUrl || undefined,
      });

      number++;
    }
  });

  return result;
}
