(function () {
  "use strict";

  /* ========================================================================
     1. Data Definitions: Material Systems, Case Studies, Spec Details
     ======================================================================== */

  const MATERIAL_SYSTEMS = {
    steel: {
      id: "steel",
      code: "SYSTEM 01 · ARCHITECTURAL STEEL",
      title: "24-Gauge Matte Charcoal Standing Seam",
      subtitle: "Mechanically seamed 1.75\" double-lock panel over concealed sliding clips.",
      formOption: "24-Gauge Matte Charcoal Standing Seam",
      specs: {
        gauge: "24 GA (0.024\" / 0.61 mm) Grade 50 Structural Steel",
        profile: "1.75\" Double-Lock Mechanical Seam (16\" Spacing)",
        lifespan: "65 – 80+ Years",
        snow: "Controlled uniform snow release paired with clamp-on S-5! rail guards above entryways and terraces.",
        thermal: "Concealed stainless sliding clips flex through 90-degree daily Colorado temperature swings without panel buckling.",
        style: "Mountain-modern steel homes, stone and cedar residences, and glass-front properties."
      },
      layers: [
        "1.75\" Double-Lock 24-GA Panel (Matte PVDF Finish)",
        "Clamp-On S-5! ColorGard Snow Retention Rail (Zero Roof Holes)",
        "Stainless Steel Sliding Expansion Clips @ 16\" Spacing",
        "High-Temp Self-Adhered Ice & Water Membrane (Full Roof Deck)",
        "Continuous Thermal Insulation + 5/8\" Structural Roof Deck"
      ],
      swatches: [
        {
          id: "matte-charcoal",
          name: "Matte Charcoal PVDF",
          hex: "#262624",
          accent: "#474743",
          note: "Low-gloss Kynar 500 finish built to resist high-altitude UV fading and glare above 8,000 feet."
        },
        {
          id: "weathered-zinc",
          name: "Weathered Zinc Coat",
          hex: "#6E7271",
          accent: "#8E9391",
          note: "Soft mineral grey matte finish developed to complement concrete, stucco, and natural limestone."
        },
        {
          id: "obsidian-anodized",
          name: "Obsidian Matte Black",
          hex: "#151514",
          accent: "#363634",
          note: "Deep flat carbon-black architectural finish with minimal sunlight reflection on broad roof spans."
        },
        {
          id: "aged-bronze-mica",
          name: "Aged Bronze Mica",
          hex: "#6F5A3E",
          accent: "#9A7B4F",
          note: "Warm metallic bronze tone formulated to match cedar soffits, timber beams, and dark bronze windows."
        }
      ]
    },

    copper: {
      id: "copper",
      code: "SYSTEM 02 · EUROPEAN NATURAL COPPER",
      title: "European Natural Copper Patina",
      subtitle: "Hand-crimped 20oz solid copper with soldered valleys and bronze hardware.",
      formOption: "European Natural Copper Patina",
      specs: {
        gauge: "20 OZ / SQ FT (0.027\" / 0.69 mm) Solid C11000 Copper",
        profile: "1.5\" Hand-Crimped Double-Lock Seam + Soldered Valleys",
        lifespan: "90 – 100+ Years",
        snow: "Smooth weathering surface paired with solid cast-bronze snow guards anchored into framing.",
        thermal: "Floating stainless cleats plus hand-soldered expansion joints every 28 linear feet.",
        style: "Cherry Hills stone estates, brick Tudors, and warm Douglas fir timber residences."
      },
      layers: [
        "20oz Solid C11000 Architectural Copper Panel (Hand-Crimped Seam)",
        "50/50 Hand-Soldered Copper Eave Drip & Half-Round Gutters",
        "Rosin-Sized Slip Sheet (Quiet Rain & Thermal Movement Layer)",
        "High-Temp Self-Adhered Ice & Water Membrane",
        "Solid Douglas Fir Tongue-and-Groove Roof Decking"
      ],
      swatches: [
        {
          id: "mill-bright",
          name: "Fresh Mill-Bright Copper",
          hex: "#B86B43",
          accent: "#D48962",
          note: "Bright newly rolled copper at installation before natural Front Range air oxidation begins."
        },
        {
          id: "russet-espresso",
          name: "Russet Espresso Patina",
          hex: "#5E4232",
          accent: "#7E5B47",
          note: "Years 2 to 6 semi-arid Colorado tone maturing evenly into deep warm espresso bronze."
        },
        {
          id: "pre-oxidized-statuary",
          name: "Pre-Oxidized Statuary",
          hex: "#3F352E",
          accent: "#5D4F45",
          note: "Factory-aged dark bronze finish offering an immediate heritage look without run-off staining."
        },
        {
          id: "alpine-verdigris",
          name: "Aged Verdigris Patina",
          hex: "#5C7C70",
          accent: "#7C9E91",
          note: "Long-term green mineral patina modeled for sheltered dormer roofs and copper accents."
        }
      ]
    },

    slate: {
      id: "slate",
      code: "SYSTEM 03 · VERMONT QUARRY STONE",
      title: "Vermont Unfading Black Slate",
      subtitle: "Heavy graduated 3/8\"–1/2\" natural stone fastened with solid copper nails.",
      formOption: "Vermont Unfading Black Slate",
      specs: {
        gauge: "3/8\" – 1/2\" Heavy Graduated Split Stone (ASTM S1 Grade)",
        profile: "3.0\" Overlap Coursing · Solid Copper Nails · Copper Valleys",
        lifespan: "100+ Years",
        snow: "Textured natural stone holds mountain snowpack in place alongside staggered bronze snow guards.",
        thermal: "Vented cold-roof air space below roof decking prevents winter ice dams along eaves.",
        style: "Aspen stone lodges, European manor estates, and timber-and-masonry mountain homes."
      },
      layers: [
        "3/8\"–1/2\" Graduated Vermont Unfading Black Slate",
        "Heavy 10-GA Ring-Shank Copper Slating Nails & Bronze Snow Guards",
        "24oz Open Copper Valley Pans & Hand-Soldered Ridge Caps",
        "Heavy Saturated Felt over Full-Deck Ice & Water Barrier",
        "Vented Cold-Roof Timber Framing Assembly"
      ],
      swatches: [
        {
          id: "unfading-charcoal",
          name: "Unfading Charcoal Black",
          hex: "#242628",
          accent: "#3F4347",
          note: "Dense Vermont metamorphic stone engineered to hold its deep charcoal-black color indefinitely."
        },
        {
          id: "mottled-purple",
          name: "Mottled Slate & Plum",
          hex: "#4A4448",
          accent: "#696066",
          note: "Natural quarry stone blend combining charcoal black with muted plum mineral veining."
        },
        {
          id: "weathered-sea-green",
          name: "Weathered Sea Green",
          hex: "#56625B",
          accent: "#75847B",
          note: "Highland green quarry stone that develops subtle warm earth tones along split edges."
        },
        {
          id: "graphite-heavy-split",
          name: "Graphite Heavy Split",
          hex: "#323436",
          accent: "#515457",
          note: "Thick 1/2-inch estate stone creating deep shadow lines on steep alpine gables."
        }
      ]
    },

    cedar: {
      id: "cedar",
      code: "SYSTEM 04 · OLD-GROWTH HEARTWOOD",
      title: "Heavy-Split Western Red Cedar",
      subtitle: "Class-A fire-rated taper-sawn and split shakes over ventilated drainage mat.",
      formOption: "Heavy-Split Western Red Cedar",
      specs: {
        gauge: "3/4\" – 1.25\" Heavy-Split & Taper-Sawn Shakes (#1 Blue Label)",
        profile: "Ventilated Breather Matrix · Class-A Fire-Rated Assembly",
        lifespan: "45 – 60 Years",
        snow: "Textured shake rows slow ice sliding while ventilated underlayment channels meltwater cleanly.",
        thermal: "3/8\" 3D drainage mat circulates air under every shake to prevent cupping or moisture rot.",
        style: "Vail timber-frame homes, mountain ranch compounds, and shingle-style foothills residences."
      },
      layers: [
        "3/4\"–1.25\" Heavy-Split Western Red Cedar (Class-A Fire Treated)",
        "Interwoven Felt Courses + Solid Copper Valley Flashings",
        "3/8\" Entangled Cedar Breather Ventilation Matrix",
        "Fire-Rated Gypsum Roof Barrier + High-Temp Ice Membrane",
        "Structural Roof Sheathing with Continuous Eave-to-Ridge Venting"
      ],
      swatches: [
        {
          id: "fresh-amber",
          name: "Fresh Heartwood Amber",
          hex: "#8C5835",
          accent: "#B0764E",
          note: "Kiln-dried #1 Blue Label old-growth cedar shakes prior to high-altitude sun weathering."
        },
        {
          id: "silvered-drift",
          name: "Silvered Alpine Drift",
          hex: "#8B867E",
          accent: "#ABA59C",
          note: "Natural 3-year Colorado mountain exposure maturing into soft silver-grey driftwood."
        },
        {
          id: "shou-sugi-ban",
          name: "Charred Shou Sugi Ban",
          hex: "#22201E",
          accent: "#443F3A",
          note: "Wire-brushed charred wood surface paired with Class-A mineral fire-retardant protection."
        },
        {
          id: "oiled-umber",
          name: "Oiled Cedar Umber",
          hex: "#5C3C26",
          accent: "#7D5438",
          note: "Penetrating UV-blocking oil treatment preserving warm russet grain depth on sheltered slopes."
        }
      ]
    }
  };

  const CASE_STUDIES = [
    {
      id: "boulder-pavilion",
      indexLabel: "PROJECT 01 OF 03",
      location: "CHAUTAUQUA RIDGE · BOULDER, CO",
      title: "Boulder Foothills Steel Pavilion",
      subtitle: "24-Gauge Matte Charcoal Standing Seam over Cantilevered Steel & Cedar",
      materialOption: "24-Gauge Matte Charcoal Standing Seam",
      photo: "images/hero-colorado-metal.jpg",
      photoAlt: "Boulder Foothills mountain-modern home at twilight with matte charcoal standing seam metal roof",
      sqft: "6,420 SQ FT",
      pitch: "2.5:12 Low-Slope & 6:12 Clerestory",
      structure: "Wide-Flange Steel Framing + Acoustic Deck + Continuous Insulation",
      windSnow: "145 MPH Uplift Rating / 85 PSF Snow-Retention Array",
      timeline: "14 Weeks (Shop Fabrication + On-Site Roll-Forming)",
      elevation: "6,140 FT ASL",
      notes: "Worked directly with the Boulder project architect and steel fabricator from early design to hide all perimeter fasteners. Every 16-inch standing seam rib lines up cleanly with interior western cedar soffit joints and steel window mullions, while 20oz copper drainage troughs stay completely concealed behind dark steel fascia.",
      highlights: [
        "Continuous single-piece 54-foot panels roll-formed on site with zero horizontal seams",
        "Dual-row clamp-on S-5! ColorGard snow retention protecting south glass patios",
        "Concealed heat-traced collector scuppers welded cleanly into steel edge framing",
        "Shop-fitted chimney saddle crickets with zero exposed caulked joints"
      ],
      renderSvg: function () {
        return `
          <svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Boulder Foothills Steel Pavilion architectural elevation">
            <rect width="600" height="220" fill="#E6E2DA"/>
            <rect x="14" y="14" width="572" height="192" stroke="rgba(17,17,16,0.2)" stroke-width="1"/>
            <line x1="28" y1="184" x2="572" y2="184" stroke="#111110" stroke-width="1.2"/>
            <rect x="108" y="106" width="256" height="78" fill="#FAF9F6" stroke="#111110" stroke-width="1.2"/>
            <rect x="364" y="82" width="136" height="102" fill="#FAF9F6" stroke="#111110" stroke-width="1.2"/>
            <polygon points="56,94 386,70 386,82 56,106" fill="#262624" stroke="#111110" stroke-width="1.4"/>
            <polygon points="322,72 532,48 532,60 322,84" fill="#111110" stroke="#111110" stroke-width="1.4"/>
            <line x1="68" y1="88" x2="378" y2="65" stroke="#9A7B4F" stroke-width="2"/>
            <text x="28" y="36" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10">ROOF PLAN 01 // BOULDER FOOTHILLS PAVILION // 6,420 SQ FT</text>
          </svg>`;
      }
    },
    {
      id: "cherry-hills-copper",
      indexLabel: "PROJECT 02 OF 03",
      location: "CHERRY HILLS VILLAGE · DENVER, CO",
      title: "Cherry Hills Copper & Slate Estate",
      subtitle: "Hand-Soldered 20oz C11000 Copper & Graduated Black Slate Valleys",
      materialOption: "European Natural Copper Patina",
      photo: "images/service-copper-slate.jpg",
      photoAlt: "Standing seam European copper roof intersecting natural black slate through soldered copper valley",
      sqft: "9,850 SQ FT",
      pitch: "8:12 Main Gables · 12:12 Dormers · 3:12 Porch Decks",
      structure: "2x6 Douglas Fir T&G Decking + High-Temp Ice Barrier + Rosin Slip Sheet",
      windSnow: "125 MPH Uplift / Soldered Expansion Joints Every 28 Feet",
      timeline: "22 Weeks (Custom Valley Soldering & Graduated Slate Coursing)",
      elevation: "5,410 FT ASL",
      notes: "Partnered with a Denver custom estate builder and architect to combine 20oz hand-crimped copper dormer roofs with 1/2-inch graduated Vermont unfading black slate gables. Open hand-soldered copper valleys with raised splash ribs channel heavy spring snowmelt smoothly into 7-inch half-round copper gutters on bronze brackets.",
      highlights: [
        "Open 24oz soldered copper valley pans joining standing seam wings to slate gables",
        "Custom-formed copper collector boxes and 7-inch half-round bronze brackets",
        "Flat-lock soldered copper porch roofs tied cleanly into limestone walls",
        "Two-row cast-bronze snow guards pinned directly into solid roof rafters"
      ],
      renderSvg: function () {
        return `
          <svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cherry Hills Copper and Slate Estate architectural elevation">
            <rect width="600" height="220" fill="#E6E2DA"/>
            <rect x="14" y="14" width="572" height="192" stroke="rgba(17,17,16,0.2)" stroke-width="1"/>
            <line x1="28" y1="184" x2="572" y2="184" stroke="#111110" stroke-width="1.2"/>
            <rect x="88" y="108" width="424" height="76" fill="#FAF9F6" stroke="#111110" stroke-width="1.2"/>
            <polygon points="68,108 212,50 356,108" fill="#B86B43" stroke="#111110" stroke-width="1.4"/>
            <polygon points="274,108 410,56 534,108" fill="#242628" stroke="#111110" stroke-width="1.4"/>
            <line x1="68" y1="112" x2="534" y2="112" stroke="#9A7B4F" stroke-width="2"/>
            <text x="28" y="36" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10">ROOF PLAN 02 // CHERRY HILLS COPPER &amp; SLATE // 9,850 SQ FT</text>
          </svg>`;
      }
    },
    {
      id: "vail-slate-lodge",
      indexLabel: "PROJECT 03 OF 03",
      location: "ASPEN / VAIL CORRIDOR · CO",
      title: "Aspen Bronze Timber Lodge",
      subtitle: "24-Gauge Aged Bronze Standing Seam, Cold-Roof Framing &amp; Snow Guards",
      materialOption: "24-Gauge Matte Charcoal Standing Seam",
      photo: "images/gallery-estate-roof.jpg",
      photoAlt: "Aspen luxury stone and timber lodge with bronze standing seam metal roof and snow guards",
      sqft: "11,200 SQ FT",
      pitch: "9:12 Alpine Gables · 14:12 Entry Porte-Cochere",
      structure: "Heavy Timber Glulam Trusses + Dual Vented Cold-Roof Assembly",
      windSnow: "135 MPH Gust / 115 PSF Ground Snow Load with ColorGard Rail Arrays",
      timeline: "26 Weeks (High-Altitude Metal Fabrication &amp; Cold-Roof Framing)",
      elevation: "8,320 FT ASL",
      notes: "Coordinated early with the structural engineer and Roaring Fork builder to frame a continuous vented cold-roof cavity that prevents eave ice dams at 8,320 feet. Continuous Aged Bronze 24-gauge panels are anchored with stainless sliding clips and fitted with multi-row clamp-on ColorGard snow rails above walkways and driveway courts.",
      highlights: [
        "Aged Bronze Kynar 500 24-GA panels custom-matched to architectural timber stain",
        "Continuous soffit-to-ridge vented cold-roof design eliminating eave ice buildup",
        "Multi-tier S-5! ColorGard snow retention rated to 115 PSF mountain drift load",
        "Custom hand-folded bronze chimney crickets and concealed drainage scuppers"
      ],
      renderSvg: function () {
        return `
          <svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aspen Bronze Timber Lodge architectural elevation">
            <rect width="600" height="220" fill="#E6E2DA"/>
            <rect x="14" y="14" width="572" height="192" stroke="rgba(17,17,16,0.2)" stroke-width="1"/>
            <line x1="28" y1="184" x2="572" y2="184" stroke="#111110" stroke-width="1.2"/>
            <rect x="86" y="114" width="428" height="70" fill="#FAF9F6" stroke="#111110" stroke-width="1.2"/>
            <polygon points="62,114 212,44 362,114" fill="#6F5A3E" stroke="#111110" stroke-width="1.4"/>
            <polygon points="300,114 428,54 538,114" fill="#5E4C35" stroke="#111110" stroke-width="1.4"/>
            <line x1="78" y1="104" x2="346" y2="104" stroke="#111110" stroke-width="2.2"/>
            <text x="28" y="36" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10">ROOF PLAN 03 // ASPEN BRONZE TIMBER LODGE // 11,200 SQ FT</text>
          </svg>`;
      }
    }
  ];

  const CSI_DETAILS = {
    "07-41-13": {
      code: "ROOFING SPECIFICATION 01 // METAL PANELS",
      title: "Concealed-Clip Mechanically Seamed Structural Panel",
      summary: "Full-length site-rolled 24-gauge Grade 50 steel or architectural zinc panels double-locked to a 180-degree seam over full-deck high-temperature ice and water shield.",
      materialOption: "24-Gauge Matte Charcoal Standing Seam",
      specs: [
        { label: "PANEL PROFILE", value: "1.75\" Tall × 16\" Wide Double-Lock" },
        { label: "WIND UPLIFT", value: "ASTM E1592 / UL 580 Class 90" },
        { label: "COATING FINISH", value: "70% PVDF Kynar 500 Low-Gloss" },
        { label: "CLIP SPACING", value: "Stainless Floating @ 16\"–24\" O.C." }
      ],
      copyText: "Blackstone Metal Panel Spec: 24-GA Grade 50 steel, 1.75\" double-lock standing seam at 16\" spacing, concealed stainless sliding clips over full-deck high-temp membrane, wind uplift tested to 140+ mph.",
      renderSvg: function () {
        return `
          <svg viewBox="0 0 460 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Standing seam perimeter eave flashing detail">
            <rect width="460" height="220" fill="#111110"/>
            <line x1="20" y1="168" x2="440" y2="168" stroke="rgba(250,249,246,0.22)" stroke-width="1"/>
            <rect x="40" y="138" width="320" height="20" fill="#2B2A27" stroke="#FAF9F6" stroke-width="1"/>
            <path d="M 358 138 L 378 138 L 378 182 L 366 174" stroke="#9A7B4F" stroke-width="1.8"/>
            <path d="M 40 128 L 374 128 L 374 138" stroke="#FAF9F6" stroke-width="1.8"/>
            <path d="M 180 128 L 180 78 L 194 78 L 194 94 L 186 94 L 186 128" stroke="#FAF9F6" stroke-width="1.8" fill="rgba(154,123,79,0.2)"/>
            <path d="M 176 136 L 176 92 L 183 92" stroke="#9A7B4F" stroke-width="1.5"/>
            <line x1="172" y1="136" x2="172" y2="156" stroke="#9A7B4F" stroke-width="1.5" stroke-dasharray="2 2"/>
            <text x="24" y="30" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="9.5">DETAIL 01 // CONCEALED EAVE HEM &amp; DOUBLE-LOCK SEAM</text>
            <text x="212" y="88" fill="#FAF9F6" font-family="IBM Plex Mono, monospace" font-size="8.5">1.75" SEAM + STAINLESS CLIP</text>
            <text x="282" y="196" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="8.5">24-GA CONTINUOUS CLEAT</text>
          </svg>`;
      }
    },
    "07-31-26": {
      code: "ROOFING SPECIFICATION 02 // NATURAL SLATE",
      title: "Graduated Natural Stone Slate & Cold-Roof Assembly",
      summary: "ASTM S1 Vermont unfading slate laid with 3-inch minimum overlap, solid copper slating nails, and vented cold-roof framing to prevent eave ice accumulation.",
      materialOption: "Vermont Unfading Black Slate",
      specs: [
        { label: "STONE GRADE", value: "ASTM S1 (100+ Year Quarry Slate)" },
        { label: "HEADLAP", value: "3.0\" Standard / 4.0\" High Alpine" },
        { label: "NAIL HARDWARE", value: "10-GA Solid Copper Slating Nails" },
        { label: "VALLEYS", value: "24oz Open Copper w/ Soldered Ribs" }
      ],
      copyText: "Blackstone Natural Slate Spec: Graduated 3/8\"–1/2\" Vermont Unfading Black Slate (ASTM S1), 3.0\" minimum headlap, two 10-GA solid copper slating nails per stone over heavy felt and high-temp ice membrane.",
      renderSvg: function () {
        return `
          <svg viewBox="0 0 460 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graduated natural slate coursing detail">
            <rect width="460" height="220" fill="#111110"/>
            <path d="M 48 164 L 388 76 L 396 96 L 56 184 Z" fill="#2B2A27" stroke="rgba(250,249,246,0.4)" stroke-width="1"/>
            <path d="M 60 156 L 195 121 L 198 131 L 63 166 Z" fill="#323436" stroke="#FAF9F6" stroke-width="1.2"/>
            <path d="M 135 128 L 275 92 L 278 102 L 138 138 Z" fill="#242628" stroke="#FAF9F6" stroke-width="1.2"/>
            <path d="M 215 99 L 365 60 L 368 70 L 218 109 Z" fill="#323436" stroke="#FAF9F6" stroke-width="1.2"/>
            <line x1="176" y1="112" x2="184" y2="144" stroke="#9A7B4F" stroke-width="2"/>
            <line x1="172" y1="112" x2="180" y2="112" stroke="#9A7B4F" stroke-width="2"/>
            <text x="24" y="30" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="9.5">DETAIL 02 // 3.0" OVERLAP GRADUATED SLATE</text>
            <text x="200" y="160" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="8.5">10-GA COPPER SLATING NAIL</text>
            <text x="24" y="198" fill="#FAF9F6" font-family="IBM Plex Mono, monospace" font-size="8.5">VENTED COLD-ROOF AIR CAVITY BELOW DECK</text>
          </svg>`;
      }
    },
    "07-71-23": {
      code: "ROOFING SPECIFICATION 03 // COPPER RAINWARE",
      title: "Custom Soldered 20oz Copper Gutters & Scuppers",
      summary: "CNC-folded architectural box gutters, half-round heavy copper troughs, and riveted/soldered collector boxes built for heavy mountain snowmelt.",
      materialOption: "European Natural Copper Patina",
      specs: [
        { label: "COPPER WEIGHT", value: "20oz / 24oz Cold-Rolled Copper" },
        { label: "JOINERY", value: "Riveted & 50/50 Hand-Soldered" },
        { label: "HANGERS", value: "Cast Bronze / Brass @ 24\" Spacing" },
        { label: "FREEZE GUARD", value: "Heat-Trace Cable Channel Ready" }
      ],
      copyText: "Blackstone Copper Rainware Spec: 20oz cold-rolled copper custom gutters and concealed scupper liners; all corners double-locked, stainless riveted, and 50/50 soldered with expansion joints every 28 LF.",
      renderSvg: function () {
        return `
          <svg viewBox="0 0 460 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Custom copper scupper and gutter detail">
            <rect width="460" height="220" fill="#111110"/>
            <rect x="64" y="64" width="160" height="122" fill="#2B2A27" stroke="rgba(250,249,246,0.35)" stroke-width="1"/>
            <path d="M 150 64 L 224 64 L 224 108 L 328 108 L 328 60 L 342 60" stroke="#B86B43" stroke-width="2.2"/>
            <path d="M 224 108 L 224 122 L 336 122 L 336 56" stroke="#9A7B4F" stroke-width="1.2" stroke-dasharray="3 3"/>
            <rect x="262" y="108" width="26" height="78" fill="rgba(184,107,67,0.18)" stroke="#B86B43" stroke-width="1.6"/>
            <text x="24" y="30" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="9.5">DETAIL 03 // CONCEALED 20OZ COPPER LINER</text>
            <text x="298" y="152" fill="#FAF9F6" font-family="IBM Plex Mono, monospace" font-size="8.5">SOLDERED DROP + HEAT TRACE</text>
          </svg>`;
      }
    },
    "07-72-53": {
      code: "ROOFING SPECIFICATION 04 // SNOW GUARDS",
      title: "Engineered Snow Retention & Clamp Array",
      summary: "Slope-calculated snow drift retention utilizing zero-penetration S-5! clamps on metal seams and cast-bronze pads on stone slate.",
      materialOption: "24-Gauge Matte Charcoal Standing Seam",
      specs: [
        { label: "DESIGN LOAD", value: "Site-Calibrated 65–115 PSF Drift" },
        { label: "ATTACHMENT", value: "Clamp-On (Zero Roof Holes)" },
        { label: "SLATE OPTION", value: "Cast-Bronze Pin-Mounted Pads" },
        { label: "COLOR MATCH", value: "Color-Matched Metal Accent Strip" }
      ],
      copyText: "Blackstone Snow Retention Spec: Continuous clamp-on S-5! ColorGard rail assembly with stainless oval-point setscrews torqued to 150 in-lbs; spacing calculated per ground snow load and roof pitch.",
      renderSvg: function () {
        return `
          <svg viewBox="0 0 460 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clamp-on snow guard rail detail">
            <rect width="460" height="220" fill="#111110"/>
            <line x1="48" y1="158" x2="412" y2="158" stroke="#FAF9F6" stroke-width="1.6"/>
            <path d="M 218 158 L 218 102 L 234 102 L 234 158" fill="#2B2A27" stroke="#FAF9F6" stroke-width="1.6"/>
            <rect x="200" y="78" width="52" height="44" fill="rgba(154,123,79,0.2)" stroke="#9A7B4F" stroke-width="1.8"/>
            <line x1="252" y1="100" x2="274" y2="100" stroke="#FAF9F6" stroke-width="2"/>
            <rect x="110" y="64" width="90" height="24" fill="#262624" stroke="#FAF9F6" stroke-width="1.5"/>
            <text x="24" y="30" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="9.5">DETAIL 04 // CLAMP-ON SNOW GUARD BAR</text>
            <text x="282" y="104" fill="#FAF9F6" font-family="IBM Plex Mono, monospace" font-size="8.5">150 IN-LB TORQUE SETSCREW</text>
            <text x="110" y="188" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="8.5">ZERO DECK PENETRATION // COLOR-MATCHED RAIL</text>
          </svg>`;
      }
    }
  };

  /* ========================================================================
     2. Material Cross-Section Dynamic SVG Generator
     ======================================================================== */

  function buildCrossSectionSvg(systemId, swatch) {
    const color = swatch.hex;
    const accent = swatch.accent;
    const commonDefs = `
      <defs>
        <pattern id="cs-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,17,16,0.06)" stroke-width="0.75"/>
        </pattern>
        <pattern id="cs-insul" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="rgba(17,17,16,0.18)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="680" height="340" fill="#E6E2DA"/>
      <rect x="12" y="12" width="656" height="316" fill="url(#cs-grid)" stroke="rgba(17,17,16,0.22)" stroke-width="1"/>
    `;

    if (systemId === "steel") {
      return `${commonDefs}
        <rect x="64" y="256" width="552" height="32" fill="#D4CFC4" stroke="#111110" stroke-width="1.2"/>
        <rect x="64" y="206" width="552" height="50" fill="url(#cs-insul)" stroke="#111110" stroke-width="1.2"/>
        <rect x="64" y="198" width="552" height="8" fill="#111110"/>
        <path d="M 192 198 L 192 136 L 204 136" stroke="#9A7B4F" stroke-width="2.2"/>
        <path d="M 432 198 L 432 136 L 444 136" stroke="#9A7B4F" stroke-width="2.2"/>
        <path d="M 64 190 L 188 190 L 188 124 L 208 124 L 208 144 L 198 144 L 198 190 L 428 190 L 428 124 L 448 124 L 448 144 L 438 144 L 438 190 L 616 190 L 616 197 L 64 197 Z" fill="${color}" stroke="#111110" stroke-width="1.5"/>
        <line x1="68" y1="192" x2="612" y2="192" stroke="${accent}" stroke-width="1.2"/>
        <rect x="422" y="96" width="32" height="34" fill="rgba(154,123,79,0.28)" stroke="#111110" stroke-width="1.3"/>
        <rect x="454" y="90" width="66" height="18" fill="${color}" stroke="#111110" stroke-width="1.3"/>
        <circle cx="198" cy="110" r="10" fill="#FAF9F6" stroke="#111110" stroke-width="1.2"/>
        <text x="195" y="114" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10">1</text>
        <text x="218" y="114" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">1.75" DOUBLE-LOCK SEAM (${swatch.name.toUpperCase()})</text>
        <text x="458" y="78" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">2 // S-5! SNOW RAIL CLAMP</text>
        <text x="82" y="235" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">CONTINUOUS THERMAL BREAK + 5/8" STRUCTURAL DECK</text>
        <text x="26" y="34" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="500">CROSS-SECTION // STANDING SEAM STEEL ASSEMBLY</text>
      `;
    }

    if (systemId === "copper") {
      return `${commonDefs}
        <rect x="64" y="242" width="480" height="36" fill="#D5C8B5" stroke="#111110" stroke-width="1.2"/>
        <rect x="64" y="226" width="480" height="16" fill="#2B2A27" stroke="#111110" stroke-width="1"/>
        <line x1="64" y1="221" x2="544" y2="221" stroke="#9A7B4F" stroke-width="2" stroke-dasharray="4 2"/>
        <path d="M 64 214 L 220 214 L 220 150 L 236 150 L 236 168 L 228 168 L 228 214 L 544 214 L 558 238 L 544 246" fill="${color}" stroke="#111110" stroke-width="1.5"/>
        <line x1="68" y1="216" x2="540" y2="216" stroke="${accent}" stroke-width="1.3"/>
        <path d="M 526 244 C 526 286, 594 286, 594 244" fill="${color}" fill-opacity="0.35" stroke="${color}" stroke-width="3"/>
        <path d="M 524 244 C 524 288, 596 288, 596 244" fill="none" stroke="#111110" stroke-width="1.2"/>
        <path d="M 224 221 L 224 162" stroke="#FAF9F6" stroke-width="1.5"/>
        <text x="26" y="34" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="500">CROSS-SECTION // 20OZ ARCHITECTURAL COPPER</text>
        <text x="252" y="160" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">1.5" HAND-CRIMPED COPPER SEAM (${swatch.name.toUpperCase()})</text>
        <text x="80" y="264" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">DOUGLAS FIR DECK + ROSIN SLIP SHEET</text>
        <text x="456" y="306" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">7" HALF-ROUND COPPER GUTTER</text>
      `;
    }

    if (systemId === "slate") {
      return `${commonDefs}
        <polygon points="74,274 584,148 594,186 84,312" fill="#D5C8B5" stroke="#111110" stroke-width="1.2"/>
        <polygon points="72,264 582,138 584,148 74,274" fill="#111110"/>
        <polygon points="76,246 248,204 252,218 80,260" fill="${color}" stroke="#111110" stroke-width="1.4"/>
        <line x1="84" y1="252" x2="246" y2="212" stroke="${accent}" stroke-width="1.2"/>
        <polygon points="184,206 364,162 368,176 188,220" fill="${color}" stroke="#111110" stroke-width="1.4"/>
        <line x1="192" y1="212" x2="362" y2="170" stroke="${accent}" stroke-width="1.2"/>
        <polygon points="296,166 486,120 490,134 300,180" fill="${color}" stroke="#111110" stroke-width="1.4"/>
        <line x1="304" y1="172" x2="484" y2="128" stroke="${accent}" stroke-width="1.2"/>
        <polygon points="414,126 592,82 596,96 418,140" fill="${color}" stroke="#111110" stroke-width="1.4"/>
        <line x1="230" y1="184" x2="238" y2="222" stroke="#9A7B4F" stroke-width="2.2"/>
        <path d="M 154 224 L 166 224 L 166 204" stroke="#9A7B4F" stroke-width="2.5"/>
        <text x="26" y="34" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="500">CROSS-SECTION // GRADUATED VERMONT SLATE</text>
        <text x="90" y="106" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">3/8"–1/2" STONE COURSING (${swatch.name.toUpperCase()})</text>
        <text x="90" y="122" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="9.5">3.0" OVERLAP + SOLID COPPER SLATING NAILS</text>
        <text x="330" y="294" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">VENTED COLD-ROOF TIMBER DECK</text>
      `;
    }

    return `${commonDefs}
      <polygon points="72,276 588,154 598,192 82,314" fill="#D5C8B5" stroke="#111110" stroke-width="1.2"/>
      <polygon points="70,264 586,142 588,154 72,276" fill="#FAF9F6" stroke="#111110" stroke-width="1.1"/>
      <path d="M 70 256 Q 90 246 110 252 T 150 242 T 190 232 T 230 222 T 270 212 T 310 202 T 350 192 T 390 182 T 430 172 T 470 162 T 510 152 T 550 142 T 586 134" stroke="#9A7B4F" stroke-width="2" fill="none"/>
      <polygon points="78,244 252,198 254,205 82,256" fill="${color}" stroke="#111110" stroke-width="1.3"/>
      <polygon points="186,204 370,156 372,163 190,216" fill="${color}" stroke="#111110" stroke-width="1.3"/>
      <polygon points="300,164 494,114 496,121 304,176" fill="${color}" stroke="#111110" stroke-width="1.3"/>
      <polygon points="418,124 596,78 598,85 422,136" fill="${color}" stroke="#111110" stroke-width="1.3"/>
      <line x1="168" y1="220" x2="250" y2="198" stroke="#111110" stroke-width="2"/>
      <line x1="280" y1="180" x2="368" y2="156" stroke="#111110" stroke-width="2"/>
      <text x="26" y="34" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="500">CROSS-SECTION // HEAVY-SPLIT CEDAR (CLASS A)</text>
      <text x="86" y="102" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">3/4"–1.25" SPLIT SHAKES (${swatch.name.toUpperCase()})</text>
      <text x="86" y="118" fill="#9A7B4F" font-family="IBM Plex Mono, monospace" font-size="9.5">3/8" BREATHER DRAINAGE MAT + CLASS-A FIRE BARRIER</text>
      <text x="320" y="294" fill="#111110" font-family="IBM Plex Mono, monospace" font-size="9.5">INTERWOVEN FELT COURSES</text>
    `;
  }

  /* ========================================================================
     3. DOM References & State
     ======================================================================== */

  let activeMaterialId = "steel";
  let activeSwatchIndex = 0;
  let activeProjectIndex = 0;
  let activeCsiId = "07-41-13";
  let lastFocusedBeforeModal = null;

  const els = {
    mobileToggle: document.getElementById("mobile-menu-toggle"),
    mobileDrawer: document.getElementById("mobile-nav-drawer"),
    mobileClose: document.getElementById("mobile-nav-close"),
    mobileLinks: document.querySelectorAll(".mobile-nav-link"),

    // Hero Quick Form
    heroQuickForm: document.getElementById("hero-quick-form"),
    heroQuickError: document.getElementById("hero-quick-error"),
    heroQuickConfirm: document.getElementById("hero-quick-confirm"),
    hqType: document.getElementById("hq-type"),
    hqSystem: document.getElementById("hq-system"),
    hqCity: document.getElementById("hq-city"),
    hqName: document.getElementById("hq-name"),
    hqContact: document.getElementById("hq-contact"),
    hqConfirmText: document.getElementById("hq-confirm-text"),
    hqResetBtn: document.getElementById("hq-reset-btn"),

    // Service Prefill Links
    servicePrefillLinks: document.querySelectorAll("[data-prefill-material]"),

    // Material Studio
    materialTabs: document.querySelectorAll("[data-material-id]"),
    swatchList: document.getElementById("swatch-list"),
    materialDiagram: document.getElementById("material-diagram"),
    materialCode: document.getElementById("material-code"),
    materialTitle: document.getElementById("material-title"),
    materialSubtitle: document.getElementById("material-subtitle"),
    swatchName: document.getElementById("material-swatch-name"),
    swatchHex: document.getElementById("material-swatch-hex"),
    swatchNote: document.getElementById("material-swatch-note"),
    specGauge: document.getElementById("spec-gauge"),
    specProfile: document.getElementById("spec-profile"),
    specLifespan: document.getElementById("spec-lifespan"),
    specSnow: document.getElementById("spec-snow"),
    specThermal: document.getElementById("spec-thermal"),
    specStyle: document.getElementById("spec-style"),
    layersList: document.getElementById("material-layers-list"),
    materialSpecCta: document.getElementById("material-spec-cta"),

    // Case Study Modal
    studyOpenBtns: document.querySelectorAll(".study-open-btn"),
    studyPhotos: document.querySelectorAll("[data-open-project]"),
    dossierModal: document.getElementById("dossier-modal"),
    dossierBackdrop: document.getElementById("dossier-backdrop"),
    dossierDialog: document.querySelector(".dossier-dialog"),
    dossierClose: document.getElementById("dossier-close"),
    dossierPrev: document.getElementById("dossier-prev"),
    dossierNext: document.getElementById("dossier-next"),
    dossierIndex: document.getElementById("dossier-index"),
    dossierLocation: document.getElementById("dossier-location"),
    dossierTitle: document.getElementById("dossier-title"),
    dossierSubtitle: document.getElementById("dossier-subtitle"),
    dossierPhotoWrap: document.getElementById("dossier-photo-wrap"),
    dossierSvgWrap: document.getElementById("dossier-svg-wrap"),
    dossierSqft: document.getElementById("dossier-sqft"),
    dossierPitch: document.getElementById("dossier-pitch"),
    dossierStructure: document.getElementById("dossier-structure"),
    dossierWindSnow: document.getElementById("dossier-wind-snow"),
    dossierTimeline: document.getElementById("dossier-timeline"),
    dossierElevation: document.getElementById("dossier-elevation"),
    dossierNotes: document.getElementById("dossier-notes"),
    dossierHighlights: document.getElementById("dossier-highlights"),
    dossierConsultCta: document.getElementById("dossier-consult-cta"),

    // Spec Workbench
    csiTabs: document.querySelectorAll("[data-csi-id]"),
    csiCode: document.getElementById("csi-code"),
    csiTitle: document.getElementById("csi-title"),
    csiSummary: document.getElementById("csi-summary"),
    csiSpecsGrid: document.getElementById("csi-specs-grid"),
    csiSvgWrap: document.getElementById("csi-svg-wrap"),
    csiCopyBtn: document.getElementById("csi-copy-btn"),
    csiCopyStatus: document.getElementById("csi-copy-status"),
    architectDeskCta: document.getElementById("architect-desk-cta"),

    // Main Consultation Form
    consultForm: document.getElementById("consultation-form"),
    consultConfirm: document.getElementById("consultation-confirmation"),
    errorSummary: document.getElementById("form-error-summary"),
    inputMaterial: document.getElementById("input-material"),
    inputTimeline: document.getElementById("input-timeline"),
    inputCorridor: document.getElementById("input-corridor"),
    inputDate: document.getElementById("input-date"),
    inputName: document.getElementById("input-name"),
    inputFirm: document.getElementById("input-firm"),
    inputEmail: document.getElementById("input-email"),
    inputPhone: document.getElementById("input-phone"),
    inputNotes: document.getElementById("input-notes"),
    confirmRef: document.getElementById("confirm-ref"),
    confirmSummaryList: document.getElementById("confirm-summary-list"),
    confirmResetBtn: document.getElementById("confirm-reset-btn"),

    // FAQ Accordion
    faqTriggers: document.querySelectorAll(".faq-trigger")
  };

  /* ========================================================================
     4. Mobile Navigation Drawer
     ======================================================================== */

  function openMobileDrawer() {
    if (!els.mobileDrawer) return;
    els.mobileDrawer.hidden = false;
    document.body.classList.add("drawer-open");
    if (els.mobileToggle) els.mobileToggle.setAttribute("aria-expanded", "true");
    if (els.mobileClose) els.mobileClose.focus();
  }

  function closeMobileDrawer(restoreFocus) {
    if (!els.mobileDrawer || els.mobileDrawer.hidden) return;
    els.mobileDrawer.hidden = true;
    document.body.classList.remove("drawer-open");
    if (els.mobileToggle) {
      els.mobileToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) els.mobileToggle.focus();
    }
  }

  if (els.mobileToggle) {
    els.mobileToggle.addEventListener("click", openMobileDrawer);
  }
  if (els.mobileClose) {
    els.mobileClose.addEventListener("click", function () {
      closeMobileDrawer(true);
    });
  }
  els.mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMobileDrawer(false);
    });
  });

  /* ========================================================================
     5. Hero Embedded Quick Roof Assessment Form
     ======================================================================== */

  function clearHeroQuickErrors() {
    if (els.heroQuickError) {
      els.heroQuickError.hidden = true;
      els.heroQuickError.textContent = "";
    }
    if (els.hqName) els.hqName.classList.remove("is-invalid");
    if (els.hqContact) els.hqContact.classList.remove("is-invalid");
  }

  [els.hqName, els.hqContact].forEach(function (field) {
    if (!field) return;
    field.addEventListener("input", function () {
      field.classList.remove("is-invalid");
      if (els.heroQuickError && !els.heroQuickError.hidden) {
        els.heroQuickError.hidden = true;
      }
    });
  });

  if (els.heroQuickForm) {
    els.heroQuickForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearHeroQuickErrors();

      const nameVal = els.hqName ? els.hqName.value.trim() : "";
      const contactVal = els.hqContact ? els.hqContact.value.trim() : "";
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
      const looksLikePhone = contactVal.replace(/\D/g, "").length >= 7;

      const nameOk = nameVal.length >= 2;
      const contactOk = looksLikeEmail || looksLikePhone;

      if (!nameOk || !contactOk) {
        if (!nameOk && els.hqName) els.hqName.classList.add("is-invalid");
        if (!contactOk && els.hqContact) els.hqContact.classList.add("is-invalid");

        if (els.heroQuickError) {
          els.heroQuickError.textContent = !nameOk
            ? "Please enter your name and a phone number or email address."
            : "Please enter a valid 10-digit phone number or email address.";
          els.heroQuickError.hidden = false;
        }

        const firstBad = !nameOk ? els.hqName : els.hqContact;
        if (firstBad) firstBad.focus();
        return;
      }

      const ref = "BS-2026-" + Math.floor(1000 + Math.random() * 9000);
      if (els.hqConfirmText) {
        els.hqConfirmText.textContent =
          "Reference " + ref + " saved for " + nameVal + " (" +
          els.hqCity.value + " · " + els.hqSystem.value + "). " +
          "A senior Blackstone estimator will contact you at " + contactVal + " within one business day.";
      }

      els.heroQuickForm.hidden = true;
      if (els.heroQuickConfirm) els.heroQuickConfirm.hidden = false;
    });
  }

  if (els.hqResetBtn) {
    els.hqResetBtn.addEventListener("click", function () {
      clearHeroQuickErrors();
      if (els.heroQuickConfirm) els.heroQuickConfirm.hidden = true;
      if (els.heroQuickForm) els.heroQuickForm.hidden = false;
      if (els.hqName) els.hqName.focus();
    });
  }

  /* ========================================================================
     6. Service Card Material Prefill Links
     ======================================================================== */

  els.servicePrefillLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const mat = link.getAttribute("data-prefill-material");
      prefillConsultation({ materialOption: mat });
    });
  });

  /* ========================================================================
     7. Material & Patina Studio Rendering
     ======================================================================== */

  function renderMaterialStudio(systemId, swatchIndex) {
    const system = MATERIAL_SYSTEMS[systemId];
    if (!system) return;

    activeMaterialId = systemId;
    activeSwatchIndex = Math.max(0, Math.min(swatchIndex, system.swatches.length - 1));
    const swatch = system.swatches[activeSwatchIndex];

    els.materialTabs.forEach(function (tab) {
      const isSelected = tab.getAttribute("data-material-id") === systemId;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    els.materialCode.textContent = system.code;
    els.materialTitle.textContent = system.title;
    els.materialSubtitle.textContent = system.subtitle;
    els.specGauge.textContent = system.specs.gauge;
    els.specProfile.textContent = system.specs.profile;
    els.specLifespan.textContent = system.specs.lifespan;
    els.specSnow.textContent = system.specs.snow;
    els.specThermal.textContent = system.specs.thermal;
    els.specStyle.textContent = system.specs.style;

    els.swatchList.innerHTML = "";
    system.swatches.forEach(function (item, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (idx === activeSwatchIndex ? " is-active" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(idx === activeSwatchIndex));

      const chip = document.createElement("span");
      chip.className = "swatch-chip";
      chip.style.backgroundColor = item.hex;

      const label = document.createElement("span");
      label.className = "swatch-btn__label";
      label.textContent = item.name;

      btn.appendChild(chip);
      btn.appendChild(label);

      btn.addEventListener("click", function () {
        renderMaterialStudio(systemId, idx);
      });

      els.swatchList.appendChild(btn);
    });

    els.swatchName.textContent = swatch.name;
    els.swatchHex.textContent = swatch.hex;
    els.swatchNote.textContent = swatch.note;

    els.layersList.innerHTML = "";
    system.layers.forEach(function (layerText, idx) {
      const li = document.createElement("li");
      li.className = "layer-item";

      const num = document.createElement("span");
      num.className = "layer-item__num";
      num.textContent = "0" + (idx + 1);

      const text = document.createElement("span");
      text.textContent = layerText;

      li.appendChild(num);
      li.appendChild(text);
      els.layersList.appendChild(li);
    });

    els.materialDiagram.innerHTML = buildCrossSectionSvg(systemId, swatch);
  }

  els.materialTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetId = tab.getAttribute("data-material-id");
      if (targetId && targetId !== activeMaterialId) {
        renderMaterialStudio(targetId, 0);
      }
    });
  });

  if (els.materialSpecCta) {
    els.materialSpecCta.addEventListener("click", function () {
      const system = MATERIAL_SYSTEMS[activeMaterialId];
      const swatch = system.swatches[activeSwatchIndex];
      prefillConsultation({
        materialOption: system.formOption,
        note: "Material Sample Request: " + system.title + " (" + swatch.name + " finish sample kit & pricing)."
      });
    });
  }

  /* ========================================================================
     8. Estate Case Studies & Interactive Dossier Modal
     ======================================================================== */

  function renderDossier(index) {
    const project = CASE_STUDIES[index];
    if (!project) return;
    activeProjectIndex = index;

    els.dossierIndex.textContent = project.indexLabel;
    els.dossierLocation.textContent = project.location;
    els.dossierTitle.textContent = project.title;
    els.dossierSubtitle.textContent = project.subtitle;

    if (els.dossierPhotoWrap) {
      els.dossierPhotoWrap.innerHTML = "";
      const img = document.createElement("img");
      img.src = project.photo;
      img.alt = project.photoAlt;
      els.dossierPhotoWrap.appendChild(img);
    }

    els.dossierSvgWrap.innerHTML = project.renderSvg();
    els.dossierSqft.textContent = project.sqft;
    els.dossierPitch.textContent = project.pitch;
    els.dossierStructure.textContent = project.structure;
    els.dossierWindSnow.textContent = project.windSnow;
    els.dossierTimeline.textContent = project.timeline;
    els.dossierElevation.textContent = project.elevation;
    els.dossierNotes.textContent = project.notes;

    els.dossierHighlights.innerHTML = "";
    project.highlights.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      els.dossierHighlights.appendChild(li);
    });
  }

  function openDossierModal(projectId, triggerEl) {
    const idx = CASE_STUDIES.findIndex(function (p) {
      return p.id === projectId;
    });
    if (idx === -1 || !els.dossierModal) return;

    lastFocusedBeforeModal = triggerEl || document.activeElement;
    renderDossier(idx);
    els.dossierModal.hidden = false;
    document.body.classList.add("modal-open");

    if (els.dossierClose) {
      els.dossierClose.focus();
    }
  }

  function closeDossierModal() {
    if (!els.dossierModal || els.dossierModal.hidden) return;
    els.dossierModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  els.studyOpenBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openDossierModal(btn.getAttribute("data-project-id"), btn);
    });
  });

  els.studyPhotos.forEach(function (photoEl) {
    photoEl.addEventListener("click", function () {
      openDossierModal(photoEl.getAttribute("data-open-project"), photoEl);
    });
  });

  if (els.dossierClose) {
    els.dossierClose.addEventListener("click", closeDossierModal);
  }
  if (els.dossierBackdrop) {
    els.dossierBackdrop.addEventListener("click", closeDossierModal);
  }
  if (els.dossierPrev) {
    els.dossierPrev.addEventListener("click", function () {
      const prevIdx = (activeProjectIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
      renderDossier(prevIdx);
    });
  }
  if (els.dossierNext) {
    els.dossierNext.addEventListener("click", function () {
      const nextIdx = (activeProjectIndex + 1) % CASE_STUDIES.length;
      renderDossier(nextIdx);
    });
  }
  if (els.dossierConsultCta) {
    els.dossierConsultCta.addEventListener("click", function () {
      const project = CASE_STUDIES[activeProjectIndex];
      closeDossierModal();
      prefillConsultation({
        materialOption: project.materialOption,
        note: "Project Reference: " + project.title + " (" + project.sqft + ", " + project.pitch + ")."
      });
    });
  }

  /* ========================================================================
     9. Architects & Builders Spec Detail Workbench
     ======================================================================== */

  function renderCsiDetail(csiId) {
    const detail = CSI_DETAILS[csiId];
    if (!detail) return;
    activeCsiId = csiId;

    els.csiTabs.forEach(function (tab) {
      const active = tab.getAttribute("data-csi-id") === csiId;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    els.csiCode.textContent = detail.code;
    els.csiTitle.textContent = detail.title;
    els.csiSummary.textContent = detail.summary;
    els.csiSvgWrap.innerHTML = detail.renderSvg();
    els.csiCopyStatus.textContent = "";

    els.csiSpecsGrid.innerHTML = "";
    detail.specs.forEach(function (spec) {
      const wrap = document.createElement("div");
      wrap.className = "csi-spec-item";

      const dt = document.createElement("dt");
      dt.className = "mono-label";
      dt.textContent = spec.label;

      const dd = document.createElement("dd");
      dd.textContent = spec.value;

      wrap.appendChild(dt);
      wrap.appendChild(dd);
      els.csiSpecsGrid.appendChild(wrap);
    });
  }

  els.csiTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetCsi = tab.getAttribute("data-csi-id");
      if (targetCsi) renderCsiDetail(targetCsi);
    });
  });

  if (els.csiCopyBtn) {
    els.csiCopyBtn.addEventListener("click", function () {
      const detail = CSI_DETAILS[activeCsiId];
      if (!detail) return;

      const showCopied = function () {
        els.csiCopyStatus.textContent = "SPEC SUMMARY COPIED";
        setTimeout(function () {
          if (els.csiCopyStatus) els.csiCopyStatus.textContent = "";
        }, 3000);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(detail.copyText).then(showCopied).catch(function () {
          fallbackCopy(detail.copyText, showCopied);
        });
      } else {
        fallbackCopy(detail.copyText, showCopied);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.top = "0";
    temp.style.left = "0";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (_err) {
      els.csiCopyStatus.textContent = "SPEC READY FOR REVIEW";
    }
    document.body.removeChild(temp);
  }

  if (els.architectDeskCta) {
    els.architectDeskCta.addEventListener("click", function () {
      const detail = CSI_DETAILS[activeCsiId];
      prefillConsultation({
        projectType: "Architect / Builder Spec Request",
        materialOption: detail.materialOption,
        note: "Architect & Builder Package Request: " + detail.title + " CAD drawings and fastening schedule."
      });
    });
  }

  /* ========================================================================
     10. FAQ Accordion
     ======================================================================== */

  els.faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  /* ========================================================================
     11. Global Keyboard Accessibility
     ======================================================================== */

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (els.dossierModal && !els.dossierModal.hidden) {
        closeDossierModal();
      } else if (els.mobileDrawer && !els.mobileDrawer.hidden) {
        closeMobileDrawer(true);
      }
    }

    if (els.dossierModal && !els.dossierModal.hidden) {
      if (event.key === "ArrowLeft") {
        const prevIdx = (activeProjectIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
        renderDossier(prevIdx);
      } else if (event.key === "ArrowRight") {
        const nextIdx = (activeProjectIndex + 1) % CASE_STUDIES.length;
        renderDossier(nextIdx);
      } else if (event.key === "Tab" && els.dossierDialog) {
        const focusable = els.dossierDialog.querySelectorAll(
          "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
        );
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    }
  });

  /* ========================================================================
     12. Private Consultation & Spec Request Scheduler
     ======================================================================== */

  function prefillConsultation(opts) {
    if (!els.consultForm) return;

    if (els.consultConfirm && !els.consultConfirm.hidden) {
      els.consultConfirm.hidden = true;
      els.consultForm.hidden = false;
    }

    if (opts.projectType) {
      const radios = els.consultForm.querySelectorAll('input[name="projectType"]');
      radios.forEach(function (radio) {
        if (radio.value === opts.projectType) {
          radio.checked = true;
        }
      });
    }

    if (opts.materialOption && els.inputMaterial) {
      const options = els.inputMaterial.options;
      if (options && options.length) {
        for (let i = 0; i < options.length; i += 1) {
          if (options[i].value === opts.materialOption) {
            els.inputMaterial.value = opts.materialOption;
            break;
          }
        }
      } else {
        els.inputMaterial.value = opts.materialOption;
      }
    }

    if (opts.note && els.inputNotes) {
      els.inputNotes.value = opts.note;
    }

    const section = document.getElementById("consultation");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (els.inputName) {
      setTimeout(function () {
        els.inputName.focus({ preventScroll: true });
      }, 350);
    }
  }

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    const errorEl = document.querySelector('[data-error-for="' + inputEl.id + '"]');
    if (message) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      inputEl.classList.remove("is-invalid");
      inputEl.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateConsultationForm() {
    let isValid = true;
    const errors = [];

    const nameVal = els.inputName ? els.inputName.value.trim() : "";
    if (nameVal.length < 2) {
      setFieldError(els.inputName, "Please enter your full name.");
      errors.push("Full name is required.");
      isValid = false;
    } else {
      setFieldError(els.inputName, "");
    }

    const emailVal = els.inputEmail ? els.inputEmail.value.trim() : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError(els.inputEmail, "Please enter a valid email address.");
      errors.push("A valid email address is required.");
      isValid = false;
    } else {
      setFieldError(els.inputEmail, "");
    }

    const phoneVal = els.inputPhone ? els.inputPhone.value.trim() : "";
    const digitsCount = phoneVal.replace(/\D/g, "").length;
    if (digitsCount < 7) {
      setFieldError(els.inputPhone, "Please enter a valid phone number.");
      errors.push("Phone number is required.");
      isValid = false;
    } else {
      setFieldError(els.inputPhone, "");
    }

    if (els.errorSummary) {
      if (!isValid) {
        els.errorSummary.textContent = "Please complete the highlighted fields: " + errors.join(" ");
        els.errorSummary.hidden = false;
      } else {
        els.errorSummary.hidden = true;
        els.errorSummary.textContent = "";
      }
    }

    return isValid;
  }

  [els.inputName, els.inputEmail, els.inputPhone].forEach(function (field) {
    if (!field) return;
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) {
        setFieldError(field, "");
      }
      if (els.errorSummary && !els.errorSummary.hidden) {
        els.errorSummary.hidden = true;
      }
    });
  });

  if (els.inputDate) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    els.inputDate.min = yyyy + "-" + mm + "-" + dd;
  }

  if (els.consultForm) {
    els.consultForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateConsultationForm()) {
        const firstInvalid = els.consultForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const selectedType = els.consultForm.querySelector('input[name="projectType"]:checked');
      const selectedWindow = els.consultForm.querySelector('input[name="consultWindow"]:checked');
      const refCode = "BS-2026-" + Math.floor(1000 + Math.random() * 9000);

      const summaryRows = [
        { label: "PROJECT TYPE", value: selectedType ? selectedType.value : "New Custom Home" },
        { label: "ROOFING SYSTEM", value: els.inputMaterial.value },
        { label: "TARGET TIMELINE", value: els.inputTimeline.value },
        { label: "CONSULTATION TIME", value: selectedWindow ? selectedWindow.value : "Morning Appointment" },
        { label: "SERVICE AREA", value: els.inputCorridor.value },
        {
          label: "PREFERRED DATE",
          value: els.inputDate && els.inputDate.value ? els.inputDate.value : "Next Available Estimator Opening"
        },
        {
          label: "CONTACT NAME",
          value: els.inputName.value.trim() + (els.inputFirm.value.trim() ? " — " + els.inputFirm.value.trim() : "")
        },
        {
          label: "EMAIL & PHONE",
          value: els.inputEmail.value.trim() + " · " + els.inputPhone.value.trim()
        }
      ];

      if (els.inputNotes && els.inputNotes.value.trim()) {
        summaryRows.push({
          label: "PROJECT NOTES",
          value: els.inputNotes.value.trim()
        });
      }

      els.confirmRef.textContent = "REF: " + refCode;
      els.confirmSummaryList.innerHTML = "";

      summaryRows.forEach(function (row) {
        const wrap = document.createElement("div");
        wrap.className = "confirm-summary-row";

        const dt = document.createElement("dt");
        dt.className = "mono-label";
        dt.textContent = row.label;

        const dd = document.createElement("dd");
        dd.textContent = row.value;

        wrap.appendChild(dt);
        wrap.appendChild(dd);
        els.confirmSummaryList.appendChild(wrap);
      });

      els.consultForm.hidden = true;
      els.consultConfirm.hidden = false;
      els.consultConfirm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  if (els.confirmResetBtn) {
    els.confirmResetBtn.addEventListener("click", function () {
      els.consultConfirm.hidden = true;
      els.consultForm.hidden = false;
      if (els.inputName) els.inputName.focus();
    });
  }

  /* ========================================================================
     13. Initial Bootstrap
     ======================================================================== */

  renderMaterialStudio("steel", 0);
  renderCsiDetail("07-41-13");
})();
