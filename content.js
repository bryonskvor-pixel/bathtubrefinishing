/* Finite Refinishing Field Guide — content model
   Everything tagged added:true was NOT in the original SOP draft. It was added in review
   so it can be kept or cut deliberately. Everything tagged verify:true was read off a
   product label that was partly illegible in the photo; confirm against the label or TDS. */

window.GUIDE = {
  meta: {
    title: "Refinishing Field Guide",
    org: "Finite Reimaging",
    version: "v0.1 draft",
    date: "December 2026",
  },

  /* The three things that stop a job before it starts. */
  hardStops: [
    { k: "Air", t: "No exhaust, no spray.", d: "Local exhaust ducted outdoors, fumes kept out of the hallway and HVAC, respirator on and fitted. Not negotiable, not for a “quick coat.”" },
    { k: "Mix", t: "Measure. Never eyeball.", d: "Primer and enamel are two-component systems. A guessed ratio looks fine for a day and fails in a month. Use the cup markings every time." },
    { k: "Etch", t: "Strong etch is a stop-and-call.", d: "The etch bottle in the kit is labeled fatal on skin contact. It is not part of the standard process. If someone says the tub needs it, the supervisor decides, not the tech." , added:true },
  ],

  phases: [
    {
      n: 1, slug: "inspection", title: "Initial Job Inspection",
      objective: "Evaluate the tub's condition, identify existing damage, and decide whether and how to refinish.",
      est: "15 min",
      steps: [
        { h: "Identify the material", items: ["Porcelain-coated cast iron", "Porcelain-coated steel", "Fiberglass", "Acrylic", "Previously refinished surface"],
          tip: "Magnet test: sticks hard = cast iron or steel. Tap test: deep thud = cast iron, tinny ring = steel, hollow knock = fiberglass or acrylic.", tipAdded:true },
        { h: "Inspect for damage", items: ["Cracks", "Chips", "Rust", "Scratches", "Peeling coatings", "Surface deterioration", "Previous repairs", "Water damage"] },
        { h: "Identify contaminants", items: ["Silicone residue", "Soap scum", "Mineral deposits", "Grease and body oils", "Cleaning-product residue"] },
        { h: "Decide", items: ["Is the tub a candidate for refinishing?", "Photograph all existing damage before touching anything"] },
      ],
      watch: [
        "Flex in the floor of a fiberglass or acrylic tub. A coating will not fix movement; the crack returns.",
        "Rust bleeding at the drain or overflow. Surface rust can be treated. Rust that has eaten through the enamel into pitted steel needs supervisor review.",
        "A previous refinish that is peeling in sheets. Plan on full removal, not spot repair.",
        { t: "Older porcelain-enamel tubs may carry lead in the glaze. If the property or tub predates the late 1990s, treat sanding dust as lead-containing until tested.", added:true },
      ],
      photos: ["Full tub, wide, before any work", "Each damage area, close, with a tape or coin for scale", "Drain and overflow", "Existing caulk line"],
      gate: "Inspection complete and photographed. Structural damage, heavy deterioration, or anything that blocks a proper refinish is reported to the supervisor before work continues.",
      fig: { cap: "Reading a tub in sixty seconds: material, damage, contaminants", prompt: "Clean technical illustration, flat vector style, muted navy and warm off-white palette with one teal accent, of a standard alcove bathtub seen from above and slightly in front, with four callout markers pointing to: a chip near the drain, a rust stain at the overflow, a soap-scum ring at the waterline, and the old caulk seam. No text, no people, white background, consistent 2px line weight, no gradients, no photorealism." },
    },
    {
      n: 2, slug: "protection", title: "Work Area Preparation and Protection",
      objective: "Protect the property and set up a safe, controlled work space before any chemical is opened.",
      est: "30 to 45 min",
      steps: [
        { h: "Remove or protect hardware", items: ["Drain cover", "Overflow cover", "Faucet and spout", "Shower fixtures", "Other removable hardware"] },
        { h: "Mask", items: ["Floor fully covered", "Walls and tile around the tub", "Countertops and cabinets", "Plumbing fixtures", "Painter's tape around the tub perimeter", "Every surface overspray can reach", "Walk the masking and look for gaps"] },
        { h: "Ventilation and safety controls", items: ["Local exhaust set up and ducted outdoors to a safe discharge point", "Equipment rated for the coating's flammability and chemical hazard", "Fumes kept out of occupied rooms and the building HVAC", "SDS for every product reviewed", "PPE on hand and in good condition", "Respiratory protection matched to the product (see Hazard Center)", "Nobody else inside the work area"] },
        { h: "Hotel-specific", added:true, items: ["Confirm with the property which neighboring rooms are occupied", "Smoke detector handling per the property's procedure, never simply disabled", "Confirm return-to-service date with the property before you start"] },
      ],
      watch: [
        "Masking that stops at the tub edge. Overspray travels; mask the whole room.",
        "An exhaust fan pointed at a closed window. The duct has to end outdoors.",
        "Methylene chloride strippers. Prohibited for this work, by company policy and by federal rule.",
        { t: "The 2K enamel catalyst is treated as isocyanate-bearing. A cartridge respirator is not assumed adequate; see Hazard Center for the respirator rule.", added:true },
      ],
      photos: ["Masking complete, wide", "Exhaust duct run from the tub to the outdoor discharge"],
      gate: "Masking, ventilation, and required safety controls are verified. Nothing is mixed or sprayed before this gate.",
      fig: { cap: "The protected room: masking, exhaust, keep-out", prompt: "Flat vector technical illustration, navy and warm off-white with teal accent, of a small hotel bathroom in cutaway view: bathtub masked at the edges with tape, floor covered, a flexible exhaust duct running from the tub area out through a window, a respirator and gloves laid on the counter, and a closed door with a keep-out marker. No text, no people, consistent line weight, no gradients." },
    },
    {
      n: 3, slug: "cleaning", title: "Cleaning and Surface Preparation",
      objective: "Remove every contaminant and prepare the existing surface so the primer can bond.",
      est: "45 to 60 min",
      steps: [
        { h: "Initial cleaning", items: ["Soap scum", "Body oils", "Grease", "Silicone residue", "Mineral deposits", "Old cleaning chemicals", "Rinse until the surface sheets water evenly"], note: "Use only cleaners approved for the substrate and for this coating system. The kit cleaner is NAPCO Polyclean Tub & Tile Cleaner." },
        { h: "Remove failing coatings (previously refinished tubs)", items: ["Inspect the old coating", "Find loose or peeling material", "Remove failing material with an approved method", "Feather the edges of coating that is still sound", "Decide whether everything has to come off"], note: "New coatings never go over loose or failing material." },
        { h: "Sand and prepare", items: ["Abrasive chosen for the substrate", "Sand to the coating manufacturer's spec", "Hit corners and rounded transitions", "Extra attention at drain and overflow", "Do not cut into the substrate", "Remove residue with dust extraction, then clean"] },
      ],
      watch: [
        "Silicone. If any is left, you get fisheyes in the topcoat. Scrape it, then solvent-wipe, then check again.",
        "Water that beads anywhere on the tub. Beading means contamination is still there.",
        "Sanding through porcelain to bare metal. Stop; that spot now needs rust treatment and a different prep.",
        { t: "Sanding dust on an older enamel tub: use extraction, wear the respirator, and keep the dust out of the rest of the room.", added:true },
      ],
      photos: ["Surface after cleaning, water-break test", "Any area sanded to bare substrate"],
      gate: "Entire surface is clean, dry, structurally sound, and uniformly prepared before repairs or coatings.",
      fig: { cap: "The water-break test: a clean surface sheets, a contaminated one beads", prompt: "Flat vector illustration, two-panel side-by-side, navy and off-white with teal accent: left panel shows a section of tub surface where water sheets in a thin even film; right panel shows the same surface where water beads up into droplets over an invisible contaminant patch. Simple, instructional, no text, no people, consistent line weight." },
    },
    {
      n: 4, slug: "repairs", title: "Surface Repairs",
      objective: "Fix chips and damage and bring the surface back to one smooth, uniform plane.",
      est: "30 to 90 min plus cure",
      steps: [
        { h: "Repair chips and damage", items: ["Mark every area needing repair", "Remove loose or deteriorated material", "Clean the damaged area", "Choose a compatible repair compound", "Mix to the manufacturer's instructions", "Apply", "Allow full cure time", "Sand flush with the surrounding surface"] },
        { h: "Inspect repairs", items: ["Uneven surfaces", "Raised edges", "Low spots", "Pinholes", "Scratches", "Visible transitions"], note: "Anything unacceptable is corrected before moving on." },
      ],
      watch: [
        "A structural crack, or a crack that moves when you press beside it. That is not a cosmetic repair; it is evaluated separately and may end the job.",
        "Filler that is sanded flush while still soft. It shrinks later and the repair shows through the topcoat as a ghost.",
        "Repair edges you can feel with a fingernail. If you can feel it, the finish will show it.",
      ],
      photos: ["Each repair before filling", "Each repair after sanding flush"],
      gate: "All approved repairs completed, cured, and inspected before primer.",
      fig: { cap: "Chip repair cross-section: remove, fill, cure, sand flush", prompt: "Flat vector cross-section diagram in four small sequential panels, navy and off-white with teal accent, showing a chip in a tub surface: panel one the chip with loose edges, panel two the chip cleaned with edges feathered, panel three the chip filled slightly proud, panel four the fill sanded flush with the surface. No text, consistent line weight, instructional." },
    },
    {
      n: 5, slug: "final-prep", title: "Final Surface Preparation",
      objective: "Confirm the tub and the room are ready for coating.",
      est: "15 min",
      steps: [
        { h: "Final cleaning", items: ["Remove all sanding dust", "Vacuum corners and hard-to-reach areas", "Wipe down with approved cleaning materials", "Inspect drain and overflow openings", "Surface completely dry", "No bare hands on the prepared surface from here on"] },
        { h: "Environmental conditions", items: ["Room temperature", "Tub surface temperature", "Humidity", "Ventilation running", "Coating temperature", "All within the manufacturer's application window"] },
      ],
      watch: [
        "Fingerprints. Skin oil on a prepped surface is a fisheye waiting to happen. Gloves on.",
        "A cold tub in a warm room. Cast iron holds cold; surface temperature matters more than air temperature.",
        "High humidity. Moisture-sensitive products (Crosslink III especially) will not behave.",
      ],
      photos: ["Thermometer or meter reading at the tub surface"],
      gate: "Coating does not begin unless environmental conditions meet the manufacturer's specification.",
      fig: { cap: "The application window: surface temp, air temp, humidity", prompt: "Flat vector illustration, navy and off-white with teal accent, of three simple gauges or dials side by side representing surface temperature, air temperature and humidity, each with a highlighted acceptable band on the dial and a needle inside the band. No numbers or text, no people, consistent line weight, clean instructional style." },
    },
    {
      n: 6, slug: "primer", title: "Primer and Adhesion",
      objective: "Create the bond between the old surface and the new system.",
      est: "20 min plus flash",
      steps: [
        { h: "Choose the adhesion system", items: ["Adhesion promoter", "Bonding primer", "Two-component primer", "Substrate-specific pretreatment", "Direct-to-substrate (where the system allows)"], note: "Kit products: Topkote Crosslink III adhesive, Phillys Aerospace Epoxy Primer (2K). See the Product System page for the label directions." },
        { h: "Apply", items: ["Verify product compatibility", "Review the technical data sheet", "Prepare the product exactly as the label says", "Set up the HVLP", "Apply to the specified film build", "Observe flash and recoat windows"] },
      ],
      watch: [
        "Crosslink III that has been open more than 30 days or has started to gel. Discard it. It is moisture-sensitive and the can has to be sealed tight after every use.",
        "Primer left too long before the topcoat. The label gives a recoat window; miss it and adhesion between coats suffers.",
        "Dry spray at the far end of the tub. Keep gun distance consistent.",
      ],
      photos: ["Primed tub, wide, under good light"],
      gate: "Primer or adhesion layer meets manufacturer requirements before the finish coat goes on.",
      fig: { cap: "Two light coats, one horizontal, one vertical", prompt: "Flat vector illustration, navy and off-white with teal accent, of a bathtub interior seen from the front with two overlaid translucent spray-pass patterns: one set of horizontal passes and one set of vertical passes forming a cross-hatch, with a small HVLP spray gun silhouette at the side. No text, no people, consistent line weight." },
    },
    {
      n: 7, slug: "topcoat", title: "Refinishing Coating Application",
      objective: "Lay down a uniform, durable finish that meets the company standard.",
      est: "45 to 60 min including flash",
      steps: [
        { h: "Before mixing, confirm", items: ["Coating manufacturer and product", "Mixing ratio", "Catalyst requirement", "Reducer requirement", "Pot life", "Application temperature", "Spray equipment setup", "Target film build", "Flash time between coats", "Recoat window", "Cure requirements"], note: "Mixing ratios are never estimated." },
        { h: "Spray equipment", items: ["Inspect the gun", "Nozzle and air cap match the product", "Air pressure set", "Material flow adjusted", "Air supply checked for moisture and oil", "Test pattern on masking paper before touching the tub"] },
        { h: "Apply the finish", items: ["Follow the manufacturer's sequence", "Rim first", "Interior walls", "Rounded transitions", "Tub floor", "Drain and overflow last", "Hold constant distance, gun angle, overlap, speed, and film build", "No heavy buildup in corners, at the drain, or on vertical walls"] },
        { h: "Flash between coats", items: ["Wait the full flash time", "Apply only the number of coats the label specifies"], note: "Short flash times cause runs, sags, wrinkling, solvent entrapment, poor adhesion, and bad cure." },
      ],
      watch: [
        "The pot-life clock. Mixed 2K material has a working life. Mix what you can spray, not the whole gallon.",
        "Moisture in the air line. Water in the spray gives you craters and blush.",
        "Chasing a dry patch with a heavy pass. That is how runs start on vertical walls.",
        "Dust falling into wet film from the masking plastic above. Settle the room before the final coat.",
      ],
      photos: ["Mixing cup showing the measured ratio", "Finished topcoat, wide, raking light"],
      gate: "Technician verifies the coating was mixed and applied to the approved product specification.",
      fig: { cap: "Spray sequence: rim, walls, transitions, floor, drain", prompt: "Flat vector illustration, navy and off-white with teal accent, of a bathtub interior from above with five numbered-shape markers (circles, not digits) placed in sequence on the rim, the interior walls, the rounded corner transitions, the tub floor, and the drain, connected by a thin dotted path. No text, no people, consistent line weight." },
    },
    {
      n: 8, slug: "finish-inspection", title: "Finish Inspection",
      objective: "Find and correct coating defects before the job is called done.",
      est: "15 min",
      steps: [
        { h: "Inspect under strong light", items: ["Uneven color", "Inconsistent gloss", "Runs or sags", "Orange peel", "Fisheyes", "Pinholes", "Surface bubbles", "Rough texture", "Exposed repair areas", "Thin or missed coverage"] },
        { h: "If you find a defect", items: ["Document it with a photo", "Work out the likely cause (see Defect Library)", "Follow the manufacturer's correction procedure", "Make the repair", "Reinspect the area"] },
      ],
      watch: [
        "Inspecting under the bathroom's ceiling light only. Bring a work light and rake it across the surface at a low angle.",
        "Calling a fisheye 'minor.' It is a contamination flag; there are usually more.",
      ],
      photos: ["Each defect found, close, before correction", "Same area after correction"],
      gate: "Unacceptable defects are corrected before the job goes for final approval.",
      fig: { cap: "Raking light finds what ceiling light hides", prompt: "Flat vector illustration, navy and off-white with teal accent, of a section of glossy tub surface lit by a handheld work light held at a low angle from the side, with the low light revealing small surface defects as tiny shadows: a run, a crater, a pinhole. No text, no people, consistent line weight." },
    },
    {
      n: 9, slug: "cure-cleanup", title: "Curing and Jobsite Cleanup",
      objective: "Let the coating cure properly and return the bathroom clean.",
      est: "30 min plus cure time",
      steps: [
        { h: "Cure", items: ["Follow the manufacturer's cure schedule", "Cure depends on chemistry, temperature, humidity, film build", "Tub stays out of service until the approved cure period has passed"], note: "HSLD-5000 label: water cure 36 hours; infrared cure 3 hours. Verify against the current label." },
        { h: "Remove masking", items: ["Pull masking at the right stage, not too early", "Protect the coating edges as tape comes off", "Remove floor coverings", "Inspect surrounding surfaces", "Remove all equipment and waste", "Clean the bathroom"] },
        { h: "Reinstall hardware", items: ["Drain components", "Overflow components", "Check plumbing connections", "Compatible caulk where required", "Leak check once water exposure is allowed"] },
      ],
      watch: [
        "Pulling tape after full cure. The tape can lift a coating edge. Pull it at the stage the manufacturer allows, with the tape folded back on itself at a low angle.",
        "Caulking with a silicone that is not compatible with the finish. Confirm the caulk before you open it.",
        "Leaving the exhaust running until the room is clear of solvent, then removing it. Not before.",
      ],
      photos: ["Room restored, wide", "Drain and overflow reinstalled, close"],
      gate: "Work area clean, fixtures properly installed, and the tub ready for handoff.",
      fig: { cap: "Tape pulled back on itself, low angle, away from the edge", prompt: "Flat vector illustration, navy and off-white with teal accent, close detail of painter's tape being peeled from a tub rim, the tape folded back on itself at a shallow angle and pulled along the edge rather than upward, with a crisp paint line revealed behind it. No text, no hands or people, consistent line weight." },
    },
    {
      n: 10, slug: "final-qc", title: "Final Quality Control Inspection",
      objective: "Verify the finished tub meets the workmanship and completion standard.",
      est: "15 min",
      steps: [
        { h: "Complete the final inspection checklist", items: ["18 inspection points, Pass / Fail / N/A with explanation", "Any Fail is documented and corrected before approval", "Technician signs; supervisor approves"], note: "Open the interactive checklist from the Final QC page." },
      ],
      watch: [
        { t: "Items that need a cured tub (caulk, hardware, plumbing, leak check) cannot be honestly signed on spray day. The checklist is split into a Finish sign-off and a Return-to-Service sign-off for that reason.", added:true },
      ],
      photos: ["Before and after pair, same angle, same light"],
      gate: "All 18 points pass or are explained. Supervisor approval recorded.",
      fig: null,
    },
    {
      n: 11, slug: "customer", title: "Customer Care and Maintenance Instructions",
      objective: "Make sure the customer (and the property) knows how to protect the new surface.",
      est: "10 min",
      steps: [
        { h: "Explain, then hand over in writing", items: ["Required cure period", "When the tub may be used", "Approved cleaners", "Cleaning methods to avoid", "No abrasive scrub pads", "No suction-cup bath mats", "Fix leaking faucets promptly", "Maintain the caulk", "How to report a coating concern"] },
      ],
      watch: [
        "Handing instructions to housekeeping verbally and leaving. It goes in writing, to the person responsible for the room.",
        "Suction-cup mats. They are the number one cause of early finish failure on a refinished tub.",
      ],
      photos: [],
      gate: "Written care instructions delivered before the job is closed.",
      fig: { cap: "Care card: what protects a refinished tub", prompt: "Flat vector icon set of six simple pictograms in navy on off-white with one teal accent: a clock (cure time), a spray bottle with a check mark (approved cleaner), a scouring pad crossed out, a suction-cup bath mat crossed out, a dripping faucet with a wrench, a bead of caulk. Consistent stroke weight, no text, clean and friendly." },
    },
    {
      n: 12, slug: "documentation", title: "Job Documentation and Completion",
      objective: "Keep the record straight and make accountability visible.",
      est: "10 min",
      steps: [
        { h: "Job record", items: ["Customer / property", "Job address and room", "Job number", "Technician", "Completion date", "Tub material", "Coating manufacturer and product", "Final inspector", "Return-to-service date and time", "Inspection result", "Outstanding deficiencies", "Corrective actions", "Technician signature", "Supervisor approval"] },
        { h: "Photo set", items: ["Existing condition", "Damage", "Preparation", "Completed repairs", "Finished coating", "Final jobsite condition"] },
      ],
      watch: ["A job record with no photos is a story. A job record with photos is evidence."],
      photos: [],
      gate: "Record complete, photos attached, supervisor approval on file.",
      fig: null,
    },
  ],

  /* Product system, read from the kit labels. */
  products: [
    {
      id: "polyclean", name: "Polyclean Tub & Tile Cleaner", maker: "NAPCO", role: "Cleaner", phase: 3, img: "assets/photos/polyclean.jpg",
      facts: [["Use", "Removes soap scum, body oils, silicone residue and mineral deposits before prep"], ["Note", "Label text on the kit bottle is worn; pull the current label and SDS", "verify"]],
      hazards: ["Eye and skin irritant. Gloves and eye protection."],
    },
    {
      id: "etch", name: "Extra Strong Etch", maker: "NAPCO", role: "Acid etch", phase: 3, img: "assets/photos/etch.jpg", danger: true,
      facts: [["Label signal word", "DANGER"], ["Label hazard statements", "Toxic if swallowed. Fatal in contact with skin. Fatal if inhaled. Causes severe burns and eye damage."], ["Pictograms", "Skull and crossbones; corrosion"], ["SDS", "NAP00041R"], ["Emergency line", "INFOTRAC 1-800-535-5053"],
             ["Status in this process", "Not used in the standard process. The primer label states “no strong etch required.” Use only on supervisor instruction with the HF procedure in the Hazard Center.", "added"]],
      hazards: ["Hazard class matches hydrofluoric-acid tub etches. Treat as HF until the SDS proves otherwise.", "Calcium gluconate gel must be on site and in date before the bottle is opened.", "Never work it alone. Never in a room without exhaust."],
    },
    {
      id: "crosslink", name: "Crosslink III Adhesive", maker: "Topkote Products", role: "Adhesion promoter", phase: 6, img: "assets/photos/crosslink.jpg",
      facts: [["Apply", "HVLP: 2 light coats, one horizontal and one vertical. Can be wiped on, but spraying avoids missed areas."], ["Dry", "Blow dry with turbine air about 2 minutes"], ["Shelf life", "1 year unopened; use within 30 days once opened"], ["Storage", "Moisture-sensitive. Close the lid tightly after every use or it gels."]],
      hazards: ["Flammable. Professional and industrial use only."],
    },
    {
      id: "primer", name: "Aerospace Epoxy Primer (2K)", maker: "Phillys Finest Tub & Tile Refinishing", role: "Primer", phase: 6, img: "assets/photos/primer-catalyst.jpg",
      facts: [["Components", "Resin + Catalyst"], ["Ratio", "Label reads “mix 1 part r…” and “for a standard tub mix 7 oz…”; remainder illegible in photo", "verify"], ["Coats", "Spray 1 to 2 coats"], ["Recoat", "Topcoat in 10 to 15 minutes"], ["Reducer", "1 to 2 oz xylene for a smooth finish"], ["Prep note", "Label: “No strong etch required. A mild…” (continues; confirm)", "verify"], ["Before use", "Shake resins well"]],
      hazards: ["Flammable. Epoxy and xylene; respirator, gloves, exhaust.", "Ingredients listed: epoxide, butyl acetate, xylene, titanium dioxide, barium sulfate; catalyst side lists isopropyl alcohol, glycol methyl ether, epoxy hardener."],
    },
    {
      id: "enamel", name: "HSLD-5000 High Solid Enamel (2K)", maker: "Phillys Finest Tub & Tile Refinishing", role: "Topcoat", phase: 7, img: "assets/photos/enamel-catalyst.jpg",
      facts: [["Components", "Resin + Catalyst"], ["Ratio", "1 part resin : 1 part catalyst"], ["Reduce", "With reducer to your spec (label)"], ["Induction", "Let stand 10 to 15 minutes after mixing"], ["Coats", "3 even coats over the entire surface"], ["Tack dry", "20 minutes"], ["Water cure", "36 hours"], ["Infrared cure", "3 hours"], ["Dry time", "Label shows “36 hours” and “24 hours”; confirm which applies", "verify"]],
      hazards: ["Flammable. Acrylic polyol resin with a 2K catalyst: treat the catalyst as isocyanate-bearing and apply the respirator rule until the SDS says otherwise.", "Pot life applies; mix what you will spray."],
    },
    {
      id: "antislip", name: "Anti-Slip Granules #50/140", maker: "Kit supply", role: "Additive", phase: 7, img: "assets/photos/antislip.jpg",
      facts: [["Use", "Mixed into a measured amount of catalyzed topcoat and rolled onto the tub floor with a foam roller in the desired shape"], ["Why", "Replaces suction-cup mats, which are the main cause of early finish failure"], ["Detail", "Exact ounces per volume on the label; partly illegible in photo", "verify"]],
      hazards: [],
    },
    {
      id: "bin", name: "B-I-N Shellac-Base Primer (aerosol)", maker: "Zinsser", role: "Stain blocker", phase: 4, img: "assets/photos/bin-primer.jpg",
      facts: [["Use in this process", "In the kit; role not stated in the SOP. Likely spot stain-blocking over repairs. Confirm with the crew lead.", "verify"], ["Dries", "15 minutes (label)"]],
      hazards: ["Extremely flammable aerosol."],
    },
    {
      id: "hvlp", name: "Capspray HVLP turbine", maker: "Titan", role: "Equipment", phase: 7, img: "assets/photos/titan-hvlp.jpg",
      facts: [["Daily", "Check filters (the unit says so on the housing)"], ["Before spray", "Nozzle and cap match the product, pressure set, test pattern on paper"], ["Air", "Check for moisture and oil"]],
      hazards: [],
    },
  ],

  hazards: [
    {
      id: "hf", level: "stop", title: "Acid etch (treat as hydrofluoric acid)", added:true,
      why: "The kit's etch bottle carries DANGER, skull and crossbones, and “fatal in contact with skin.” That hazard class matches HF-based tub etches. HF does not behave like other acids: it passes through skin and attacks calcium in tissue and bone, and the pain can be delayed by hours. Small exposures have killed people.",
      rules: ["Not part of the standard process. The primer label says strong etch is not required.", "Use only on explicit supervisor instruction, with a second person present.", "Calcium gluconate 2.5% gel on site, in date, and the tech knows where it is before the bottle is opened.", "Acid-rated gloves (not latex), face shield, apron, exhaust running.", "Any skin contact: flush with water, apply calcium gluconate gel and keep massaging it in, go to the ER and bring the SDS. Even if it does not hurt yet.", "Store locked. Never in a glass container."],
    },
    {
      id: "iso", level: "stop", title: "2K catalysts and isocyanates",
      why: "Two-component enamel catalysts commonly contain isocyanates. Isocyanate exposure sensitizes the lungs; once sensitized, a tech can react to trace amounts for life.",
      rules: ["Cartridge respirators are not assumed adequate. Supplied-air is the default for spraying 2K enamel until an exposure assessment says otherwise.", "Fit-tested respirator, written respirator program, medical clearance (OSHA 1910.134).", "Exhaust running from mixing through final flash.", "Nobody without a respirator in the room while material is being sprayed or flashing."],
    },
    {
      id: "mc", level: "ban", title: "Methylene chloride strippers",
      why: "At least 14 refinishers have died using methylene-chloride strippers in bathrooms. Vapor pools in the tub exactly where a tech leans in. Most commercial use is prohibited under federal rule after April 28, 2026.",
      rules: ["Banned for this work. Period.", "If an old can turns up in a truck or a property closet, it is removed and disposed of, not used up."],
    },
    {
      id: "lead", level: "caution", title: "Lead in older porcelain enamel", added:true,
      why: "Older porcelain-enamel glazes may contain lead. Dry sanding turns that into breathable dust.",
      rules: ["For tubs or buildings that predate the late 1990s, treat sanding dust as lead-containing until tested.", "Dust extraction at the tool, respirator on, wet methods where the system allows.", "Clean up with HEPA vacuum and wet wipe, not a broom."],
    },
    {
      id: "fire", level: "caution", title: "Flammable solvents and ignition sources",
      why: "Every coating in the kit is flammable. Xylene and butyl acetate vapors are heavier than air and collect low, in the tub.",
      rules: ["No open flame, no smoking, no water heater pilot in the same space.", "Exhaust equipment rated for flammable vapor.", "Solvent rags in a sealed metal container, out of the room."],
    },
    {
      id: "alone", level: "caution", title: "Working alone and emergencies", added:true,
      why: "Most refinishing deaths happened to someone working alone in a closed bathroom.",
      rules: ["Check-in with the supervisor at start of spray and at end of spray.", "Eyewash and first aid in the room.", "Stop-work authority: any tech can stop a job for a safety reason without penalty.", "Emergency card for every job: property address, room, nearest ER, poison control 1-800-222-1222, supervisor's phone."],
    },
  ],

  defects: [
    { name: "Fisheyes", look: "Small round craters, often with a dot in the center", cause: "Silicone or oil contamination on the surface, or oil in the air line", fix: "Stop. Let it flash, sand the area, solvent-wipe, check the air supply, recoat. Find the silicone source or it will return." },
    { name: "Orange peel", look: "Dimpled texture like citrus skin", cause: "Material too thick, gun too far away, air pressure too low, or flash too long between passes", fix: "Check reduction and gun setup; sand smooth after cure and recoat." },
    { name: "Runs and sags", look: "Drips or curtains on vertical walls", cause: "Too much material per pass, gun too close, too slow, or short flash time", fix: "Let it cure, sand the run flat, recoat the panel. Fix the technique before the next pass." },
    { name: "Pinholes", look: "Tiny holes through the film", cause: "Solvent trapped under a skinned-over coat, air in the repair filler, or porosity in an old coating", fix: "Cure, sand, fill if needed, recoat with correct flash times." },
    { name: "Solvent pop", look: "Small blisters or broken bubbles", cause: "Coats applied too fast; solvent boils out through a skin", fix: "Longer flash between coats, lighter coats, check temperature." },
    { name: "Blushing", look: "Milky or cloudy haze", cause: "Humidity or moisture in the air line condensing in the film", fix: "Check humidity and dry the air line. Mild cases recoat out; severe cases sand and recoat." },
    { name: "Dry spray", look: "Rough, sandy, dull texture", cause: "Gun too far away, too fast, or material over-reduced; paint dries before it lands", fix: "Reduce distance, slow down; sand and recoat the area." },
    { name: "Peeling / delamination", look: "Film lifts in sheets, often from an edge or the drain", cause: "Poor prep: contamination, no adhesion promoter, recoat window missed, or coating over a failing old finish", fix: "There is no shortcut. Strip the area to sound substrate and redo the prep. Report it; it is a process failure, not a product failure." },
    { name: "Ghosting", look: "Repair outline visible through the finish", cause: "Filler not cured before sanding, or repair not feathered flush", fix: "Sand, re-feather, prime the repair, recoat." },
  ],

  /* Technique: the art. Numbers adapted from HVLP manufacturer manuals and
     automotive refinish best practice, then translated to a tub. Confirm
     distance and tip against the coating TDS; those override this page. */
  technique: {
    intro: "Prep decides whether the finish sticks. Technique decides whether anyone wants to look at it. Six things are under the tech's control from the moment the trigger is pulled, and every defect in the library traces back to one of them.",
    controls: [
      { k: "Distance", n: "6 to 8 in", body: "Turbine HVLP wants to be close. Spread your hand: thumb tip to pinky tip is about the right gap, and you can check it without looking away from the wet line. Too far and droplets dry in the air and land as sand (dry spray). Too close and the pattern narrows and piles up (runs).", drill: "Spray water on cardboard, hand-span away, then at arm's length. Watch the texture change." },
      { k: "Angle", n: "90° always", body: "Gun perpendicular to the surface for the whole pass. The instinct is to swing the wrist in an arc, which puts the gun close in the middle and far at the ends: heavy center, dry edges, every time. Move your arm and your body, keep the wrist locked. On a curved tub wall that means your feet move.", drill: "Tape a pencil to the gun pointing forward. Spray a pass. If the pencil tip's distance to the wall changed, you arced." },
      { k: "Speed", n: "about 1 ft / sec", body: "Steady. The pace of a slow handshake. Speed and distance trade off against each other: slower lays more material, faster lays less. Pick one speed and keep it for the whole tub, then change film build with the fluid knob, not your arm.", drill: "Count 'one-one-thousand' per foot of travel on a cardboard panel until it is automatic." },
      { k: "Overlap", n: "50% minimum, 75% for the topcoat", body: "Aim the center of each pass at the edge of the last one. That is 50% and it is the floor. For the finish coat go tighter, closer to three-quarters, which is what hides striping on a glossy white surface where every lap line shows. Low overlap is the main cause of streaking and mottling.", drill: "Overlap ladder: five passes on paper, then step back. If you see stripes, your overlap is short." },
      { k: "Trigger", n: "on after you start moving, off before you stop", body: "Start the arm moving off the edge of the work, pull the trigger as the gun reaches the surface, release it before the arm stops at the far side. Never trigger mid-stroke, never stop with the trigger down. That is where every corner run comes from.", drill: "Ten passes on cardboard. Any blob at either end means your timing is off." },
      { k: "Wet edge", n: "keep it alive", body: "Each pass must land into a previous pass that is still wet. Work from the hardest area outward so you are never spraying into a dry edge, and watch the film at a 45° angle to the light: it should look like glass, not sugar, not syrup. On a white tub that is hard to see, so check each section for dry spots before moving on.", drill: "On paper, let a pass dry 60 seconds, then lap into it. You will see the line that makes a job look amateur." },
    ],
    setup: {
      h: "Gun setup before the first pass",
      items: [
        "Tip: a 1.3 to 1.4 mm needle set is the usual starting point for solvent-borne tub coatings. The coating TDS wins; if Phillys publishes a size, use it.",
        "Pattern test on masking paper, never on the tub. You want a long even cigar shape with soft edges.",
        "Heavy in the middle, thin at the ends: too much fluid. Back the fluid knob off.",
        "Tails or spatter at the ends: not enough atomizing air for the material, or material too thick. Check reduction and turbine filters.",
        "Split pattern, heavy at both ends and thin in the middle: too much air or the fan too wide for the fluid. Narrow the fan or open fluid slightly.",
        "Check air at the gun for moisture and oil before loading material. Water in the line is craters and blush.",
        "Fan orientation: vertical fan for side-to-side passes on walls, horizontal fan for front-to-back passes on the floor.",
      ],
    },
    sequence: {
      h: "The tub sequence",
      intro: "A tub is a box you stand inside of. Three rules: hard parts first, far side first, never lean over wet film.",
      steps: [
        ["Inside corners and tight curves", "Spray the inside corners and the drain radius first while you can still reach them cleanly. A short vertical pass aimed straight into each corner, then the walls will lap into it."],
        ["Rim and ledge", "Horizontal passes around the rim. Light; the rim is where drips start."],
        ["Back wall, then side walls", "Far wall first so you never reach across wet film. Side-to-side passes, top to bottom. Vertical walls get lighter passes than the floor because gravity is working against you."],
        ["Rounded transitions", "Where wall meets floor. Perpendicular to the curve means your gun angle changes continuously; slow down and let the arm follow the radius."],
        ["Floor", "Front-to-back passes with the fan turned horizontal. Start at the far end and back out. The floor can take the most material, and it is where the anti-slip goes on the last coat if specified."],
        ["Drain and overflow", "Last. One light pass each. These are the places heavy build collects and cracks."],
      ],
    },
    coats: {
      h: "How many coats, how heavy",
      rows: [
        ["Crosslink III", "2 light coats, one horizontal, one vertical", "Turbine air dry about 2 min (label)"],
        ["Epoxy primer", "1 to 2 coats, medium wet", "Topcoat within 10 to 15 min (label)"],
        ["HSLD-5000 topcoat", "3 even coats; first a medium tack coat, then two full wet coats", "20 min tack between coats (label)"],
      ],
      note: "A coat is one complete pass set over the whole tub at your standard speed and overlap. It is not “until it looks covered.” Hiding comes from the third coat, not from slowing down on the first.",
    },
    reading: {
      h: "Reading the film while it is wet",
      items: [
        ["Glass", "Smooth, even reflection at 45°. Correct. Keep going."],
        ["Sugar", "Granular, dull. Dry spray: too far, too fast, or too much air. Close the distance."],
        ["Syrup", "Thick reflection that sags when you look at a vertical wall. Too close, too slow, or triggered while stopped. Back off and move."],
        ["Stripes", "Alternating gloss bands. Overlap too short. Tighten to 75% on the next coat."],
        ["Craters appearing", "Fisheyes. Stop spraying. Contamination or oil in the air line. Fix the cause before the next coat or it gets worse."],
      ],
    },
    drills: {
      h: "Practice before the first paying tub",
      items: [
        "Cardboard box drill: spray the inside of a large box with water. It has every surface a tub has, including inside corners.",
        "Distance drill: hand-span from the surface, eyes on the wet line, not the gun.",
        "Trigger drill: ten passes on paper, no blobs at the ends.",
        "Overlap ladder: five passes, no stripes.",
        "Corner drill: inside corner of the box, no run in the seam.",
        "Sign-off: a supervisor watches one full practice tub before a tech sprays a customer's tub alone.",
      ],
    },
    sources: [
      ["Titan Capspray Maxum Elite owner's manual", "distance by pattern size, trigger after starting the pass and release before it ends, gun at right angles, overlap"],
      ["Titan HVLP manuals (ED series)", "50% overlap, move the arm not the wrist, trigger on and off each stroke"],
      ["FenderBender, Best practices in spray techniques for solvent-borne coatings", "75% overlap standard, about 1 ft/sec travel, perpendicular gun, wet-line check at 45°, edge-in then center-out, defect causes"],
      ["Zentek Coatings, fiberglass tub prep and coating", "1.3 to 1.4 mm tip as the starting point; hard areas first"],
      ["Phillys product labels in the kit", "coat counts, flash and tack times"],
    ],
  },

  qc: {
    finish: [
      "Uniform coating color", "Consistent gloss throughout", "No visible runs or sags", "No fisheyes or contamination", "No exposed repair areas",
      "Proper coating around drain", "Proper coating around overflow", "Clean perimeter edges", "No visible overspray", "No pinholes or surface bubbles",
      "Acceptable surface texture", "Before-and-after photographs completed", "Work area cleaned",
    ],
    rts: [
      "Fixtures correctly reinstalled", "Caulking completed where required", "Plumbing connections checked", "Cure instructions provided", "Customer informed of return-to-service time",
    ],
  },
};
