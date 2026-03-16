export interface Sport {
  slug: string;
  name: string;
  category: string;
  extremity: number;
  definition: string;
  location: string;
  country: string;
  countryReason: string;
  equipment: { name: string; detail: string }[];
}

export const sports: Sport[] = [
  {
    slug: "wingsuit-flying",
    name: "Wingsuit Flying",
    category: "Aerial",
    extremity: 10,
    definition: "The discipline of gliding through the air using a specialized jumpsuit that adds surface area to the human body, enabling horizontal movement during freefall. Pilots navigate vertical terrain at speeds exceeding 160 km/h with a glide ratio of approximately 2.5:1.",
    location: "Lauterbrunnen Valley, Switzerland",
    country: "Switzerland",
    countryReason: "Vertical topography exceeding 300m drop zones and permissive regulations for BASE-launched flights.",
    equipment: [
      { name: "Wingsuit", detail: "Ram-air pressurized, 3-wing configuration" },
      { name: "Parachute Rig", detail: "BASE or skydiving-specific container system" },
      { name: "Altimeter", detail: "Audible and visual, dual-redundancy" },
      { name: "Helmet", detail: "Carbon fiber, full-face with visor" },
    ],
  },
  {
    slug: "free-solo-climbing",
    name: "Free Solo Climbing",
    category: "Alpine",
    extremity: 10,
    definition: "Ascending rock faces without ropes, harnesses, or protective equipment. The climber relies exclusively on physical strength, technique, and cognitive control. A single error at elevation results in fatality.",
    location: "Yosemite Valley, California, USA",
    country: "United States",
    countryReason: "Home to El Capitan and Half Dome — the most documented vertical granite formations for unroped ascent.",
    equipment: [
      { name: "Climbing Shoes", detail: "Aggressive downturn, Vibram XS Edge rubber" },
      { name: "Chalk Bag", detail: "Magnesium carbonate for grip enhancement" },
      { name: "Helmet", detail: "Optional — many soloists forgo for weight reduction" },
    ],
  },
  {
    slug: "big-wave-surfing",
    name: "Big Wave Surfing",
    category: "Marine",
    extremity: 9,
    definition: "Riding ocean waves exceeding 6 meters (20 feet) in face height. Practitioners are towed into position by jet skis or paddle into waves that generate forces capable of holding a human body submerged for over 60 seconds.",
    location: "Nazaré, Portugal",
    country: "Portugal",
    countryReason: "The Nazaré Canyon focuses Atlantic swells into waves exceeding 24 meters — the largest ever surfed.",
    equipment: [
      { name: "Big Wave Board", detail: "8–10 ft gun or tow board, reinforced stringer" },
      { name: "Inflatable Vest", detail: "CO₂ cartridge-activated buoyancy aid" },
      { name: "Impact Suit", detail: "Foam padding for torso and spine protection" },
      { name: "Jet Ski", detail: "Rescue and tow-in vehicle, mandatory safety protocol" },
    ],
  },
  {
    slug: "base-jumping",
    name: "BASE Jumping",
    category: "Aerial",
    extremity: 9,
    definition: "Parachuting from fixed objects: Buildings, Antennas, Spans (bridges), and Earth (cliffs). Deployments occur at altitudes between 60–600 meters with reaction windows measured in seconds. Fatality rate: approximately 1 in 2,317 jumps.",
    location: "Kjerag, Norway",
    country: "Norway",
    countryReason: "Legal jump sites with vertical cliff faces exceeding 1,000 meters and established exit-point infrastructure.",
    equipment: [
      { name: "BASE Canopy", detail: "7-cell ram-air, rapid deployment design" },
      { name: "Container", detail: "Single-parachute system, no reserve" },
      { name: "Pilot Chute", detail: "Hand-deployed, mesh construction" },
      { name: "Helmet", detail: "Full-face, impact-rated to EN 966" },
    ],
  },
  {
    slug: "ice-climbing",
    name: "Ice Climbing",
    category: "Alpine",
    extremity: 8,
    definition: "Ascending frozen waterfalls, ice-covered rock faces, and glacial formations using specialized tools. Conditions are dynamic — ice structure changes with temperature, creating unpredictable fracture patterns.",
    location: "Ouray Ice Park, Colorado, USA",
    country: "Canada",
    countryReason: "Extensive frozen waterfall systems across the Canadian Rockies and a deep competitive ice climbing culture.",
    equipment: [
      { name: "Ice Axes", detail: "Technical tools with reverse-curve picks" },
      { name: "Crampons", detail: "Mono-point front, steel construction" },
      { name: "Ice Screws", detail: "Tubular chromoly steel, 13–22cm lengths" },
      { name: "Helmet", detail: "UIAA-certified, rated for ice fall impact" },
    ],
  },
  {
    slug: "cave-diving",
    name: "Cave Diving",
    category: "Subterranean",
    extremity: 9,
    definition: "Underwater exploration of flooded cave systems where direct ascent to the surface is impossible. Navigation occurs in zero-visibility conditions through passages that may narrow to body-width. Emergency protocols are limited by overhead environments.",
    location: "Sistema Sac Actun, Mexico",
    country: "Mexico",
    countryReason: "The Yucatán Peninsula contains the world's longest underwater cave system — over 376 km of mapped passages.",
    equipment: [
      { name: "Redundant Regulators", detail: "Dual-first-stage, independent air sources" },
      { name: "Guideline Reel", detail: "Primary and safety reels, knotted at 3m intervals" },
      { name: "Dive Lights", detail: "Minimum 3: primary canister + 2 backup" },
      { name: "Sidemount BCD", detail: "Low-profile buoyancy for restriction navigation" },
    ],
  },
  {
    slug: "downhill-longboarding",
    name: "Downhill Longboarding",
    category: "Urban",
    extremity: 7,
    definition: "Descending paved roads on a longboard at speeds exceeding 100 km/h. Riders use aerodynamic tuck positions and slide techniques to control velocity through corners. Road surface quality and traffic are primary risk variables.",
    location: "Teutônia, Brazil",
    country: "Brazil",
    countryReason: "The Serra Gaúcha mountain roads provide consistent gradient and asphalt quality. Brazil hosts the largest competitive circuit.",
    equipment: [
      { name: "Downhill Deck", detail: "Drop-through, 38–42 inch, stiff flex profile" },
      { name: "Slide Gloves", detail: "Delrin pucks, Kevlar-reinforced palms" },
      { name: "Full-Face Helmet", detail: "CPSC/ASTM certified, aerodynamic shell" },
      { name: "Leathers", detail: "Full-body suit, CE-rated armor at impact zones" },
    ],
  },
  {
    slug: "highlining",
    name: "Highlining",
    category: "Alpine",
    extremity: 8,
    definition: "Walking across a tensioned webbing line suspended at significant elevation — often between cliff faces or above deep gorges. Unlike slacklining, the consequence of a fall without a leash is terminal. Cognitive load management is the primary skill.",
    location: "Verdon Gorge, France",
    country: "France",
    countryReason: "The Verdon Gorge offers 700m deep limestone walls with established anchor points and a strong highline community.",
    equipment: [
      { name: "Highline Webbing", detail: "25mm polyester, rated to 30kN minimum" },
      { name: "Leash", detail: "Dynamic, attached to harness with locking carabiner" },
      { name: "Harness", detail: "Climbing-grade, full-body preferred" },
      { name: "Anchor System", detail: "Redundant bolted anchors, equalized rigging" },
    ],
  },
  {
    slug: "whitewater-kayaking",
    name: "Whitewater Kayaking",
    category: "Marine",
    extremity: 7,
    definition: "Navigating turbulent river rapids classified from Class I (minor) to Class VI (nearly impossible). Hydraulic forces in Class V rapids can pin a kayak against rock formations with over 2,000 kg of force. Precision in reading water is non-negotiable.",
    location: "Futaleufú River, Chile",
    country: "Chile",
    countryReason: "Glacial-fed rivers in Patagonia provide consistent Class IV–V rapids with remote, high-consequence gorge sections.",
    equipment: [
      { name: "Creek Boat", detail: "High-volume, rounded hull for impact absorption" },
      { name: "Spray Skirt", detail: "Neoprene, rand-sealed cockpit closure" },
      { name: "PFD", detail: "Rescue-rated, quick-release chest harness" },
      { name: "Dry Top", detail: "GORE-TEX, latex gaskets at neck and wrists" },
    ],
  },
  {
    slug: "motocross",
    name: "Motocross",
    category: "Terrestrial",
    extremity: 7,
    definition: "Off-road motorcycle racing on closed circuits featuring jumps, berms, and varied terrain surfaces. Riders sustain impacts of up to 15G during landings. Races demand sustained cardiovascular output comparable to professional cycling.",
    location: "Lommel Circuit, Belgium",
    country: "Belgium",
    countryReason: "Deep sand tracks at Lommel define the technical standard for MXGP. Belgium has produced more world champions per capita than any nation.",
    equipment: [
      { name: "MX Bike", detail: "250cc or 450cc, 4-stroke, competition-spec suspension" },
      { name: "Helmet", detail: "ECE 22.06, MIPS-equipped, peak visor" },
      { name: "Body Armor", detail: "Chest protector, knee braces, neck brace" },
      { name: "Boots", detail: "Hinged sole, shin plate, reinforced ankle" },
    ],
  },
];
