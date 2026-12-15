const GDT_LESSONS = [{
  "phase": "Phase 1",
  "phaseColor": "#c84b11",
  "title": "Why GD&T? From Coordinate Tolerancing to Geometric Control",
  "subtitle": "What problem GD&T solves — and why ± dimensions alone reject good parts, accept bad ones, and leave drawings ambiguous.",
  "time": "30 min",
  "type": "Foundations",
  "video": {
    "id": "cnt9sLxZxpk",
    "title": "Geometric Dimensioning & Tolerancing (GD&T) Introduction — webinar"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "ASME Y14.5 — official standard page",
      "url": "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
    }, {
      "label": "GD&T 101 — introduction with examples (Fictiv)",
      "url": "https://www.fictiv.com/articles/gdt-101-an-introduction-to-geometric-dimensioning-and-tolerancing"
    }],
    "expansion": "GD&T's origin story is functional: Stanley Parker at a WWII torpedo factory noticed good parts being rejected by square coordinate zones. Everything in this track follows from that insight — tolerance the **function**, not the drawing convenience. ASME Y14.5 is the governing document; this course teaches you to read and apply it, not replace it."
  },
  "content": [{
    "type": "p",
    "text": "Every manufactured part varies. Metal springs back, cutters wear, fixtures deflect, plastics shrink. The engineering question is never *whether* variation exists — it's **how much variation still guarantees function**. Geometric Dimensioning and Tolerancing (GD&T) is the standardized language for answering that question on drawings and models, governed in the U.S. by **ASME Y14.5**."
  }, {
    "type": "h3",
    "text": "The Problem with ± Alone"
  }, {
    "type": "p",
    "text": "Traditional coordinate tolerancing locates a hole with two ± dimensions — say X ±0.1 and Y ±0.1. That creates a **square tolerance zone**. But a mating fastener doesn't care about squares; assembly clearance is radial. The square's corners permit centers ~41% farther from nominal than its sides do — so the square simultaneously rejects parts that would assemble (just outside the flats, inside the functional circle) and accepts corner-zone parts less functional than some it rejects. Converting the same drawing to a cylindrical position zone circumscribing the square yields **57% more usable tolerance area** at identical function."
  }, {
    "type": "ul",
    "items": ["**Ambiguous origins** — with ±, which surface do you measure from? Different inspectors pick different setups and get different answers on the same part.", "**Stack-up by construction** — chained ± dimensions accumulate: hole-to-hole-to-hole tolerances compound, so the last feature's location relative to the first can drift several times the individual tolerance.", "**No form control** — a part can pass every ± dimension and still be warped, tapered, bent, or out-of-round. ± controls size and distance; it says nothing about shape.", "**No functional linkage** — ± cannot express 'this hole may drift more if it's also bigger' (the assembly reality that MMC modifiers capture, Lesson 9)."]
  }, {
    "type": "h3",
    "text": "What GD&T Gives You"
  }, {
    "type": "ul",
    "items": ["**Unambiguous measurement** — datums (Lesson 3) define exactly how the part is fixtured and where measurements originate. Two inspectors, one answer.", "**Functional tolerance zones** — cylindrical zones for holes, parallel-plane zones for surfaces: zones shaped like the function they protect.", "**Design intent on the print** — the drawing states which relationships matter and how much, so manufacturing and quality don't have to guess (or call).", "**Cost control in both directions** — GD&T is as much about *loosening* what doesn't matter as tightening what does. The goal is the loosest tolerance that still guarantees function; every unnecessary decimal place multiplies machining and inspection cost."]
  }, {
    "type": "h3",
    "text": "ASME vs. ISO — Two Dialects"
  }, {
    "type": "p",
    "text": "Two frameworks dominate: **ASME Y14.5** (the U.S. standard, one comprehensive document, explicit defaults) and the **ISO GPS** system (a family of standards — ISO 1101 for geometric tolerancing, ISO 5459 for datums, and others — with some different defaults). Concepts overlap heavily but defaults differ in ways that bite: for example, ASME defaults to the envelope principle (Rule #1, Lesson 6) while ISO defaults to independency. Aerospace primes in North America overwhelmingly specify ASME; if your supply chain crosses into ISO territory, the drawing must state which system governs — and mixing conventions on one drawing invites shop-floor disputes. This track teaches ASME Y14.5-2018 and flags ISO differences where they matter."
  }, {
    "type": "p",
    "text": "**A note on authority:** this course is training. The governing documents are ASME Y14.5 itself and, above it, your drawing and contract. When your customer's drawing notes or company standards differ from what you learn here, the drawing wins — and questions go to your engineering or quality authority."
  }],
  "quizzes": [{
    "question": "Why does a cylindrical position tolerance zone outperform a square ± coordinate zone for a clearance hole?",
    "options": ["Because cylindrical zones are always easier to inspect with hand tools", "Because assembly clearance is radial — the cylinder matches the functional condition and provides ~57% more usable tolerance area than the inscribed square, without accepting anything less functional", "Because square zones violate ASME Y14.5 and are prohibited on all drawings", "Because cylindrical zones eliminate the need for size tolerances on the hole"],
    "correct": 1,
    "explanation": "A fastener's fit is radial, so the functional acceptance region is a circle. The ± square inscribed in that circle wastes the corner-adjacent area outside its flats while its corners reach farther than its sides — mismatched to function in both directions. The circumscribing cylindrical zone adds ~57% area at identical function. Square zones aren't prohibited, and position never replaces size tolerance."
  }, {
    "question": "A part passes every ± dimension on its drawing. What can still be wrong with it?",
    "options": ["Nothing — passing all dimensions means the part is fully conforming", "Only its surface finish, which ± dimensions partially control", "Its form and orientation — it can be warped, tapered, bent, or out-of-square, since ± controls size and distance but not shape or angular relationships", "Only its material properties, which are unrelated to geometry"],
    "correct": 2,
    "explanation": "± dimensions control sizes and distances between features. They say nothing about whether a surface is flat, a bore is perpendicular to its face, or a shaft is straight. That gap — form and orientation — is exactly what GD&T's geometric controls add. (Surface finish is a separate specification from dimensional tolerance.)"
  }, {
    "question": "What is the correct guiding principle when deciding how tight to make a tolerance?",
    "options": ["The loosest tolerance that still guarantees function — tighter than function requires just multiplies cost", "The tightest tolerance the best machine in the shop can hold, to maximize quality", "Match whatever tolerance was used on the previous revision of the drawing", "Always one decimal place tighter than the mating part's tolerance"],
    "correct": 0,
    "explanation": "GD&T exists to encode function, and cost rises steeply — often 2-3× per added decimal of precision — with tightness. Over-tolerancing wastes money on machining and inspection with zero functional benefit; the discipline is to tighten only what function demands and deliberately loosen the rest."
  }]
}, {
  "phase": "Phase 1",
  "phaseColor": "#c84b11",
  "title": "The Drawing & the Standard",
  "subtitle": "Navigating ASME Y14.5-2018: basic dimensions, fundamental rules, what changed from 2009, and what the standard does — and doesn't — govern.",
  "time": "35 min",
  "type": "Foundations",
  "video": {
    "id": "gHoRlBgfsRw",
    "title": "A Beginner's Guide to GD&T — webinar"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "The ASME Y14.5 standard explained (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/asme-y14-5-gdt-standard/"
    }, {
      "label": "Y14.5-2018 vs 2009 — what changed (GeoTol)",
      "url": "https://geotol.com/symbol/2018-standards/"
    }, {
      "label": "Purchase ASME Y14.5-2018 (R2024) — ANSI webstore",
      "url": "https://webstore.ansi.org/standards/asme/asmey142018r2024"
    }],
    "expansion": "The standard itself is a paid document (~330 pages) — these explainers are excellent orientation, but for authoritative interpretation on a real program, your organization needs the actual **ASME Y14.5-2018 (R2024)** text plus its math companion **Y14.5.1**. The 2018 edition replaced 2009, was reaffirmed in 2024, and is the current baseline — though plenty of live aerospace drawings still invoke 2009 or even 1994, and the revision *cited in the drawing's title block* is the one that governs that drawing."
  },
  "content": [{
    "type": "p",
    "text": "**ASME Y14.5-2018** (reaffirmed 2024) is the current authoritative U.S. standard for dimensioning and tolerancing — roughly 330 pages of symbols, rules, defaults, and definitions. Its math companion, **ASME Y14.5.1**, gives the formal definitions used by inspection software. You don't memorize the standard; you learn to navigate it and to recognize which revision a drawing invokes, because **the revision cited in the title block governs that drawing** — and legacy 2009/1994 prints remain everywhere in aerospace."
  }, {
    "type": "h3",
    "text": "Basic Dimensions — the Boxed Numbers"
  }, {
    "type": "p",
    "text": "A dimension inside a rectangular box is a **basic dimension**: a theoretically exact value with **no direct tolerance**. It defines the perfect, true location or geometry of a feature — and the permissible variation comes from an associated **feature control frame** (Lesson 4), not from the number itself. This is the deepest habit shift from ± drafting: with GD&T, location numbers are exact and the tolerance lives in the geometric control. If you see a boxed 25.4 locating a hole, the hole's true position is exactly 25.4 — and how far reality may stray is stated in the position callout."
  }, {
    "type": "h3",
    "text": "The Fundamental Rules (the ones you'll actually use)"
  }, {
    "type": "ul",
    "items": ["**Every feature shall be toleranced.** Nothing on a drawing is 'reference only' unless explicitly marked so. (2018 phrases this as feature-based: tolerances apply to features, with ± reserved for size.)", "**The drawing means what it says at 20°C (68°F), in the free state** unless otherwise specified — thermal expansion and restraint conditions are controlled variables, which matters for large aerospace structures and flexible parts.", "**Dimensions apply to the full depth, length, and width of the feature.**", "**A dimension without a stated tolerance is governed by the title block's general tolerance** — the fine print at the bottom of the drawing is binding."]
  }, {
    "type": "h3",
    "text": "What Changed in 2018 (Reader's Digest)"
  }, {
    "type": "ul",
    "items": ["**Concentricity and symmetry symbols were removed.** They measured derived median points — expensive and unrepeatable to inspect — and are replaced in practice by position, profile, or runout. You'll still see them on legacy prints (Lesson 11 covers interpretation).", "**Feature-based tolerancing** — ± is now positioned for size only; relationships between features get geometric controls (position, profile, orientation, runout).", "**'True geometric counterpart'** replaced the term 'theoretical datum feature simulator', and a default **stabilization procedure** (constrained least-squares) was defined for datum features that rock (Lesson 3).", "**Model-based definition (MBD)** — figures now show 3D model views; tolerances are data in models, not just print decorations. The *meanings* stay in Y14.5; the *presentation methods* for models live in Y14.41.", "**Dynamic profile modifier** added — profile form control independent of size (Lesson 10)."]
  }, {
    "type": "h3",
    "text": "What Y14.5 Does NOT Cover"
  }, {
    "type": "p",
    "text": "Y14.5 defines what tolerances **mean** — not how to measure them (that's metrology practice and Y14.45/Y14.5.1 territory), not surface finish (separate spec), not materials or processes. When a callout is ambiguous on a real program, the escalation path is: the drawing's notes → the cited standard revision → your engineering/quality authority → a formal drawing change. Guessing on the shop floor is how expensive scrap happens."
  }],
  "quizzes": [{
    "question": "A dimension appears inside a rectangular box on a drawing. What does that mean?",
    "options": ["The dimension is for reference only and does not need to be met", "It's a basic dimension: theoretically exact, with no direct tolerance — the permissible variation comes from an associated feature control frame", "The dimension carries the title block's general tolerance, doubled", "The dimension is critical and must be held to ±0.001 regardless of other callouts"],
    "correct": 1,
    "explanation": "Basic (boxed) dimensions define theoretically exact geometry — true position, true profile, true angle. The tolerance never lives in the boxed number; it lives in the geometric control (position, profile, etc.) that references the feature. Reference dimensions use parentheses, not boxes."
  }, {
    "question": "You're handed a 2012-era drawing whose title block cites ASME Y14.5-2009, and it uses a concentricity callout. What governs interpretation?",
    "options": ["Y14.5-2018 — the current standard always retroactively supersedes older drawings", "Whichever revision the inspector's software supports", "Y14.5-2009 as cited in the title block — the concentricity callout is valid and interpreted per that revision, even though 2018 removed the symbol", "Neither — concentricity callouts render a drawing void and it must be redrawn before use"],
    "correct": 2,
    "explanation": "The standard revision invoked by the drawing governs that drawing. 2018 removed concentricity going forward, but it didn't invalidate the enormous base of legacy drawings; a 2009-cited print with concentricity is interpreted per 2009. This is why professionals must handle both current and legacy conventions."
  }, {
    "question": "Unless otherwise specified, at what condition do drawing dimensions apply?",
    "options": ["At the operating temperature of the final assembly", "At whatever temperature the inspection lab happens to be", "At 100°C with the part fully restrained in its fixture", "At 20°C (68°F) and in the free state"],
    "correct": 3,
    "explanation": "Y14.5's default measurement condition is 20°C/68°F, free state (unrestrained). This matters in practice: large structures grow measurably with temperature, and thin/flexible parts can be sprung into or out of tolerance by fixturing — which is why restraint, when needed, must be explicitly specified on the drawing."
  }]
}, {
  "phase": "Phase 1",
  "phaseColor": "#c84b11",
  "title": "Datums & the Datum Reference Frame",
  "subtitle": "The coordinate system behind every measurement: datum features vs. datums, the 3-plane frame, six degrees of freedom, and precedence.",
  "time": "40 min",
  "type": "Foundations",
  "video": {
    "id": "MxvJ9aWbiY8",
    "title": "GD&T: Datums & Datum Reference Frame (Dean O'Dell)"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "The Datum Reference Frame explained (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/datum-reference-frame/"
    }, {
      "label": "Building datum reference frames — worked examples (Five Flute)",
      "url": "https://www.fiveflute.com/guide/mastering-gd-t-building-datum-reference-frames/"
    }, {
      "label": "Datum symbols & the 3-2-1 rule (CNC Cookbook)",
      "url": "https://www.cnccookbook.com/gdt-datum-symbol-feature/"
    }],
    "expansion": "The DRF is the load-bearing concept of GD&T — every orientation, location, and runout control means nothing until the reference system is fixed. The strongest design habit these guides reinforce: **choose datum features that mirror how the part actually mounts in its assembly**. A DRF that matches function makes inspection fixtures obvious and measurements meaningful; a DRF chosen for drafting convenience produces numbers that don't predict whether the part works."
  },
  "content": [{
    "type": "p",
    "text": "Ask three inspectors to measure a hole's location 'from the edge' and you can get three answers — which edge, held how, measured from where? GD&T eliminates the ambiguity with the **datum reference frame (DRF)**: a coordinate system, fixed by the part's own designated features, from which all referenced measurements originate. One DRF, one setup, one answer."
  }, {
    "type": "h3",
    "text": "Three Words That Aren't Interchangeable"
  }, {
    "type": "ul",
    "items": ["**Datum feature** — the real, physical, imperfect surface/hole/slot on the part, labeled with a boxed letter (the datum feature symbol) on the drawing.", "**Datum** — the theoretically perfect plane, axis, or point *derived from* that feature. Datums are abstractions; you can't touch one.", "**True geometric counterpart** (2018 term; previously 'datum feature simulator') — the physical or mathematical perfect-form embodiment used to establish the datum: the granite surface plate, the expanding gage pin, the CMM's fitted plane."]
  }, {
    "type": "p",
    "text": "The part's imperfect datum feature contacts the perfect counterpart (part sits on surface plate); the datum is derived from that contact. When a supposedly-flat datum feature is convex and **rocks**, 2009-era practice allowed 'find a stable candidate'; **Y14.5-2018 defines a single default: constrained least-squares stabilization** — the part is adjusted to the unique solution minimizing separation from the counterpart. In practice: shimming per procedure, or the algorithm in Y14.5.1 executed by CMM software."
  }, {
    "type": "h3",
    "text": "Six Degrees of Freedom, Three Planes"
  }, {
    "type": "p",
    "text": "A rigid part floating in space can translate along X, Y, Z and rotate about all three (u, v, w) — six degrees of freedom (DOF). A full DRF locks all six using three mutually perpendicular datum planes. The classic **3-2-1 arrangement** shows why precedence exists:"
  }, {
    "type": "table",
    "headers": ["Datum", "Contact", "DOF constrained", "Running total"],
    "rows": [["Primary (A)", "3 points minimum (a plane)", "1 translation + 2 rotations", "3 of 6"], ["Secondary (B)", "2 points (a line/edge)", "1 translation + 1 rotation", "5 of 6"], ["Tertiary (C)", "1 point", "1 translation", "6 of 6"]]
  }, {
    "type": "p",
    "text": "**Order is not decorative.** The primary datum feature must make full stable contact first; the secondary is constrained only in the freedoms the primary left open; the tertiary takes what remains. Reorder A|B|C into B|A|C and the fixture setup changes, the derived frame changes, and the same physical part can pass one scheme and fail the other. Datum features of size (a hole, a slot) constrain differently — a hole as secondary can lock two translations at once, a slot as tertiary clocks the remaining rotation — which is the standard casting/housing pattern: face primary, bore secondary, slot tertiary."
  }, {
    "type": "h3",
    "text": "Choosing Datum Features Like a Designer"
  }, {
    "type": "ul",
    "items": ["**Function first** — pick the surfaces that locate the part in its assembly (mounting face, locating bore, clocking slot). The DRF should mimic how the part is actually constrained in service.", "**Assembly order as precedence order** — the surface that seats first is primary; what locates next is secondary.", "**Inspectable** — accessible, large enough to fixture on, physically identifiable (mirror-symmetric parts need the datum feature explicitly marked).", "**Stable** — datum features themselves usually carry form/orientation controls (flatness on A; perpendicularity-to-A on B) so the reference system is trustworthy."]
  }],
  "quizzes": [{
    "question": "What is the difference between a datum feature and a datum?",
    "options": ["They are two names for the same thing, used interchangeably in Y14.5", "A datum is the physical surface; a datum feature is its mathematical idealization", "A datum feature is the real, imperfect physical feature on the part; the datum is the theoretically perfect plane/axis/point derived from it via a true geometric counterpart", "Datum features exist only on drawings, while datums exist only on CMMs"],
    "correct": 2,
    "explanation": "The distinction carries the whole system: real imperfect feature (datum feature) → perfect-form contacting embodiment (true geometric counterpart: surface plate, gage pin, fitted plane) → derived perfect reference (datum). Measurements reference the derived perfect datum, not the wavy physical surface."
  }, {
    "question": "Why does datum precedence (A then B then C) change measurement results if reordered?",
    "options": ["It doesn't — precedence is an administrative convention with no physical effect", "Because the primary seats first with full contact and constrains the most freedoms; each later datum only constrains what's left, so a different order produces a different physical setup and a different derived frame", "Because alphabetical order is required by the standard and B|A|C is illegal", "Because the primary datum always has the tightest tolerance on the drawing"],
    "correct": 1,
    "explanation": "Precedence is fixturing order. Seat on A fully (3 DOF), slide against B with what movement remains (2 DOF), stop against C (1 DOF). Swap the order and the part sits differently against the counterparts — same part, different frame, potentially different pass/fail. Letters need not be alphabetical in the FCF; order of listing is what counts."
  }, {
    "question": "Per Y14.5-2018, what happens by default when a planar primary datum feature is convex and rocks on the surface plate?",
    "options": ["The part is rejected outright — rocking datum features are nonconforming by definition", "The inspector may rock the part to whichever position makes the most features pass", "The datum moves to the next feature in the FCF and the rocking feature is ignored", "The part is stabilized to the single constrained least-squares solution that minimizes separation between the feature and its true geometric counterpart"],
    "correct": 3,
    "explanation": "2018 replaced the older 'candidate datum' flexibility with one default answer: constrained least-squares stabilization (formally defined in Y14.5.1, executed by shimming procedure or CMM software). One unique setup means repeatable measurements. Rocking indicates form error but doesn't automatically reject the part — the datum feature's own flatness callout governs that."
  }]
}, {
  "phase": "Phase 1",
  "phaseColor": "#c84b11",
  "title": "The Feature Control Frame — Reading the Language",
  "subtitle": "Decode any GD&T callout like a sentence: symbol, zone, value, modifiers, datums — plus composite frames at a glance.",
  "time": "35 min",
  "type": "Foundations",
  "video": {
    "id": "N346OP-_u-Q",
    "title": "GD&T Symbols, Feature Control Frames & Engineering Drawings — explained"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "ASME GDTP handbook: separate 2009 and 2018 reference outlines",
      "url": "https://www.asme.org/getmedia/66818105-23a1-494c-9241-fec99ccebd02/gdtp_2009_2018_applicant-information-handbook_final.pdf"
    }, {
      "label": "ASME Y14 standards: confirm the edition invoked on your drawing",
      "url": "https://www.asme.org/codes-standards/y14-standards"
    }],
    "expansion": "A feature control frame reads left-to-right as a structured instruction: *what kind of control → how big a zone (and what shape) → under what material condition → measured from which references, in which order, at which boundaries*. The symbol reference is worth bookmarking, but fluency comes from translation practice: take any FCF and say the sentence aloud. If you can't say it, you can't inspect it — and neither can your supplier."
  },
  "content": [{
    "type": "p",
    "text": "Every geometric requirement on an engineering drawing lives inside a rectangular **feature control frame (FCF)**. When a print reviewer misses one detail — a datum left inside a flatness frame, or two stacked frames where a composite was intended — the machine shop either stalls on a Request for Information (RFI) or builds an over-constrained inspection fixture that inflates unit cost. Read an FCF left to right like a sentence, and you can verify in seconds what a supplier is actually being asked to hold."
  }, {
    "type": "h3",
    "text": "Anatomy, Left to Right"
  }, {
    "type": "table",
    "headers": ["Compartment", "Contains", "Example / meaning"],
    "rows": [["1. Characteristic (box 1)", "One of the 12 geometric symbols in ASME Y14.5-2018 (14 in Y14.5-2009 / ISO 1101)", "⌖ position, ⏥ flatness, ⌓ profile of a surface, ⟂ perpendicularity…"], ["2a. Zone shape (box 2)", "⌀ if the zone is cylindrical; S⌀ spherical; nothing = parallel planes/boundary", "⌀0.2 → cylindrical zone 0.2 across; 0.2 alone → two planes 0.2 apart"], ["2b. Tolerance value (box 2)", "The zone size, in drawing units", "Total zone width/diameter — not ±"], ["2c. Material condition modifier (box 2)", "Ⓜ Maximum Material Condition (MMC), Ⓛ Least Material Condition (LMC), or blank — Regardless of Feature Size (RFS) is default", "Ⓜ → bonus tolerance as size departs from MMC (Lesson 9)"], ["3+. Datum references (boxes 3+)", "Datums in precedence order, each optionally with Ⓜ maximum material boundary (MMB) / Ⓛ least material boundary (LMB) modifiers (blank = regardless of material boundary, RMB, the default)", "|A|B|C| → measure in the A-then-B-then-C frame"]]
  }, {
    "type": "p",
    "text": "Read this callout: **⌖ | ⌀0.25 Ⓜ | A | B | C** applied to a ⌀6.35 +0.1/0 mm hole located by boxed basic dimensions (under ASME Y14.5-2018). The sentence: *'The axis of this hole must lie within a cylindrical tolerance zone ⌀0.25 mm when the hole is at maximum material condition (⌀6.35 mm) — with bonus tolerance allowed as it departs toward LMC (larger) — with the zone centered at true position (the exact basic-dimension location) established from datum reference frame A primary, B secondary, C tertiary.'* Every element of that sentence came from a compartment."
  }, {
    "type": "h3",
    "text": "Which Controls Need Datums?"
  }, {
    "type": "ul",
    "items": ["**Never** — form controls (straightness, flatness, circularity, cylindricity) compare a feature only to itself. A datum in a flatness FCF is an error.", "**Always (with narrow pattern exceptions for position)** — orientation (perpendicularity, parallelism, angularity) and runout always require at least one datum reference; single-segment position also requires datums when locating a feature or pattern to the part, and omitting them there will (rightly) trigger an RFI from the shop. (Exceptions: a composite position frame's lower feature-relating segment—or a datum-less single-segment position frame on a multi-feature pattern or coaxial pair—may omit datums when controlling only feature-to-feature spacing/alignment.)", "**Optional** — profile works both ways: datum-less profile controls pure form; datum-referenced profile controls form + orientation + location together (Lesson 10)."]
  }, {
    "type": "h3",
    "text": "Stacked & Composite Frames"
  }, {
    "type": "p",
    "text": "Two frames sharing one characteristic symbol form a **composite** control (common for position and profile). The pattern to internalize now, detailed in Lesson 8: the **top segment locates and orients the pattern (or surface)** relative to its datum frame; the **bottom segment refines** the feature-to-feature relationship or surface profile form (and orientation *only* to any repeated datums) within a tighter zone — it does *not* re-locate to the datums. Two separate single-segment frames stacked (each with its own symbol) mean two independent requirements, where each frame's listed datums govern both orientation and location as applicable. Visually similar, functionally different — the shared-symbol detail is the tell."
  }, {
    "type": "p",
    "text": "One more habit: an FCF controls the feature it's attached to — leader to a surface controls the surface; placed with a size dimension, it controls the feature of size (its axis or center plane). Where the frame attaches changes what the tolerance zone constrains. When you review a drawing, trace every FCF to its feature before interpreting anything."
  }, {
    "type": "p",
    "text": "**Drawing-review takeaway & scope:** Before releasing a print, read every FCF aloud left to right and trace its attachment to either a surface or a feature of size. This lesson follows **ASME Y14.5-2018** (12 symbols; legacy Y14.5-2009 drawings and current ISO 1101 drawings retain concentricity and symmetry for 14) and covers the zone-shape symbols (⌀, S⌀) and the core material-condition modifiers (Ⓜ, Ⓛ); MMC bonus math comes in Lesson 9, the Ⓤ unequally disposed profile modifier in Lesson 10, and Ⓟ projected tolerance zones in Lesson 12; other specialized modifiers (e.g., Ⓕ free state, Ⓣ tangent plane) are outside this course's core scope. Saying 'the axis lies in the zone' is introductory shorthand; Lesson 9 shows how a feature at Ⓜ is actually checked against its virtual-condition boundary."
  }],
  "quizzes": [{
    "question": "In the callout ⌖|⌀0.25Ⓜ|A|B|C, what does the ⌀ in the second compartment signify?",
    "options": ["The tolerance zone is cylindrical — ⌀0.25 across — rather than two parallel planes 0.25 apart", "The feature being controlled must itself be a drilled hole", "The tolerance applies only to the hole's diameter, not its location", "The datum features must all be cylindrical"],
    "correct": 0,
    "explanation": "The zone-shape symbol describes the tolerance zone's geometry. ⌀ makes the position zone a cylinder centered at true position — the functionally correct shape for a hole's axis. Without ⌀, the zone defaults to two parallel planes, which is used for slots/tabs. It says nothing about datum shapes and doesn't replace the hole's separate size tolerance."
  }, {
    "question": "A flatness feature control frame on a drawing references datum A. What's wrong?",
    "options": ["Nothing — flatness to a datum is how parallelism is specified", "Flatness is a form control that compares the surface only to itself; it never takes a datum reference. A datum in a flatness FCF is a drawing error", "The datum should be listed before the tolerance value, not after", "Flatness requires two datums minimum, so one is insufficient"],
    "correct": 1,
    "explanation": "Form controls (straightness, flatness, circularity, cylindricity) define self-referential zones that float free of any datum — for flatness, two parallel planes at any orientation that just contain the surface; for circularity, two concentric circles in each cross-section; for cylindricity, two coaxial cylinders. Referencing a datum contradicts that definition (a datum-oriented pair of planes is parallelism, a different control). Y14.5 prohibits datum references on form controls."
  }, {
    "question": "In a composite position frame (one ⌖ symbol spanning two segments), what does the bottom segment control?",
    "options": ["The location of the whole pattern relative to the datum reference frame, same as the top", "Only the size tolerance of the features in the pattern", "The feature-to-feature spacing (and orientation to repeated datums) within a tighter zone — a refinement that does not re-locate the pattern to the datums", "The surface finish requirements for the pattern's features"],
    "correct": 2,
    "explanation": "Composite frames split responsibilities: top segment = pattern-locating (full datum relationship), bottom segment = feature-relating (tighter zone governing spacing within the pattern; repeated datums constrain orientation only). This is exactly what lets you hold a bolt pattern tightly to itself while allowing the whole pattern generous location freedom — an assembly-realistic allocation two single frames can't express as economically."
  }]
}, {
  "phase": "Phase 2",
  "phaseColor": "#1c4a7a",
  "title": "Form Tolerances",
  "subtitle": "Straightness, flatness, circularity, cylindricity — the four datum-less controls that govern a feature's own shape.",
  "time": "35 min",
  "type": "Form & Orientation",
  "video": {
    "id": "_3XSL40pJnM",
    "title": "GD&T Beginner's Guide — symbols & controls explained (GaugeHow)"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "Flatness explained in depth (Fractory)",
      "url": "https://fractory.com/flatness-gdt-explained/"
    }, {
      "label": "Form controls & zone geometries (Xometry)",
      "url": "https://xometry.pro/en/articles/geometric-dimensioning-and-tolerancing-gdt/"
    }],
    "expansion": "The four form controls scale in dimensionality: straightness governs a line, flatness a whole surface, circularity one cross-section's ring, cylindricity the entire cylinder skin. Two things matter beyond the definitions: form controls **never reference datums** (the zone floats to best-fit the feature itself), and a form tolerance on a feature governed by Rule #1 must be **tighter than the size tolerance** — otherwise the size limits already control form better and the callout is dead weight (next lesson)."
  },
  "content": [{
    "type": "p",
    "text": "Form tolerances answer one question: **how much may this feature deviate from its own ideal shape** — regardless of where it is or how it's tilted. No datums, ever: the tolerance zone is free to float and orient itself to best fit the actual feature. There are four, and they pair up neatly by dimensionality."
  }, {
    "type": "h3",
    "text": "The Four Controls"
  }, {
    "type": "table",
    "headers": ["Control", "Zone", "Governs", "Typical use"],
    "rows": [["Straightness (⏤)", "Two parallel lines (surface elements) or a cylinder ⌀ (axis/derived median line)", "One line element at a time — or the axis", "Shafts that must not bow; ways and rails"], ["Flatness (⏥)", "Two parallel planes", "An entire surface at once", "Sealing faces, mating/mounting surfaces, gasket lands"], ["Circularity (○)", "Two concentric circles, per cross-section", "Each circular slice independently", "Bearing seats, O-ring glands"], ["Cylindricity (⌭)", "Two coaxial cylinders", "The whole cylindrical surface: roundness + straightness + taper together", "Hydraulic bores, precision pins"]]
  }, {
    "type": "p",
    "text": "The pairings: **flatness is to straightness what cylindricity is to circularity** — the surface-wide version of the line-wise control. Circularity checks each slice in isolation (a tapered cone can be perfectly circular at every section); cylindricity catches taper, bow, and out-of-round in one zone. That's why a hydraulic bore takes cylindricity: a bore that's round at every slice but tapered will still leak."
  }, {
    "type": "h3",
    "text": "Surface Straightness vs. Axis Straightness — the Trap"
  }, {
    "type": "p",
    "text": "Where the straightness FCF attaches changes its meaning entirely. Pointed at the **surface** (leader to the side of a shaft): each longitudinal line element must lie between two parallel lines — and Rule #1's perfect-form envelope still applies. Attached to the **size dimension** (with a ⌀ in the tolerance): the **derived median line (axis)** must fit in a cylindrical zone — and this is one of the explicit overrides of Rule #1: the part may violate the perfect-form-at-MMC boundary, because you've chosen to control the axis directly instead. Axis straightness with Ⓜ even earns bonus tolerance. Same symbol, profoundly different requirements."
  }, {
    "type": "h3",
    "text": "Using Form Controls Well"
  }, {
    "type": "ul",
    "items": ["**Datum features carry them** — the most common flatness callout in the wild is on datum feature A, making the primary reference trustworthy before anything measures from it.", "**Tighter than size, or pointless** — under Rule #1, size limits already cap form error at the size tolerance; a form callout equal to or looser than size adds nothing (Lesson 6).", "**Form ≠ finish** — flatness is macro shape; surface roughness (Ra) is micro texture. A surface can be flat and rough, or warped and mirror-smooth. Separate specs, both may be needed.", "**Per-unit flatness** (e.g., 0.1 per 25×25) tames gradual warp on large plates without demanding impossible total flatness — a common aerospace panel technique."]
  }],
  "quizzes": [{
    "question": "A hydraulic bore must not leak. It's specified with circularity ○0.01. The bore is round within 0.01 at every cross-section but tapers 0.05 end to end. What happened?",
    "options": ["The circularity spec is violated because taper is a roundness error", "The bore passes circularity — which checks each slice independently and never sees taper. Cylindricity was the control that would have caught it", "The bore fails automatically because taper violates every form control", "Nothing can control taper except a datum-referenced orientation callout"],
    "correct": 1,
    "explanation": "Circularity's zone is two concentric circles evaluated per cross-section; a cone passes beautifully. Cylindricity's zone is two coaxial cylinders over the full surface — it simultaneously limits out-of-round, bow, and taper. Choosing the right form control means knowing which failure mode threatens function. (Size limits under Rule #1 also cap taper — if the size tolerance is tight enough.)"
  }, {
    "question": "Why do form tolerances never reference datums?",
    "options": ["Because datums hadn't been invented when form controls were standardized", "They do — a datum is required whenever the surface is critical", "Because form compares a feature only to itself: the tolerance zone floats and orients to best fit the actual feature, so an external reference is meaningless and prohibited", "Because form tolerances apply only to features of size, which cannot serve as datums"],
    "correct": 2,
    "explanation": "A flatness zone is two parallel planes at whatever orientation best contains the surface — tilt is irrelevant, only shape counts. Pin that zone to a datum and you've specified parallelism or perpendicularity instead (orientation controls, Lesson 7). Y14.5 prohibits datum references in form FCFs."
  }, {
    "question": "A straightness callout of ⌀0.1 is placed with the size dimension of a shaft (not pointed at its surface). What is being controlled, and what's special about it?",
    "options": ["Each surface line element, within two parallel lines 0.1 apart, with Rule #1 fully in force", "The shaft's roundness at each cross-section, within an annular zone 0.1 wide", "The shaft's total runout relative to its own axis", "The derived median line (axis), within a ⌀0.1 cylindrical zone — one of the explicit overrides of Rule #1's perfect-form envelope, and eligible for a Ⓜ bonus"],
    "correct": 3,
    "explanation": "Placement is meaning. With the size dimension + ⌀ zone, straightness governs the axis, and Y14.5 explicitly releases the perfect-form-at-MMC envelope: a bowed shaft may exceed the MMC boundary as long as its axis stays in the zone (and local size holds). Pointed at the surface instead, it's line elements between parallel lines with Rule #1 intact. Misreading this one attachment detail flips accept/reject decisions."
  }]
}, {
  "phase": "Phase 2",
  "phaseColor": "#1c4a7a",
  "title": "Rule #1 & the Envelope Principle",
  "subtitle": "How size limits already police form: perfect form at MMC, the RFS default, and when the envelope is deliberately broken.",
  "time": "30 min",
  "type": "Form & Orientation",
  "video": {
    "id": "ZN1LWcIURJI",
    "title": "Datums, Part Immobilization & Actual Mating Envelopes — university lecture"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "GD&T fundamental rules & envelope requirement (Engineer's guide)",
      "url": "https://mechanicalengineeringprojects.net/gdt-explained-a-complete-engineers-guide-to-geometric-dimensioning-and-tolerancing/"
    }, {
      "label": "ASME Y14.5 overview incl. ASME-vs-ISO defaults (Sigmetrix)",
      "url": "https://www.sigmetrix.com/blog/ultimate-guide-to-asme-y14.5"
    }],
    "expansion": "Rule #1 is why a bare size tolerance means more in ASME-land than the numbers suggest: the MMC limit buys you a perfect-form boundary for free. The critical cross-border trap flagged in these guides: **ISO GPS defaults to independency** — size and form are unrelated unless the envelope requirement Ⓔ is invoked. The same numeric callout on an ASME print and an ISO print accepts different parts. Know which world your drawing lives in before you argue with a supplier."
  },
  "content": [{
    "type": "p",
    "text": "Before adding any geometric control, understand what a plain size tolerance already does — because in ASME Y14.5 it does more than bound diameters. **Rule #1 (the envelope principle, a.k.a. Taylor principle):** for a regular feature of size, the limits of size control form too. The feature's surface may not violate a **boundary of perfect form at MMC**, and as actual size departs from MMC toward LMC, form error may grow — up to the full size tolerance at LMC."
  }, {
    "type": "h3",
    "text": "What That Means Physically"
  }, {
    "type": "p",
    "text": "For a pin ⌀10.0 ±0.1, MMC is ⌀10.1 and LMC is ⌀9.9. For this regular feature of size under Rule #1, imagine a perfect ⌀10.1 cylindrical boundary over the controlled length; the entire surface must fit that boundary and local sizes must remain within limits. A short ring passed over sections is not proof that a long pin fits one full-length straight envelope. The 0.2 mm size difference between LMC and MMC is diametral clearance, not a universal allowable bow. For a hole of the same limits, a perfect ⌀9.9 internal boundary must remain clear."
  }, {
    "type": "ul",
    "items": ["**Functional consequence:** use a properly designed GO check over the controlled length for the envelope; check local size limits separately. Assume the invoked drawing does not override Rule #1.", "**Design consequence:** a separate form callout may control a distinct surface, a different error, or tighter form than the size envelope allows at the resulting size. Do not compare the values without first identifying the zone and feature.", "**Local size still rules:** every 2-point diameter check must be within limits regardless of envelope games."]
  }, {
    "type": "h3",
    "text": "Rule #2 — RFS for tolerances, RMB for datum references"
  }, {
    "type": "p",
    "text": "**Rule #2, ASME Y14.5-2018:** where the material modifiers are applicable and not specified, the geometric tolerance is **regardless of feature size (RFS)** and the datum feature reference is **regardless of material boundary (RMB)**. RFS means no size-based bonus from that tolerance. RMB addresses how the datum feature is simulated, not the allowed size or location of the controlled feature. For example, an appropriate variable simulator may expand to establish contact with a datum hole while respecting datum precedence. A datum reference and a tolerance value do different jobs."
  }, {
    "type": "h3",
    "text": "When the Envelope Is Deliberately Broken"
  }, {
    "type": "ul",
    "items": ["**Axis straightness on a feature of size** (Lesson 5) — the drawing chooses to control the median line directly; the perfect-form envelope no longer applies.", "**The independency symbol Ⓘ** — 2018's explicit opt-out: size and form decoupled for that feature. Used where envelope conformance is meaningless or wasteful.", "**Stock and flexibility** — bar/sheet/tubing in the as-furnished condition, and features flagged as free-state/restrained on flexible parts, sit outside Rule #1's promise.", "**Straightness/flatness of a derived median plane** on non-cylindrical features of size — same logic as axis straightness."]
  }, {
    "type": "p",
    "text": "And the mirror-image trap: **ISO GPS defaults the other way** — independency, with the envelope invoked per-feature via Ⓔ. An ASME-trained reviewer assuming envelope on an ISO print (or vice versa) will accept parts the other system rejects. The drawing's declared standard decides."
  }],
  "quizzes": [{
    "question": "A pin is dimensioned ⌀10.0 ±0.1 with no geometric callouts (ASME drawing). A produced pin measures ⌀10.1 at every 2-point check but is bowed 0.05 along its length. Conforming?",
    "options": ["Yes — every measured size is within limits, and no straightness was specified", "No — at MMC (⌀10.1) Rule #1 permits zero form error: the bowed pin violates the perfect-form-at-MMC envelope (it won't fit one perfect full-length ⌀10.1 cylinder)", "Yes — Rule #1 applies only to holes, never to pins", "It depends on the pin's surface finish specification"],
    "correct": 1,
    "explanation": "A pin at MMC has no form allowance under the perfect-form-at-MMC envelope. At a smaller local size, some form variation may be possible, but compliance is still judged against one full-length cylindrical boundary and all applicable local size limits. The numerical diameter clearance does not by itself establish allowable bow."
  }, {
    "question": "What does Rule #2 establish?",
    "options": ["That every feature control frame must contain at least one datum reference", "That MMC is assumed on all position tolerances unless stated otherwise", "Where the modifiers are applicable, geometric tolerances default to RFS and datum feature references to RMB unless specified otherwise.", "That all dimensions apply at 20°C in the free state"],
    "correct": 2,
    "explanation": "RFS is the tolerance default, so the stated tolerance does not gain size-based bonus. RMB is the datum feature reference default. Applicable explicit material modifiers change those respective rules; do not conflate the tolerance and the datum boundary."
  }, {
    "question": "The same shaft drawing is produced once citing ASME Y14.5 and once citing ISO GPS, identical numbers, no modifiers. What differs?",
    "options": ["Nothing — ASME and ISO tolerancing are numerically and behaviorally identical", "The ISO version applies tolerances only at 25°C instead of 20°C", "The ASME version cannot use datum references on the shaft", "Default coupling of size and form: ASME applies the envelope (Rule #1) by default; ISO defaults to independency, requiring Ⓔ to invoke the envelope — so the ISO print accepts bowed-at-MMC parts the ASME print rejects"],
    "correct": 3,
    "explanation": "This is the classic cross-standard trap. ASME: envelope by default, opt out with Ⓘ. ISO: independency by default, opt in with Ⓔ. Same numbers, different accepted geometry. On multinational supply chains, the drawing's declared governing standard is a functional requirement — not a formality."
  }]
}, {
  "phase": "Phase 2",
  "phaseColor": "#1c4a7a",
  "title": "Orientation Tolerances",
  "subtitle": "Perpendicularity, parallelism, angularity — controlling tilt against the datum frame, and what orientation quietly does to form.",
  "time": "35 min",
  "type": "Form & Orientation",
  "video": {
    "id": "6iX7mp3QMYQ",
    "title": "Parallelism at MMC — orientation with bonus tolerance, worked calculations"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "Orientation controls with zone examples (Xometry)",
      "url": "https://xometry.pro/en/articles/geometric-dimensioning-and-tolerancing-gdt/"
    }, {
      "label": "FCFs, datums & the control hierarchy (Turn2Engineering)",
      "url": "https://turn2engineering.com/mechanical-engineering/mechanical-design/gdt"
    }],
    "expansion": "The three orientation symbols are one control at three angles: parallelism (0°), perpendicularity (90°), angularity (any basic angle). Two rules to internalize: orientation **always needs a datum** (tilt is meaningless without a reference), and an orientation zone on a surface **also caps that surface's form** — two parallel planes 0.1 apart can't contain a surface wavier than 0.1. That hierarchy (location ⊃ orientation ⊃ form) is why a refinement must impose a tighter requirement on the characteristic it refines. For the same surface, a flatness requirement that is looser than the surface parallelism zone adds no form restriction."
  },
  "content": [{
    "type": "p",
    "text": "Orientation tolerances control **angular relationships**: how much a surface, axis, or center plane may tilt relative to a datum. All three symbols define the same kind of zone — the difference is only the basic angle between the zone and the datum."
  }, {
    "type": "table",
    "headers": ["Control", "Basic angle", "Typical zone", "Classic application"],
    "rows": [["Perpendicularity (⟂)", "90°", "Two parallel planes (surface) or a ⌀ cylinder (axis), square to the datum", "Bore axis square to a mounting face; datum feature B square to A"], ["Parallelism (∥)", "0°", "Two parallel planes parallel to the datum", "Opposite bearing faces; rails parallel to a base"], ["Angularity (∠)", "Any basic ∠", "Two parallel planes at the basic angle to the datum", "Dovetails, drafted lugs, angled interface pads"]]
  }, {
    "type": "p",
    "text": "Note what the zone is **not**: angularity's tolerance is not ±degrees. All orientation zones are linear-width zones (planes 0.2 apart, or a ⌀0.2 cylinder) held at a *basic* angle. This keeps the control measurable — indicator sweep or CMM fit — instead of arguing about angle measurement conventions."
  }, {
    "type": "h3",
    "text": "Surface vs. Axis Application"
  }, {
    "type": "p",
    "text": "Like straightness, orientation changes meaning with attachment. On a **surface**: the whole surface must lie between two planes oriented at the basic angle to the datum — and because the surface must fit between those planes, its **flatness is simultaneously limited** to the same value. On a **feature of size** (with the size dimension, ⌀ zone): the axis or center plane must fit inside a cylinder or plane-pair oriented to the datum — the go-to control for 'this hole must be square to the face it's drilled into,' and eligible for Ⓜ bonus when the requirement is assembly (as the lesson video works through for parallelism at MMC)."
  }, {
    "type": "h3",
    "text": "The Refinement Hierarchy"
  }, {
    "type": "p",
    "text": "Controls nest: a **location** tolerance (position/profile-with-datums) also limits orientation and form within its zone; an **orientation** tolerance also limits form. So refinement flows one direction — each lower-level control must be **tighter** than the level above it, or it's noise:"
  }, {
    "type": "ul",
    "items": ["Legit: position ⌀0.5 to |A|B|C|, plus perpendicularity ⌀0.2 to |A|, plus (rarely needed) axis straightness ⌀0.1 — each refines the last.", "Broken: parallelism 0.1 with flatness 0.2 on the same face — the parallelism zone already holds the surface flatter than 0.2; the flatness callout is dead ink.", "Broken worse: perpendicularity 0.05 refining a position of ⌀0.05 — refinement that doesn't refine invites RFIs and inspection disputes.", "Datum features are the biggest orientation customers: B gets perpendicularity to A, C gets perpendicularity to A and B — that's what makes the frame mutually square and trustworthy."]
  }, {
    "type": "p",
    "text": "Design habit: reach for orientation when the function is *angular seating or squareness* and location is otherwise loose — a valve face that must sit square for sealing, a rail that must run parallel for a carriage. If the feature also needs locating, position or profile probably owns the job and orientation becomes the refinement, not the headline."
  }],
  "quizzes": [{
    "question": "A face carries parallelism 0.1 to datum A. Separately, its flatness is specified 0.2. What's wrong?",
    "options": ["Nothing — parallelism and flatness are independent controls that never interact", "The flatness callout is meaningless: fitting between two parallel planes 0.1 apart already limits the surface's flatness to 0.1, so a looser flatness of 0.2 can never govern", "The parallelism must be removed — flatness always takes precedence over orientation", "The two callouts must be merged into a single composite frame to be legal"],
    "correct": 1,
    "explanation": "An orientation zone on a surface contains the whole surface, so it caps form at the zone width as a side effect. Refinements must tighten: flatness 0.05 under parallelism 0.1 works; flatness 0.2 over parallelism 0.1 is dead ink (and signals the designer didn't understand the hierarchy). The same nesting logic applies at every level: location ⊃ orientation ⊃ form."
  }, {
    "question": "How is the tolerance zone for angularity at a 30° basic angle defined?",
    "options": ["The surface may deviate ±the stated value in degrees from 30°", "A cone of the stated angular half-width centered on the 30° direction", "Two parallel planes the stated linear distance apart, held at exactly 30° (basic) to the datum — the tolerance is a width, not an angle", "A single plane at 30° that the surface must touch at three points"],
    "correct": 2,
    "explanation": "All orientation zones are linear-width zones at a fixed basic angle — never ±degrees. This makes verification a height-variation sweep or CMM plane-fit rather than a protractor argument, and it means the permissible angular error naturally scales with feature length (same 0.2 zone allows less angular tilt on a long surface than a short one), which usually matches function."
  }, {
    "question": "A ⌀8 hole must be square to mounting face A so a dowel assembles freely; its location is otherwise generous. Which is the most functionally apt primary control?",
    "options": ["Flatness on the hole's internal surface", "Circularity on the hole with a tight tolerance", "Angularity to datum A at 45°", "Perpendicularity, applied to the hole's axis (⌀ zone) referencing A — with Ⓜ if the requirement is purely assembly clearance"],
    "correct": 3,
    "explanation": "The functional need is squareness of an axis to a face: that's axis perpendicularity with a cylindrical zone to datum A. Adding Ⓜ fits an assembly-driven requirement (bigger hole → more tilt tolerable → bonus, Lesson 9) and enables simple functional gaging. Form controls don't address tilt, and 45° angularity is the wrong basic angle for square."
  }]
}, {
  "phase": "Phase 3",
  "phaseColor": "#1a6b3c",
  "title": "Position Tolerancing — The Workhorse",
  "subtitle": "True position: basic dimensions + cylindrical zones, hole patterns, axis vs. surface interpretation, and composite frames.",
  "time": "40 min",
  "type": "Location & Profile",
  "video": {
    "id": "ch7XdSXsvtY",
    "title": "The MMC modifier with Position — ASME Y14.5-2018, with calculations"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "True position — the complete guide (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/true-position/"
    }, {
      "label": "Avoiding tolerance stacks with position + basic dims (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/avoiding-tolerance-stacks-with-gdt/"
    }],
    "expansion": "Position is the most-used symbol in GD&T for a reason: paired with basic dimensions and a proper DRF, it locates every feature of a pattern directly to the datums — no chained ± dimensions, **no stack-up by construction**. The bolt-circle example in the second link is the canonical demonstration: basic dims carry zero tolerance; all location tolerance lives in one FCF; every hole answers to the same frame."
  },
  "content": [{
    "type": "p",
    "text": "**Position** controls where a feature of size's axis or center plane lies relative to its **true position** — the theoretically exact location defined by basic dimensions from the datum reference frame. It is GD&T's workhorse: bolt patterns, dowel holes, bosses, slots, tabs — anything that must line up with a mating part."
  }, {
    "type": "h3",
    "text": "The Model"
  }, {
    "type": "ul",
    "items": ["**Basic dimensions** (boxed, zero tolerance) chain from the datums to define each feature's perfect location — and for patterns, the perfect spacing between features.", "**The FCF** defines a tolerance zone centered at that true position: almost always ⌀ (cylindrical) for holes/pins; parallel planes for slots/tabs.", "**The feature's axis** (derived from the actual produced feature) must lie entirely within the zone — for the axis interpretation. The alternate **surface interpretation** requires the feature's surface not to violate a boundary (virtual condition); Y14.5 treats the surface method as the governing one where the two disagree, and it's what functional gages physically check (Lessons 9 and 13).", "**Size is separate.** The hole's ⌀ tolerance lives in the size limits; position governs only location (though with Ⓜ the two start talking — next lesson)."]
  }, {
    "type": "p",
    "text": "Worked read: holes ⌀6.4 +0.15/−0, position ⌖|⌀0.35Ⓜ|A|B|C, located by basic 30 / basic 45 from B and C. Meaning: with the hole at ⌀6.4 (MMC), its axis must sit within a ⌀0.35 cylinder centered exactly (30, 45) in the A|B|C frame; a bigger hole earns proportionally more zone. For a simplified planar calculation with no axis tilt, offset from nominal converts as **actual position deviation = 2×√(Δx² + Δy²)** — the factor of 2 because the zone is a diameter; a radius must not be compared directly with a diametral tolerance."
  }, {
    "type": "h3",
    "text": "Worked check: read a CMM offset without mixing radius and diameter"
  }, {
    "type": "p",
    "text": "A commercial bracket hole at MMC has basic X=30.00, Y=45.00 mm. Use a planar simplification: X=30.09, Y=44.88 mm, axis square to the mounting face, no datum mobility. The offset radius is √(0.09²+0.12²)=0.15 mm; report ⌀0.30 mm and compare to ⌀0.35 mm. The simplified position check passes with 0.05 mm diametral margin. Real acceptance still requires size, full zone/axis as applicable, the datum setup and the inspection decision rule."
  }, {
    "type": "h3",
    "text": "Patterns: Why Position Kills Stack-Up"
  }, {
    "type": "p",
    "text": "With ± chaining, hole 4's location relative to hole 1 accumulates three tolerances. With position, every hole in the pattern is located by basic dimensions to the **same DRF** and holds the **same zone** — feature-to-feature error is bounded by geometry (two zones), not by a chain. One FCF with '4X' covers the whole pattern, and the drawing simultaneously got simpler and less ambiguous. This is the single biggest practical payoff of converting a legacy ± drawing."
  }, {
    "type": "h3",
    "text": "Composite Position — Two Budgets, One Symbol"
  }, {
    "type": "p",
    "text": "Assembly reality: a connector's 4-hole pattern must align tightly **within itself** (the mating connector is rigid) but the whole pattern can drift a little on the panel. Composite position encodes exactly that:"
  }, {
    "type": "ul",
    "items": ["**Top segment (PLTZF** — pattern-locating): e.g. ⌀0.8|A|B|C — where the pattern as a group may sit in the frame.", "**Bottom segment (FRTZF** — feature-relating): e.g. ⌀0.2|A — the tight zones controlling hole-to-hole spacing (basic dims between holes), free to translate as a group; repeated datum A constrains **orientation only** (the tight zones stay square to A but don't re-locate to it).", "Contrast: **two single-segment frames** stacked = both fully locate to their datums independently. The tell is the shared symbol spanning segments (composite) vs. a symbol per frame (two requirements)."]
  }, {
    "type": "p",
    "text": "Design guidance: let the mating interface set the bottom segment (fastener fit governs hole-to-hole) and let the assembly's alignment need set the top. Getting these backwards either scraps good assemblies or passes bad ones."
  }],
  "quizzes": [{
    "question": "A CMM reports a hole's axis at Δx=0.10, Δy=0.10 from true position. The callout is ⌖|⌀0.30|A|B|C (RFS). Does the hole pass on location?",
    "options": ["Yes — each axis deviation (0.10) is below 0.30, so both directions pass", "Yes — actual position deviation = 2×√(0.10²+0.10²) ≈ ⌀0.283, inside the ⌀0.30 zone with little margin; the diametral doubling is the step most people miss", "No — deviations add linearly: 0.10+0.10 = 0.20 used of a 0.15 radial budget", "Cannot be determined without the hole's produced size"],
    "correct": 1,
    "explanation": "Radial offset = √(0.01+0.01) = 0.1414; the zone is a diameter, so compare 2×0.1414 = ⌀0.283 against ⌀0.30 → pass, with 0.017 to spare. Two errors dominate real inspection disputes: comparing per-axis deviations to the diametral zone (option A's logic), and forgetting the ×2 (calling this hole 0.141 'well within' 0.30 when it's actually at 94% of budget). RFS means produced size is irrelevant to the zone — no bonus."
  }, {
    "question": "Why does locating a hole pattern with basic dimensions + one position FCF eliminate tolerance stack-up between the holes?",
    "options": ["Because basic dimensions carry zero tolerance and every hole is located to the same datum reference frame — errors don't chain; each hole answers directly to the frame, bounding hole-to-hole error by two zones rather than a sum", "Because position tolerances are always smaller than ± tolerances", "Because the inspector measures only the first and last hole of a pattern", "It doesn't — stack-up is identical; GD&T just documents it more clearly"],
    "correct": 0,
    "explanation": "With chained ±, each link adds tolerance, so far-apart features accumulate the whole chain. Basic dims put every true position exactly on the frame; the only variation is each feature within its own zone. Worst-case feature-to-feature error is bounded by the two zones regardless of how many features lie between them. Same function, less ambiguity, and usually *more* manufacturable tolerance."
  }, {
    "question": "In a composite position frame, the bottom (feature-relating) segment repeats datum A. What does A do down there?",
    "options": ["Fully re-locates the tight zones to datum A, same as in the top segment", "Nothing — repeated datums in the bottom segment are decorative", "Constrains the orientation of the feature-relating zone framework to A (it stays square/parallel to A) while the framework remains free to translate — location to the datums is only the top segment's job", "Applies datum A's flatness tolerance to every hole in the pattern"],
    "correct": 2,
    "explanation": "That's the composite bargain: bottom segment governs the pattern's internal geometry (spacing via basic dims, in tighter zones) plus orientation to any repeated datums — but never re-establishes location to them. If you need the tight zones independently located to the datums too, you want two single-segment frames, which is a different (and stricter) requirement. The shared-symbol vs. separate-symbols distinction is exactly this."
  }]
}, {
  "phase": "Phase 3",
  "phaseColor": "#1a6b3c",
  "title": "Material Condition Modifiers & Bonus Tolerance",
  "subtitle": "MMC, LMC, RFS — how Ⓜ converts unused size tolerance into location tolerance, virtual condition, and datum shift.",
  "time": "40 min",
  "type": "Location & Profile",
  "video": {
    "id": "-CA5Qapp4qM",
    "title": "Bonus Tolerance / MMC Explained (no math — doughnuts)"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "Maximum Material Condition & bonus (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/maximum-material-condition/"
    }, {
      "label": "MMC & bonus tolerance visualized in 3D (FARO)",
      "url": "https://www.faro.com/en/Resource-Library/Article/gdt-for-beginners-mmc-bonus-tolerance-explained-in-3d"
    }, {
      "label": "Bonus tolerance tables & worked cases (Mechademic)",
      "url": "https://www.school-mechademic.com/blog/gd-t-bonus-tolerance"
    }],
    "expansion": "The FARO 3D visualization is the fastest way to *see* why bonus is legitimate: watch the position zone grow as the pin shrinks from MMC toward LMC while assembly clearance stays guaranteed. The constant through all of it is the **virtual condition boundary** — MMC size combined with the geometric tolerance — which never changes with produced size. That fixed boundary is what a functional gage embodies (Lesson 13) and what mating-part design is actually calculated against."
  },
  "content": [{
    "type": "p",
    "text": "Three material conditions describe *at what produced size* a geometric tolerance applies. Get these right and GD&T starts saving money; get them wrong and either good parts get scrapped or bad ones ship."
  }, {
    "type": "table",
    "headers": ["Condition", "Symbol", "For a hole", "For a pin", "Functional logic"],
    "rows": [["Maximum material", "Ⓜ", "Smallest hole", "Largest pin", "Worst case for assembly/clearance — modifier of choice for fit"], ["Least material", "Ⓛ", "Largest hole", "Smallest pin", "Worst case for remaining material — wall thickness, edge distance"], ["Regardless of feature size", "(default)", "Tolerance fixed at stated value", "Same", "Function doesn't relax with size (press fits, balance, alignment)"]]
  }, {
    "type": "h3",
    "text": "Bonus Tolerance — the Honest Free Lunch"
  }, {
    "type": "p",
    "text": "With Ⓜ on the tolerance: **bonus = |actual mating size − MMC size|**, added to the stated geometric tolerance. Worked example: hole ⌀10.0 +0.2/−0, position ⌀0.1Ⓜ. At ⌀10.0 (MMC) the zone is ⌀0.1. Produced at ⌀10.15: bonus 0.15, zone ⌀0.25. At ⌀10.2 (LMC): zone ⌀0.3. Why this is engineering rather than generosity: a bigger hole genuinely tolerates more location error before the fastener stops fitting — Ⓜ just writes that physics into the acceptance criteria. Parts that would be scrapped under RFS assemble perfectly and now pass. (Mirror image with Ⓛ: bonus accrues departing from LMC, protecting minimum-material functions like thin walls around a bore.)"
  }, {
    "type": "h3",
    "text": "Virtual Condition — the Boundary That Doesn't Move"
  }, {
    "type": "p",
    "text": "While the zone flexes with size, the **virtual condition (VC)** stays put: for a hole, VC = MMC − geometric tol (the largest perfect pin guaranteed to fit); for a pin, VC = MMC + geometric tol (the smallest perfect hole guaranteed to receive it). Hole ⌀10.0+0.2/−0 with ⌀0.1Ⓜ → VC ⌀9.9. Every conforming hole, at any size-plus-bonus combination, clears a perfect ⌀9.9 boundary. **Design mates to VC. Gages are built at VC.** That's the deep reason Ⓜ enables cheap attribute gaging: one fixed boundary checks size and position together."
  }, {
    "type": "h3",
    "text": "Ⓜ on a Datum Reference — Shift, Not Bonus"
  }, {
    "type": "ul",
    "items": ["Ⓜ after a **datum letter** means the datum feature is simulated at a fixed boundary (its MMB) rather than at actual size. As the produced datum feature departs from that boundary, the **part can shift** on the gage — **datum shift**.", "Shift is not bonus: it doesn't enlarge any feature's zone; it lets the whole pattern float relative to the datum boundary. On paper they can rescue the same part, but the math is different and conflating them is a classic inspection-report fight.", "Consider MMB when a fixed functional mating boundary is intended and the invoked rules allow it. A snugly locating feature may instead call for RMB, depending on the function. The finished-part boundary, higher-precedence constraints and other controls govern any mobility; do not add a scalar datum-shift number as bonus to every hole."]
  }, {
    "type": "p",
    "text": "Choose MMC or LMC when the controlling function warrants it, not merely to relax inspection. For a tolerance at RFS, changing size does not earn bonus. For a datum at RMB, the issue is how the datum is established; that is a separate choice."
  }],
  "quizzes": [{
    "question": "Hole ⌀12.0 +0.3/−0, position ⌖|⌀0.2Ⓜ|A|B|C. The hole is produced at ⌀12.2, axis 0.18 (diametral) from true position. Location verdict?",
    "options": ["Fail — 0.18 does not exceed ⌀0.2, but bonus rules require recalculating size first… verdict: fail", "Fail — the zone is fixed at ⌀0.2 and 0.18 exceeds the usable 0.1 radial budget", "Pass — bonus = 12.2 − 12.0 = 0.2, so the zone is ⌀0.2 + 0.2 = ⌀0.4; the 0.18 deviation uses less than half of it", "Cannot evaluate without the mating pin's drawing"],
    "correct": 2,
    "explanation": "MMC for a hole is the smallest size (⌀12.0). Departure = 0.2 → bonus 0.2 → available zone ⌀0.4. Deviation 0.18 passes comfortably. Note the same hole at ⌀12.0 with the same 0.18 deviation would pass too (0.18 < 0.2) — but at 0.25 deviation, only the enlarged hole passes: bonus rescuing a functionally fine part is the whole mechanism."
  }, {
    "question": "What is the virtual condition of a pin ⌀8.0 ±0.1 with perpendicularity ⌀0.05Ⓜ to datum A, and why does it matter?",
    "options": ["⌀8.15 — MMC (8.1) + 0.05: the fixed worst-case boundary the pin presents to a mating hole, unchanged by produced size, which mating design and functional gages are built against", "⌀8.05 — nominal (8.0) + 0.05, the average expected envelope", "⌀7.85 — LMC (7.9) − 0.05, the minimum guaranteed material", "Virtual condition applies only to holes, not pins"],
    "correct": 0,
    "explanation": "External feature: VC = MMC + geometric tolerance = 8.1 + 0.05 = ⌀8.15. Any conforming pin — at any size, using any bonus — stays inside a perfect ⌀8.15 boundary square to A. The mating hole must accommodate ⌀8.15, and a functional gage is a perfect ⌀8.15 hole fixtured on A. The zone flexes; VC never does — that fixity is what makes it the design and gaging currency."
  }, {
    "question": "A position callout reads ⌖|⌀0.3Ⓜ|A|BⓂ|C. What does the Ⓜ after B provide?",
    "options": ["Additional bonus tolerance added to the ⌀0.3 zone as B departs from MMC", "It tightens the tolerance whenever datum feature B is at MMC", "It requires datum feature B to be produced exactly at its MMC size", "Datum shift: B is simulated at a fixed boundary (MMB), and as the produced datum feature departs from it, the part may shift/float on that boundary — the zone size itself is unchanged"],
    "correct": 3,
    "explanation": "Modifier location changes mechanism. Ⓜ in the tolerance compartment → bonus (zone grows with the controlled feature's size departure). Ⓜ on a datum reference → shift (part floats relative to the fixed-size datum boundary; zones don't grow). Both can save a borderline part, but via different math — and only shift moves the whole pattern together. Mixing them up is a recurring source of supplier/customer inspection disputes."
  }]
}, {
  "phase": "Phase 3",
  "phaseColor": "#1a6b3c",
  "title": "Profile Tolerances",
  "subtitle": "Profile of a line and surface: the universal control — form alone or form+orientation+location, unequal disposition, and 2018's dynamic profile.",
  "time": "40 min",
  "type": "Location & Profile",
  "video": null,
  "resource": {
    "type": "reference",
    "items": [{
      "label": "Profile tolerance interpretation & zones (Mechademic)",
      "url": "https://www.school-mechademic.com/blog/gd-t-profile-tolerance"
    }, {
      "label": "Profile in the 2018 revision — U-modifier, dynamic profile (GeoTol)",
      "url": "https://geotol.com/symbol/2018-standards/"
    }, {
      "label": "Profile as the modern location control (Sigmetrix Y14.5 guide)",
      "url": "https://www.sigmetrix.com/blog/ultimate-guide-to-asme-y14.5"
    }],
    "expansion": "Y14.5-2018 leans hard into profile as **the** location control for surfaces — where position locates features of size (axes), profile locates the surfaces themselves against basic geometry. The 2018-specific details worth pinning: unequal disposition is now expressed **only** with the Ⓤ modifier (the old phantom-line method is gone), and the new **dynamic profile** modifier lets form float free of size. If you master one 'advanced' control, make it profile — modern aerospace drawings are increasingly profile-everywhere."
  },
  "content": [{
    "type": "p",
    "text": "**Profile** tolerances bound a surface (or a line element of it) within a zone built around its **true profile** — the exact shape defined by basic dimensions. Because the true profile can be any geometry (flat, curved, sculpted), profile is GD&T's universal adapter: it can control form alone, or form + orientation + location simultaneously, depending on datum references."
  }, {
    "type": "h3",
    "text": "The Two Symbols"
  }, {
    "type": "ul",
    "items": ["**Profile of a surface (⌓)** — a 3D zone: two offset surfaces enveloping the true profile, default **equally disposed** (±half the value). The entire surface must live in the zone. The everyday choice.", "**Profile of a line (⌒)** — a 2D zone applied at each cross-section independently (as straightness is to flatness). For extrusions, airfoil sections, styling lines where each slice matters but slice-to-slice matching is governed elsewhere."]
  }, {
    "type": "h3",
    "text": "The Datum Dial"
  }, {
    "type": "p",
    "text": "Profile's power is what datums switch on. **No datums:** pure form — the zone floats and tilts to best fit (a flexible flatness for curved things). **With datums:** the zone is *fixed in space* at the basic geometry from the frame — the surface must be the right shape, in the right orientation, in the right place, all in one number. That's why one well-chosen profile-to-|A|B|C| callout can replace a thicket of ±, flatness, and angularity callouts on a contoured part — and why 'profile everything, position the holes' is a coherent modern drawing strategy."
  }, {
    "type": "h3",
    "text": "Disposition: Equal, Unequal, Unilateral"
  }, {
    "type": "p",
    "text": "Default disposition is bilateral-equal: 0.5 means ±0.25 about true profile. When function is one-sided — an aerodynamic surface that may fall shy but never proud, a sealing land that may only grow material — 2018's **Ⓤ modifier** states it: **0.5Ⓤ0.1** reads 'total zone 0.5, of which 0.1 lies outside the material (adding material) and 0.4 inside.' 0.5Ⓤ0 is fully unilateral-in; 0.5Ⓤ0.5 fully unilateral-out. The legacy phantom-line convention for showing this was removed in 2018 — on current drawings, Ⓤ is the only game."
  }, {
    "type": "h3",
    "text": "Composite Profile & Dynamic Profile"
  }, {
    "type": "ul",
    "items": ["**Composite profile** mirrors composite position (Lesson 8): top segment locates the surface to the datums; bottom segment holds a tighter form/orientation refinement whose zone may translate. Classic on aero surfaces: location generous, waviness tight.", "**Dynamic profile (2018, △ modifier in the lower segment)** — decouples form from size: the tight lower zone may uniformly *expand or contract* (offset normal to true profile) while maintaining shape. Use case: a molded contour whose exact size may drift with shrinkage but whose form must stay crisp. Before 2018 this requirement had no clean expression.", "Material condition modifiers (Ⓜ/Ⓛ) do **not** apply to profile tolerances themselves — profile controls surfaces, not features of size; there's no size departure to earn bonus from. (Datum references within a profile FCF can still carry boundary modifiers.)"]
  }, {
    "type": "p",
    "text": "Verification note for expectations-setting: profile is CMM/scanner territory — point clouds evaluated against the basic model. That's routine now, but it means the basic geometry must exist as usable math (MBD or fully-defined CAD), which is one more reason profile and model-based definition rose together."
  }],
  "quizzes": [{
    "question": "Profile of a surface 0.8 is applied to a contoured pad with NO datum references. What is controlled?",
    "options": ["The pad's shape, orientation, and location relative to the part's default datums", "Form only: the surface must fit a 0.8-wide zone following the true profile, but the zone may float and tilt to best fit — orientation and location are uncontrolled by this callout", "Nothing — profile without datums is an illegal callout", "Only the pad's surface finish over the contoured region"],
    "correct": 1,
    "explanation": "Datums are profile's dial. Without them, profile is a form control shaped like the true profile (think 'flatness for curved surfaces'). Add |A|B|C| and the same zone locks to the frame, controlling shape + orientation + location at once. Both are legal; they're radically different requirements — checking for datums is step one of reading any profile callout."
  }, {
    "question": "A callout reads ⌓ 0.6Ⓤ0.15 |A|B|. How is the zone disposed about the true profile?",
    "options": ["±0.3 equally about true profile, with 0.15 of extra zone at the edges", "0.6 entirely inside the material, with 0.15 ignored as a note", "Total zone 0.6, with 0.15 disposed outward (adding material) and 0.45 inward from true profile — the Ⓤ value states the outside-material share", "0.6 outside and 0.15 inside the material"],
    "correct": 2,
    "explanation": "Ⓤ's convention: total tolerance first, then the portion in the material-adding direction. 0.6Ⓤ0.15 → 0.15 out, 0.45 in. 0.6Ⓤ0 is fully inside (surface may only lack material); 0.6Ⓤ0.6 fully outside. Since 2018 this modifier is the only sanctioned way to show unequal disposition — the phantom-line alternative was removed."
  }, {
    "question": "What does 2018's dynamic profile modifier (in a composite profile's lower segment) permit that standard composite profile doesn't?",
    "options": ["The lower zone may rotate freely relative to the datums", "The tolerance value may be renegotiated after inspection", "The surface may violate the upper segment's zone as long as form is good", "The tight lower-segment zone may uniformly expand or contract (offset normal to true profile) — controlling form independent of size, so a shrunk-or-grown-but-crisp contour still conforms"],
    "correct": 3,
    "explanation": "Standard composite profile's lower zone can translate/rotate per its datum scheme but keeps fixed size. Dynamic profile adds uniform normal offsetting: shape must be right; scale may drift within the locating segment. It cleanly specifies the molded/cast reality — shrinkage moves size, function needs form — which previously had no honest callout. Upper-segment location must still be met; nothing licenses violating it."
  }]
}, {
  "phase": "Phase 3",
  "phaseColor": "#1a6b3c",
  "title": "Runout & Legacy Controls",
  "subtitle": "Circular vs. total runout for rotating parts — and how to handle concentricity/symmetry when legacy prints put them in front of you.",
  "time": "35 min",
  "type": "Location & Profile",
  "video": null,
  "resource": {
    "type": "reference",
    "items": [{
      "label": "Runout, form & the control families (Xometry)",
      "url": "https://xometry.pro/en/articles/geometric-dimensioning-and-tolerancing-gdt/"
    }, {
      "label": "Why concentricity/symmetry were removed in 2018 (Made to Measure)",
      "url": "https://measuremetrology.com/asme-has-just-released-y14-5-2018-whats-new/"
    }, {
      "label": "Symbol reference incl. runout & legacy symbols (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/gdt-symbols/"
    }],
    "expansion": "Runout is the honest control for rotating hardware because it measures what rotation actually experiences: **surface** wobble about the datum axis — composite of location, orientation, and form error — with a dial indicator, in seconds. That practicality is exactly why 2018 deleted concentricity and symmetry: they demanded expensive derived-median-point gymnastics that runout/position/profile answer functionally. The removal article is a good 5-minute read before you next meet a legacy print."
  },
  "content": [{
    "type": "p",
    "text": "Shafts, spools, rotors, bearing journals: for anything that spins, the functional question is *how much does this surface wobble about the rotation axis?* **Runout** answers it directly — a composite control catching location, orientation, and form error in one indicator reading, always referenced to a **datum axis**."
  }, {
    "type": "h3",
    "text": "Circular vs. Total"
  }, {
    "type": "table",
    "headers": ["Control", "Zone / method", "Catches", "Misses"],
    "rows": [["Circular runout (↗)", "Indicator fixed at one section; part rotated 360°; FIM read per section, each independently", "Out-of-round + eccentricity + local wobble at each slice", "Taper and bow along the length (each slice resets)"], ["Total runout (↗↗)", "Indicator traversed axially while part rotates — one FIM over the entire surface", "Everything circular runout catches PLUS taper, bow, straightness — full-surface composite", "Nothing a rotating surface cares about; costs a traverse setup"]]
  }, {
    "type": "p",
    "text": "Selection logic: a **bearing journal** or seal land where the whole surface must run true → total runout. A **groove shoulder or single land** where only that section's wobble matters → circular runout is cheaper and sufficient. Datum axes for runout are typically established from one bearing journal (or two co-datum journals, |A–B|) — mirror the part's actual rotation supports and the measurement mirrors service."
  }, {
    "type": "h3",
    "text": "The Departed: Concentricity & Symmetry"
  }, {
    "type": "p",
    "text": "Y14.5-2018 **removed** concentricity (◎) and symmetry (⌯). They controlled the locus of **derived median points** — every diametrically-opposed point pair averaged, the cloud of midpoints confined to a zone. Functionally exotic (mass balance of median points, not surface behavior), miserable to inspect (dense opposed-point probing, poor repeatability), and near-universally misapplied by drafters who actually wanted 'runs true' (runout) or 'axis located' (position). The standard finally aligned with what industry measured."
  }, {
    "type": "ul",
    "items": ["**See ◎ on a legacy (2009/1994-cited) print?** It's valid there and means median points, not surface wobble. Options in order: interpret and inspect it faithfully per the cited revision (CMM median-point evaluation); or pursue a drawing change to position/runout with engineering's blessing. What you may NOT do is silently measure runout and call it concentricity — different quantities, different verdicts.", "**Choosing the replacement:** coaxial clearance fit → position (often Ⓜ, gageable); rotating surface truth → runout; sculpted/coaxial surface with form nuance → profile. The 2018 rationale: these three cover every legitimate function the deleted pair claimed.", "**Symmetry translates the same way:** position on the center plane (RFS or Ⓜ per function) replaces ⌯ for slots/tabs."]
  }, {
    "type": "p",
    "text": "One more runout subtlety worth carrying: runout is inherently **RFS** — no Ⓜ, no bonus, ever. A wobble limit doesn't relax because the journal grew; rotation doesn't care. If the function is actually assembly clearance on a static coaxial fit, that's position-Ⓜ's job, not runout's."
  }],
  "quizzes": [{
    "question": "A shaft's bearing surface must run true along its entire length — taper and bow matter, not just per-section wobble. Which control fits, and why not the other runout?",
    "options": ["Total runout: one FIM limit swept over the whole surface catches eccentricity, tilt, out-of-round, taper, and bow together; circular runout evaluates each section independently and lets taper/bow through", "Circular runout: it's the stricter of the two because it's measured more often", "Circularity: roundness at each section is what bearings need", "Concentricity: it remains the preferred coaxiality control in 2018"],
    "correct": 0,
    "explanation": "Circular runout resets at every slice — a tapered journal can pass every section while its surface diverges along the length. Total runout's single zone over the full surface is the complete composite for 'runs true everywhere.' Circularity ignores the datum axis entirely (form only), and concentricity was removed in 2018 — and measured median points, not surface truth, even when it existed."
  }, {
    "question": "You receive a 1994-cited drawing with concentricity ◎0.05 to datum A. Your CMM programmer proposes 'just measure total runout, it's basically the same.' What's correct?",
    "options": ["Agree — 2018 made them formally equivalent for legacy drawings", "Refuse both and reject the drawing as invalid under current standards", "Measure position instead, since it superseded concentricity automatically", "Decline the substitution: on a 1994-cited print, ◎ is a valid requirement on derived median points — inspect it as such per that revision, or pursue a formal drawing change to runout/position; silently substituting a different quantity produces different verdicts"],
    "correct": 3,
    "explanation": "Runout reads surface FIM; concentricity confines averaged opposed-point midpoints — a lobed shaft can pass one and fail the other. Legacy prints govern per their cited revision, so the choices are faithful inspection or a proper engineering change. The 'basically the same' shortcut is exactly the misinterpretation that motivated 2018's cleanup — don't re-enact it in the other direction."
  }, {
    "question": "Why can runout never take an Ⓜ modifier?",
    "options": ["Because runout applies only to internal features, where Ⓜ is meaningless", "It can — Ⓜ on runout is common for clearance-fit journals", "Because runout is defined RFS: it limits surface wobble about the datum axis, and rotational truth doesn't relax as the feature's size departs from MMC — there's no functional basis for bonus. Size-dependent coaxial clearance is position-Ⓜ's job", "Because dial indicators cannot be recalibrated for bonus values"],
    "correct": 2,
    "explanation": "Bonus exists where departing from MMC genuinely relaxes the function (clearance fits). A spinning surface's wobble limit is set by vibration, seal wear, balance — none of which eases because the journal is smaller. Y14.5 accordingly defines runout as RFS-only. When someone reaches for runout-with-Ⓜ, the real requirement is usually static coaxial assembly — reroute it to position Ⓜ and it becomes both legal and gageable."
  }]
}, {
  "phase": "Phase 4",
  "phaseColor": "#b8860b",
  "title": "Tolerance Stack-Up Analysis",
  "subtitle": "Predicting assembly fit before hardware exists: worst-case vs. statistical loops, and how GD&T terms enter the stack.",
  "time": "40 min",
  "type": "Application",
  "video": {
    "id": "6Cb-u0_VQ5s",
    "title": "Avoiding Tolerance Stacks with GD&T (GD&T Basics)"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "Tolerance analysis with GD&T — training outline (Tec-Ease)",
      "url": "https://www.tec-ease.com/gdt-onsite-training-tolerance-stackups.php"
    }, {
      "label": "Applications & tolerance stacks course map (GeoTol)",
      "url": "https://geotol.com/applications-and-stacks/"
    }, {
      "label": "Worked GD&T stack with MMC & Monte Carlo (Blackrock Engineering)",
      "url": "https://www.blackrock-engineering.ca/blog/gdt-and-tolerance-stacking-advanced-techniques/"
    }],
    "expansion": "Stack-up is where tolerancing decisions get audited by arithmetic. The discipline in every serious course (Tec-Ease and GeoTol both build entire multi-day classes on it): draw the **loop** explicitly, assign every contributor a sign and a value, and only then argue about method. Worst-case answers 'can it ever fail?'; RSS answers 'how often?'. The Blackrock walk-through is a good bridge to seeing position-Ⓜ terms and datum shift enter a real loop — the exact skills the capstone exercises."
  },
  "content": [{
    "type": "p",
    "text": "A drawing full of individually-reasonable tolerances can still describe an assembly that doesn't assemble. **Tolerance stack-up analysis** is the audit: chain the contributing dimensions and tolerances along a **loop** from one face of the gap you care about to the other, and compute how big and how small that gap can get."
  }, {
    "type": "h3",
    "text": "The 1-D Loop Method"
  }, {
    "type": "ul",
    "items": ["**Define the gap** — the exact question ('does the retainer clear the housing shoulder?') fixes the loop's two ends.", "**Walk the loop** — one continuous path through the parts, each dimension signed: + in one direction, − back. Nominal gap = Σ(signed nominals).", "**Sum the variation** — worst case: gap tolerance = Σ(all contributor tolerances), signs irrelevant (variation always hurts both ways).", "**Verdict** — min gap = nominal − Σtol; max = nominal + Σtol. Min < 0 with a clearance requirement means some in-spec part combinations physically interfere. The drawing, not the shop, made that scrap."]
  }, {
    "type": "h3",
    "text": "Worst-Case vs. Statistical (RSS)"
  }, {
    "type": "p",
    "text": "Worst case assumes each contributor can be at the unfavorable limit at the same time. In an illustrative 1-D loop with six independent, centered contributors and a common ±3σ interpretation of ±0.10 mm each, worst-case half-width is 0.60 mm and the RSS 3σ equivalent is √6×0.10 ≈ 0.245 mm. A drawing limit is not measured process sigma. Validate assumptions with process data and account for covariance or drift; the RSS number alone does not predict yield or guarantee physical clearance."
  }, {
    "type": "h3",
    "text": "Worked decision: keep nominal gap and variation separate"
  }, {
    "type": "p",
    "text": "At a nominal cover gap of 0.40 mm, the example gives a worst-case minimum of −0.20 mm and a modeled 3σ low side of +0.155 mm. A positive modeled low side is not a guaranteed minimum. Identify the costly contributor, consider a design or datum change, and document the data and acceptance decision before relying on a statistical result."
  }, {
    "type": "h3",
    "text": "GD&T Terms in the Loop"
  }, {
    "type": "ul",
    "items": ["**Position (RFS)** enters as ± half the diametral zone on the feature's location (⌀0.4 → ±0.2 per direction).", "**Position (Ⓜ) / clearance fits**: skip axis bookkeeping and stack **boundaries** — virtual condition vs. mating VC. The fixed-boundary method (Lesson 9) collapses size + location + bonus into one number per feature and is why Ⓜ'd designs are dramatically easier to prove.", "**Datum shift** (Ⓜ'd datum references) adds a float term for the pattern as a group — include it once, not per feature.", "**Profile** contributes half its zone (equally-disposed) at the surface, adjusted for Ⓤ disposition.", "**Basic dimensions contribute zero** — all their variation is already inside the geometric zones. Double-counting basics is the most common amateur stack error; the second most common is grabbing a ± value that Rule #1/envelope already constrains differently.", "**Projected tolerance zones (Ⓟ)** — for threaded/press-fit holes, tolerance the zone above the surface where the fastener actually lives; a stack of stud interfaces done without Ⓟ quietly understates interference risk."]
  }, {
    "type": "p",
    "text": "Reading a finished stack is a design activity: the largest contributors are the negotiation targets — loosen the cheap ones, tighten only the decisive ones, or restructure datums so the loop gets shorter. A long loop through many parts is itself a design smell; the best stack-up fix is often a datum scheme that lets parts locate to each other directly. Software (spreadsheet loops, 1-D tools, CETOL/EZtol-class 3-D solvers, Monte Carlo) scales the arithmetic — the engineering judgment about loops, methods, and risk stays yours."
  }],
  "quizzes": [{
    "question": "A clearance gap is governed by five contributors, each ±0.1. Compare worst-case and RSS stack tolerances, and state what RSS quietly assumes.",
    "options": ["Worst-case ±0.5; RSS ±0.1; RSS assumes perfect parts", "Worst-case ±0.5; RSS ±0.224 (√5×0.1); RSS assumes roughly centered, independent, statistically capable processes — and accepts a small predicted failure fraction", "Both ±0.5; the methods differ only in documentation format", "Worst-case ±0.224; RSS ±0.5; worst-case is the optimistic method"],
    "correct": 1,
    "explanation": "Worst-case adds linearly (0.5); RSS adds in quadrature (√(5·0.01)=0.224). RSS's discount is bought with assumptions: centered distributions, independence, capability — and a nonzero tail of failing assemblies. That's why flight-critical and interchangeability interfaces stay worst-case while RSS optimizes cost where a rare mismatch is a rework ticket, not a headline."
  }, {
    "question": "In a stack-up across a hole pattern located by basic dimensions with position ⌖⌀0.4Ⓜ|A|B|C, how do the basic dimensions themselves enter the loop?",
    "options": ["At zero variation — basics are theoretically exact; all location variation is carried by the position zones (plus bonus and any datum shift). Counting basics again double-books variation that's already inside the zones", "At the title block's general tolerance, since basics have no stated tolerance", "At ±half the position zone each, in addition to the zone itself", "Basics make stack-up impossible; the drawing must be converted to ± first"],
    "correct": 0,
    "explanation": "Basic dimensions define the perfect skeleton; the geometric zones around it are the entire variation budget. The stack therefore carries the position term (±0.2 RFS-equivalent, or better, the VC boundary with Ⓜ), bonus where applicable, and one group-level datum-shift term — never a separate ± on the basics. Double-counting basics (and mishandling envelope-constrained ± values) are the two classic ways stacks come out fictitiously pessimistic."
  }, {
    "question": "Your stack shows min gap −0.05 (interference) using worst-case, but +0.12 using RSS. The interface is a non-critical cover fit. What's the defensible engineering move?",
    "options": ["Ship it — RSS is positive, so the worst case can be ignored everywhere", "Reject the design unconditionally — any negative worst case forbids production", "Adopt RSS with eyes open and paperwork done: verify the capability/centering assumptions against real process data, document the accepted (small) mismatch probability and its consequence, and get the risk owner's sign-off — or cheaply loosen/restructure the biggest contributor to clear worst-case", "Switch the loop direction, which reverses the sign of the interference"],
    "correct": 2,
    "explanation": "This exact split — WC fails, RSS passes — is the normal decision point, and it's a risk call, not arithmetic. For a non-critical fit, RSS is legitimate *if* its assumptions are checked and the residual risk is owned in writing; often the better answer is spending the analysis insight (largest contributor) on a cheap tolerance or datum restructure that clears worst-case outright. Loop direction changes nothing; blanket rejection wastes the information the stack just gave you."
  }]
}, {
  "phase": "Phase 4",
  "phaseColor": "#b8860b",
  "title": "Inspection, CMM & Functional Gaging",
  "subtitle": "From callout to verdict: surface plates, CMMs, scanners, and the fixed-boundary gages that Ⓜ makes possible.",
  "time": "35 min",
  "type": "Application",
  "video": {
    "id": "OonZQkwSZOk",
    "title": "An Updated Beginner's Guide to GD&T — with live inspection-software demonstrations"
  },
  "resource": {
    "type": "reference",
    "items": [{
      "label": "How each control is actually measured (Xometry)",
      "url": "https://xometry.pro/en/articles/geometric-dimensioning-and-tolerancing-gdt/"
    }, {
      "label": "Functional gaging & MMC boundaries (GD&T Basics)",
      "url": "https://www.gdandtbasics.com/maximum-material-condition/"
    }],
    "expansion": "Y14.5 defines what tolerances *mean*; how to verify them is metrology's province (with Y14.5.1 supplying the math that CMM software implements and Y14.45 covering measurement-data reporting). The practical hierarchy: hard gaging for high-volume attribute decisions on Ⓜ'd callouts, CMM for variables data and anything datum-rich, scanning for profile-heavy surfaces. The demo video shows the modern reality — software fitting datums and evaluating zones from point clouds — which is exactly why clean datum schemes pay off at inspection time."
  },
  "content": [{
    "type": "p",
    "text": "A tolerance nobody can verify is a wish. Closing the loop from callout to accept/reject verdict is where drawing quality is proven — and where sloppy datum schemes, wrong modifiers, and unverifiable callouts get expensive. Y14.5 deliberately defines **meaning, not method**: any measurement process that faithfully evaluates the defined zone is legitimate."
  }, {
    "type": "h3",
    "text": "The Verification Toolbox"
  }, {
    "type": "table",
    "headers": ["Method", "Natural territory", "Output", "Watch-outs"],
    "rows": [["Surface plate + indicator", "Flatness, parallelism, runout (with centers/vee), circular checks", "Variables (FIM)", "Datum simulation is literal — plate = datum plane; setup quality is the measurement"], ["Functional (attribute) gage", "Position/perpendicularity at Ⓜ — pattern fit, clearance verification", "Go / no-go", "Only exists because Ⓜ fixes a boundary; RFS callouts cannot be hard-gaged"], ["CMM (tactile)", "Position RFS, datum-rich schemes, size + form, small lots", "Variables + full report", "Software must implement Y14.5.1 math; sampling density and probe strategy change answers"], ["Optical / laser / structured-light scanning", "Profile of complex surfaces, MBD comparison, thin/flexible parts (non-contact)", "Point cloud vs. CAD", "Basic geometry must exist as model math; edge/shiny-surface artifacts"]]
  }, {
    "type": "h3",
    "text": "Functional Gaging — Ⓜ's Payoff"
  }, {
    "type": "p",
    "text": "For a hole pattern at position Ⓜ, the **gage is the mating condition made steel**: pins at each hole's **virtual condition** (MMC − tol), fixed at basic locations, mounted on datum simulators in precedence order. Part drops on → conforms (size + location + bonus all at once, by physics); doesn't → nonconforming. No math, no operator judgment, seconds per part. Design the gage from the callout: VC pin sizes, basic spacing, A-B-C fixturing — and note the mirror rule: **gage tolerances consume part tolerance** (gagemaker's share), so a hard gage rejects a sliver of good parts near the boundary, never accepts bad ones. That conservatism direction is deliberate."
  }, {
    "type": "h3",
    "text": "Datum Simulation Is the Measurement"
  }, {
    "type": "ul",
    "items": ["The fixture must embody the DRF: primary seated fully (or stabilized per 2018's constrained least-squares if it rocks), secondary and tertiary engaged in order. Fixture order ≠ FCF order is a wrong measurement of a right part.", "Datum features of size referenced RFS demand **expanding/adaptive simulators** (self-centering pins, chucks) — a fixed pin under an RFS datum quietly injects datum shift the drawing didn't grant. Ⓜ'd datum references are the ones that legitimately use fixed-size simulators.", "CMM datum choice matters just as physically: the software's fitted plane/axis *is* the counterpart. Garbage probing of datum features corrupts every downstream number on the report.", "Report-reading discipline (ties to Lesson 8): confirm the software reported diametral deviation for ⌀ zones, confirm bonus and shift were applied per the actual modifiers, and confirm the datum precedence in the alignment matches the FCF."]
  }, {
    "type": "p",
    "text": "Design-for-inspection closes the circle: datum features that are accessible and fixturable, Ⓜ where function permits (unlocking cheap attribute gaging in volume), profile only where model math exists to evaluate it, and no callout on the print that your quality organization has no means to verify. In AS9100 environments the FAI (AS9102) will demand objective evidence for **every** characteristic — an unverifiable callout isn't rigor, it's a nonconformance generator."
  }],
  "quizzes": [{
    "question": "Why can a position callout at Ⓜ be verified with a fixed hard gage, while the identical callout at RFS cannot?",
    "options": ["Because RFS zones are square while Ⓜ zones are cylindrical", "Because Ⓜ fixes a virtual-condition boundary that never changes with produced size — a fixed pin at VC embodies size+location+bonus in one go/no-go fit. Under RFS the acceptance zone is tied to each feature's actual size with no fixed boundary, so verification requires measurement, not fit", "Because hard gages are prohibited for RFS by AS9100", "It can — any position callout is hard-gageable with enough pins"],
    "correct": 1,
    "explanation": "Ⓜ's fixed VC boundary is precisely what steel can be machined to; the bonus mechanism means every conforming size/location combination — and only those — clears the pin. RFS grants no such constant boundary: the stated zone applies at every size with no compensation, so the axis must actually be measured (CMM/indicator). This gaging economy is a major reason to specify Ⓜ when the function is clearance."
  }, {
    "question": "A CMM operator fixtures a part on datum feature B first because it's more convenient, then probes A, for a callout referencing |A|B|C|. The part passes. What's the problem?",
    "options": ["None — datum order affects only the drawing, not physical measurement", "Only that the report will print the letters in the wrong order", "The gage pins were probably at the wrong virtual condition", "Precedence is physical: seating B first constrains freedoms A was entitled to constrain, deriving a different reference frame than the FCF defines — the 'pass' is a verdict on a requirement that isn't on the drawing"],
    "correct": 3,
    "explanation": "A|B|C means A seats fully first (3 DOF for a plane), B takes what remains, C last. Reversing engagement order re-partitions the degrees of freedom and moves the derived frame — same part, different numbers, potentially opposite verdicts. On a CMM the 'fixturing' is the alignment sequence in software, and it must mirror the FCF exactly; convenience alignments are one of the most common silent inspection errors."
  }, {
    "question": "Under a datum reference to a bore at RFS, the inspection fixture uses a convenient fixed-size pin slightly smaller than the bore's LMC. What has the fixture introduced?",
    "options": ["Unauthorized datum shift: an RFS datum demands an expanding/self-centering simulator that grips at actual size; a fixed undersize pin lets the part float on the datum — slack the drawing never granted — biasing every referenced measurement", "Nothing — pin size never matters as long as the part fits on it", "Extra bonus tolerance on the controlled features, which is conservative", "A violation of Rule #1's envelope on the gage pin itself"],
    "correct": 0,
    "explanation": "RFS on a datum reference means simulation at the feature's actual mating size — physically, an expanding mandrel/chuck that centers the part. A fixed loose pin permits exactly the float that Ⓜ-on-the-datum would authorize — but the drawing said RFS, so measurements taken with that slack can pass parts the requirement rejects. Simulator choice isn't shop preference; it's dictated by the modifier on the datum reference."
  }]
}, {
  "phase": "Phase 4",
  "phaseColor": "#b8860b",
  "title": "Capstone — Interpret & Apply a Full GD&T Drawing",
  "subtitle": "Synthesis on a realistic aerospace housing: establish the frame, translate every FCF, run the numbers, plan the inspection.",
  "time": "45 min",
  "type": "Application",
  "video": {
    "id": "1MVxRRZqocA",
    "title": "5 Simple Steps for Geometric Dimensioning & Tolerancing — applied walkthrough"
  },
  "resource": {
    "type": "diagram",
    "title": "Reading Any GD&T Drawing — The Six-Pass Method",
    "caption": "Run these passes in order on every drawing you pick up. Each pass builds the context the next one needs — skipping ahead is how misreads happen.",
    "stages": [{
      "label": "1 · Title block & standard",
      "detail": "Which Y14.5 revision governs? Units? General tolerances? Any drawing-level notes (restraint, coating, free state)?",
      "color": "#c84b11"
    }, {
      "label": "2 · Find the datum features",
      "detail": "Locate every boxed letter. Identify what each feature is (plane? bore? slot?), its own form/orientation controls, and the assembly logic behind the choice.",
      "color": "#c84b11"
    }, {
      "label": "3 · Build the frame mentally",
      "detail": "Primary seats first — which DOF does it kill? Secondary, tertiary take the rest. Note any Ⓜ on datum references (shift is available).",
      "color": "#1c4a7a"
    }, {
      "label": "4 · Translate every FCF into a sentence",
      "detail": "Symbol → zone shape & size → modifier → datums in order. Say it aloud. Trace each frame to the exact feature it controls.",
      "color": "#1a6b3c"
    }, {
      "label": "5 · Run the numbers that matter",
      "detail": "Bonus at produced sizes, virtual conditions for mating, the stack loop for any gap you care about, composite top-vs-bottom budgets.",
      "color": "#1a6b3c"
    }, {
      "label": "6 · Plan the verification",
      "detail": "For each callout: gage, CMM, or indicator? Datum simulators per modifier? Anything unverifiable is a flag to raise before hardware, not after.",
      "color": "#b8860b"
    }]
  },
  "content": [{
    "type": "p",
    "text": "Time to assemble everything. Below is a realistic part — an **actuator mounting housing** of the kind that lives in every aerospace bay — described exactly as its drawing defines it. Work each section actively: translate before reading the translation."
  }, {
    "type": "h3",
    "text": "The Drawing (in words)"
  }, {
    "type": "ul",
    "items": ["Title block: ASME Y14.5-2018, millimeters, general profile note 'UNLESS OTHERWISE SPECIFIED: ⌓ 1.0 |A|B|C| ALL SURFACES'.", "**Datum A** — the flat mounting face. Carries ⏥ 0.05.", "**Datum B** — a ⌀25.00 +0.05/−0 pilot bore through the face. Carries ⟂ ⌀0.1Ⓜ |A|.", "**Datum C** — a 8.00 +0.1/−0 clocking slot. Carries ⌖ 0.2Ⓜ |A|BⓂ|.", "**Bolt pattern** — 4× ⌀6.60 +0.20/−0, basic ⌀BC 60, composite: top ⌖ ⌀0.75Ⓜ |A|BⓂ|CⓂ| / bottom ⌖ ⌀0.25Ⓜ |A|.", "**Bearing seat** — ⌀40.00 +0.03/−0 counterbore, coaxial to B: ⌖ ⌀0.15 |A|B| (RFS, deliberately).", "**Sealing land** — annular face around the bore: ⌓ 0.2Ⓤ0.05 |A|."]
  }, {
    "type": "h3",
    "text": "The Translation (check yourself)"
  }, {
    "type": "p",
    "text": "**The frame:** A (plane) kills 3 DOF; B (bore, ⟂-qualified to A) supplies an axis — 2 translations; C (slot) clocks the last rotation. Face-bore-slot: the canonical housing DRF, chosen because that's literally how the part mounts. The Ⓜ on B and C references in the pattern callout means the gage may use fixed-size boundary pins — and the part earns **datum shift** as its bore/slot depart from MMB."
  }, {
    "type": "p",
    "text": "**The bolt pattern:** top segment — the four holes, as a group, live in ⌀0.75-at-Ⓜ zones located to the full frame (generous: the mating bracket has slotted holes). Bottom — each hole holds ⌀0.25-at-Ⓜ to its basic BC spacing, oriented to A, pattern free to float: the rigid mating connector's fit lives here. Bonus arithmetic at a produced hole of ⌀6.75: departure 0.15 → bottom zone grows to ⌀0.40. Virtual condition per hole: 6.60 − 0.25 = **⌀6.35** — the gage pin size, and the number the bracket's stud pattern was designed against."
  }, {
    "type": "p",
    "text": "**The bearing seat at RFS** is a deliberate modifier choice worth pausing on: it locates a bearing — alignment function, not clearance assembly. Bonus would hand out real coaxiality as the bore grows; RFS refuses. If a teammate 'adds Ⓜ for manufacturability' here, the function argument (Lesson 9) is your answer. **The sealing land** may sit anywhere in a 0.2 band biased 0.05-proud/0.15-shy — material may barely rise but mostly only fall from true profile, protecting the crush-seal's working range. And the **general profile note** quietly tolerances every un-called-out surface to the frame — 2018-era drawings increasingly carry exactly this pattern: profile as the default fabric, position for the features of size, refinements only where function demands."
  }, {
    "type": "h3",
    "text": "Verification Plan (sketch yours first)"
  }, {
    "type": "ul",
    "items": ["Pattern + slot: **functional gage** — A-plate, B-boundary pin at MMB (⌀24.9), C-boundary blade, 4 pins ⌀6.35 at basic 60 BC. One drop verifies the Ⓜ'd chain end-to-end.", "Bearing seat (RFS): **CMM** — expanding-mandrel logic in software (B at actual mating size), diametral coaxiality reported against ⌀0.15 flat, no bonus column.", "Flatness on A and the Ⓤ-profile land: **CMM/scan**, plane fit and cloud-to-model with the 0.05-out/0.15-in disposition encoded.", "Anything the plan can't verify → raise it **now**. That's the six-pass method's final gate, and in an AS9102 FAI it will be raised for you — later, and expensively."]
  }, {
    "type": "p",
    "text": "If you translated all of that unaided, you read drawings at a professional level. The final exam draws from every lesson — and like every real drawing, it mixes the phases together, because parts do."
  }],
  "quizzes": [{
    "question": "In the housing's bolt-pattern composite callout, why is the TOP segment's zone (⌀0.75Ⓜ, full frame) larger than the BOTTOM's (⌀0.25Ⓜ, |A| only)?",
    "options": ["Drafting convention: top segments are always three times the bottom", "Because the two segments answer different mating parts: pattern-to-housing location is forgiving (the bracket has slotted holes) while hole-to-hole spacing must fit a rigid connector — so the group gets ⌀0.75 to the frame and the internal geometry holds ⌀0.25", "An error — the tighter tolerance must always reference more datums", "Because Ⓜ requires the upper value to exceed the lower by the bonus amount"],
    "correct": 1,
    "explanation": "Composite architecture allocates budget by function: locating the group (top, full DRF) versus relating the features (bottom, tight spacing, orientation-only to repeated datums). Here the assembly facts — slotted bracket, rigid connector — dictate generous top / tight bottom. There's no rule linking datum count to tightness; the design's mating conditions set both numbers."
  }, {
    "question": "The bearing seat carries ⌖⌀0.15 |A|B| at RFS while nearly everything else on the housing uses Ⓜ. What justifies refusing the 'free' bonus here?",
    "options": ["RFS is required whenever the datum reference includes a bore", "CMMs cannot process Ⓜ callouts on counterbores", "The seat's function is bearing alignment — coaxiality that does not relax as the bore grows. Ⓜ would grant real misalignment as bonus with no functional basis; RFS keeps the full ⌀0.15 fixed at every produced size", "RFS was chosen to make the functional gage cheaper to build"],
    "correct": 2,
    "explanation": "Modifiers are functional statements (Lesson 9's discipline). Clearance functions relax with size → Ⓜ. Alignment, press-fit, and balance functions don't → RFS. A bearing bore that grows still needs its axis on the pilot axis; bonus there would be donated misalignment. And note RFS *forfeits* hard-gageability — the CMM plan is the cost of the correct requirement, not an oversight."
  }, {
    "question": "The sealing land's ⌓ 0.2Ⓤ0.05 |A| means the produced surface may lie:",
    "options": ["Anywhere within ±0.2 of true profile, at any orientation", "Only exactly on the true profile, since Ⓤ removes all inward tolerance", "Within a 0.05 zone outside material and a separate 0.2 zone inside", "Within a single 0.2-wide zone fixed to |A|, disposed 0.05 in the material-adding direction and 0.15 in the material-removing direction from true profile"],
    "correct": 3,
    "explanation": "Ⓤ syntax: total zone first (0.2), then the outside-material share (0.05); the remainder (0.15) lies inward. Functionally: the land may sit slightly proud but mostly only shy — matching a crush seal that tolerates gap better than protrusion. One zone, unequally split, located to A. (Since 2018, Ⓤ is the only sanctioned way to express this — no phantom lines.)"
  }]
}];
const GDT_FINAL_EXAM = [{
  phase: 1,
  question: "What fundamental limitation of ± coordinate tolerancing does a cylindrical position zone fix for clearance holes?",
  options: ["± zones cost more to inspect than any geometric zone", "Square ± zones mismatch the radial nature of assembly clearance — rejecting functional parts outside the flats while their corners reach farther than the sides; the circumscribing cylinder adds ~57% usable area at identical function", "± tolerancing cannot specify hole diameters at all", "Coordinate zones are illegal under Y14.5-2018"],
  correct: 1,
  explanation: "Fastener clearance is radial; the functional acceptance region is a circle. The inscribed square wastes area and its corners exceed the flats' reach — mismatched both ways. Position with a ⌀ zone matches the function and typically grants more manufacturable tolerance."
}, {
  phase: 1,
  question: "Which statement about basic dimensions is correct?",
  options: ["They carry the title block's general tolerance", "They are reference-only values that need not be met", "They are theoretically exact (boxed) values with no direct tolerance — variation is governed by the associated feature control frame", "They apply only to datum features"],
  correct: 2,
  explanation: "Basic dimensions define perfect geometry — true position, true profile, true angles. Tolerance never lives in the boxed number; it lives in the geometric control referencing that geometry."
}, {
  phase: 1,
  question: "The current ASME dimensioning & tolerancing standard baseline is:",
  options: ["Y14.5-2018, reaffirmed 2024 — replacing Y14.5-2009, with legacy revisions still governing drawings that cite them", "Y14.5-2009, since 2018 was withdrawn", "ISO 1101, which superseded ASME in 2020", "Y14.41, which replaced Y14.5 for all drawings"],
  correct: 0,
  explanation: "Y14.5-2018 (R2024) is current. But the revision cited in a drawing's title block governs that drawing — 2009 and 1994 prints remain live throughout aerospace, so professionals interpret per the cited revision."
}, {
  phase: 1,
  question: "Y14.5-2018 removed which two symbols?",
  options: ["Profile of a line and total runout", "Angularity and cylindricity", "Straightness and LMC", "Concentricity and symmetry — replaced in practice by position, profile, or runout"],
  correct: 3,
  explanation: "Both controlled derived median points: expensive, unrepeatable inspection for functions that position/profile/runout serve directly. They remain valid only on drawings citing earlier revisions."
}, {
  phase: 1,
  question: "Unless the drawing states otherwise, dimensions apply:",
  options: ["At 20°C (68°F), in the free state", "At operating temperature, restrained", "At any temperature if the CMM compensates", "At 25°C per ISO defaults, restrained per fixture"],
  correct: 0,
  explanation: "Y14.5's fundamental default. Thermal growth on large structures and fixture-sprung flexible parts both make this operationally significant — restraint must be explicitly specified when needed."
}, {
  phase: 1,
  question: "What is the difference between a datum and a datum feature?",
  options: ["None — the terms are interchangeable", "The datum feature is the real, imperfect physical feature; the datum is the theoretically perfect plane/axis/point derived from it via a true geometric counterpart", "A datum is physical; a datum feature is its CAD representation", "Datum features appear only on legacy drawings"],
  correct: 1,
  explanation: "Real imperfect feature → perfect-form counterpart (plate, gage pin, fitted plane) → derived perfect datum. Measurements originate at the derived abstraction, never the wavy surface itself."
}, {
  phase: 1,
  question: "A primary planar datum feature, contacted per 3-2-1, constrains how many degrees of freedom?",
  options: ["Two — one translation and one rotation", "All six", "Three — one translation plus two rotations", "Four — two translations plus two rotations"],
  correct: 2,
  explanation: "A plane seats on 3+ points: it stops translation normal to itself and rotation about the two in-plane axes. Secondary (2 points) adds a translation and a rotation; tertiary (1 point) locks the last translation — 3-2-1 = 6."
}, {
  phase: 1,
  question: "Why does reordering datum references (A|B|C → B|A|C) change measurement results?",
  options: ["It doesn't; order is cosmetic", "Because precedence is physical fixturing order: the primary seats fully first and each later datum constrains only remaining freedoms — a different order is a different setup and a different derived frame", "Because datums must be alphabetical to be valid", "Because the primary datum always carries the largest tolerance"],
  correct: 1,
  explanation: "Same part, different contact sequence against the counterparts, different frame — potentially opposite verdicts. Precedence encodes assembly logic and must be replicated exactly at inspection."
}, {
  phase: 1,
  question: "Per 2018, a rocking (convex) primary datum feature is handled by default via:",
  options: ["Rejecting the part outright", "Rocking to the most favorable position", "Averaging three arbitrary positions", "Constrained least-squares stabilization — the single solution minimizing separation between feature and true geometric counterpart"],
  correct: 3,
  explanation: "2018 replaced candidate-datum flexibility with one repeatable default (math in Y14.5.1, executed by shim procedure or CMM software). Rocking signals form error but the datum feature's own flatness callout governs conformance."
}, {
  phase: 1,
  question: "In a feature control frame, a ⌀ preceding the tolerance value means:",
  options: ["The tolerance zone is cylindrical rather than two parallel planes", "The controlled feature must be a hole", "Only the diameter of the feature is controlled", "All datum features are cylindrical"],
  correct: 0,
  explanation: "The zone-shape compartment describes the zone's geometry. ⌀ → cylindrical zone (standard for axes of holes/pins); absent → parallel-plane zone (slots, tabs, surfaces)."
}, {
  phase: 1,
  question: "Which control family NEVER takes a datum reference?",
  options: ["Orientation", "Location", "Form — straightness, flatness, circularity, cylindricity compare the feature only to itself", "Runout"],
  correct: 2,
  explanation: "Form zones float to best-fit the feature; an external reference contradicts the definition (and turns the control into orientation). Orientation, position, and runout always require datums; profile is the optional case."
}, {
  phase: 1,
  question: "In a composite position frame, the lower segment with a repeated datum controls:",
  options: ["Full re-location of each feature to that datum", "Feature-to-feature spacing in a tighter zone, with orientation (only) constrained to the repeated datum — the framework may translate as a group", "The size limits of the pattern's features", "Nothing; lower segments are advisory"],
  correct: 1,
  explanation: "Top segment = pattern-locating to the full frame; bottom = feature-relating refinement whose zones follow basic spacing and stay oriented to repeated datums but never re-locate to them. Two separate single-segment frames would each fully locate — a different, stricter requirement."
}, {
  phase: 1,
  question: "An FCF's meaning depends on where it attaches because:",
  options: ["Attachment is stylistic; meaning never changes", "Frames attached anywhere control the whole part", "Only title-block frames are binding", "A leader to a surface controls that surface; association with a size dimension controls the feature of size (axis/center plane) — the same symbol constrains different geometry"],
  correct: 3,
  explanation: "Surface vs. feature-of-size application changes the controlled element (surface elements vs. derived axis/median plane) — for straightness it even changes whether Rule #1's envelope applies. Trace every FCF to its feature before interpreting."
}, {
  phase: 2,
  question: "Flatness ⏥0.1 defines what tolerance zone?",
  options: ["Two parallel planes 0.1 apart, free to orient to best fit the surface — no datum involved", "Two planes 0.1 apart parallel to datum A", "A cylinder ⌀0.1 containing the surface", "±0.05 about the CAD nominal plane, oriented to the frame"],
  correct: 0,
  explanation: "Form is self-referential: the plane pair floats and tilts to best contain the surface. Pin the pair to a datum and you've specified parallelism/perpendicularity instead — different controls."
}, {
  phase: 2,
  question: "A bore is round within spec at every cross-section but tapers along its length. Which form control catches the taper?",
  options: ["Circularity — roundness includes taper", "Straightness of surface elements", "Cylindricity — its two coaxial cylinders bound the whole surface: out-of-round, bow, and taper together", "Flatness applied to the bore wall"],
  correct: 2,
  explanation: "Circularity evaluates each slice independently (a cone passes). Cylindricity is the full-skin control — which is why hydraulic bores that must seal along their length specify it."
}, {
  phase: 2,
  question: "Straightness ⌀0.1 placed WITH a shaft's size dimension (not on the surface) controls:",
  options: ["Each surface line element between parallel lines, Rule #1 intact", "The derived median line (axis) within a ⌀0.1 cylinder — explicitly overriding Rule #1's perfect-form-at-MMC envelope, and eligible for Ⓜ", "The shaft's roundness per section", "Total runout about the shaft's own axis"],
  correct: 1,
  explanation: "Placement changes the controlled element and the envelope's applicability: axis straightness is one of Y14.5's named Rule #1 overrides — a bowed shaft may exceed the MMC boundary if its axis holds the zone and local sizes conform."
}, {
  phase: 2,
  question: "Rule #1 (envelope principle) states that for a regular feature of size:",
  options: ["Form must be perfect at LMC", "Every geometric tolerance defaults to MMC", "Size and form are independent unless Ⓔ is applied", "The surface may not violate a boundary of perfect form at MMC — form error may grow only as size departs toward LMC"],
  correct: 3,
  explanation: "Size limits do double duty in ASME: the MMC limit is also a perfect-form envelope (what a full-form go gage checks). Option C describes the ISO default — the classic cross-standard trap."
}, {
  phase: 2,
  question: "A pin ⌀10 ±0.1 produced exactly at ⌀10.1 everywhere may exhibit how much bow, absent other callouts?",
  options: ["Zero — at MMC the entire tolerance is spent on size, and Rule #1 permits no form error", "Up to 0.1", "Up to 0.2", "Unlimited, since no straightness was specified"],
  correct: 0,
  explanation: "Perfect form at MMC: the ⌀10.1 pin must fit a perfect ⌀10.1 envelope, leaving nothing for bow. Made at ⌀10.0 it could bow 0.1; at LMC ⌀9.9, 0.2. Form freedom is earned by size departure."
}, {
  phase: 2,
  question: "Rule #2 establishes that:",
  options: ["MMC applies wherever assembly is implied", "Datum references always apply at MMB", "Where applicable, geometric tolerances default to RFS and datum feature references default to RMB unless specified otherwise", "Every FCF needs at least one modifier"],
  correct: 2,
  explanation: "RFS is the tolerance default (no size-based bonus); RMB is the datum feature reference default. A tolerance modifier and a datum boundary modifier do different jobs — the retired Ⓢ symbol existed only to restate the default."
}, {
  phase: 2,
  question: "The same drawing interpreted under ASME (default) vs ISO GPS (default) differs in that:",
  options: ["ISO requires all dimensions in inches", "ASME couples size and form via the envelope (Rule #1); ISO defaults to independency, invoking the envelope per-feature via Ⓔ — the ISO print accepts bowed-at-MMC parts the ASME print rejects", "ASME forbids profile tolerances", "There is no default difference between the systems"],
  correct: 1,
  explanation: "Opposite defaults on the same physics: ASME opts out with Ⓘ; ISO opts in with Ⓔ. Same numbers, different accepted geometry — the drawing's declared standard is a functional requirement on international supply chains."
}, {
  phase: 2,
  question: "Perpendicularity ⌀0.1|A| applied to a hole's axis defines:",
  options: ["A cone of 0.1° half-angle about the datum normal", "Two planes 0.1 apart parallel to A", "±0.05° of angular deviation from square", "A cylindrical zone ⌀0.1 exactly perpendicular to datum A that the hole's axis must occupy"],
  correct: 3,
  explanation: "Orientation zones are linear-width zones held at basic angles — never ±degrees. Axis application (⌀ zone) is the standard 'square to the face' control; surface application would be a plane pair."
}, {
  phase: 2,
  question: "A face carries parallelism 0.1|A|. What does that imply about the face's flatness?",
  options: ["Nothing; the controls are unrelated", "Flatness may be up to 0.2", "Flatness is simultaneously limited to 0.1 — the surface must fit within the 0.1 zone, so any flatness callout must be tighter to mean anything", "Flatness must be exactly 0.1"],
  correct: 2,
  explanation: "An orientation zone contains the whole surface, capping form as a side effect. Hence the hierarchy: location ⊃ orientation ⊃ form — refinements must tighten monotonically or they're dead ink."
}, {
  phase: 2,
  question: "Angularity with a stated value of 0.2 at a basic 30° means:",
  options: ["The surface may deviate ±0.2° from 30°", "The surface must lie between two parallel planes 0.2 apart held exactly at 30° (basic) to the datum", "The angle may vary 30°±0.2° measured with a protractor", "A 0.2-radius cone bounds the surface"],
  correct: 1,
  explanation: "All orientation tolerances are widths at basic angles — measurable as height variation, and naturally scaling permissible tilt with feature length. Angular ± is not a Y14.5 orientation zone."
}, {
  phase: 2,
  question: "Which is the correct control for 'this dowel hole must be square to mounting face A; location is generous; requirement is assembly'?",
  options: ["Perpendicularity ⌀tol Ⓜ |A| on the hole's axis — squareness to A with bonus and functional gageability", "Flatness on the hole's wall", "Circularity with a tight zone", "Angularity at 45° to A"],
  correct: 0,
  explanation: "Function is axis squareness → axis perpendicularity, cylindrical zone, to A. The assembly-driven nature justifies Ⓜ (bigger hole tolerates more tilt) and enables a simple VC gage pin fixtured on A."
}, {
  phase: 2,
  question: "Datum feature B (a face) typically carries perpendicularity to A rather than flatness alone because:",
  options: ["Flatness on datum features is prohibited", "Perpendicularity is cheaper to measure", "B must be trustworthy AS a secondary reference: squareness to A makes the derived frame mutually orthogonal; flatness alone would leave B's tilt to A uncontrolled", "Y14.5 requires every datum feature to reference every other"],
  correct: 2,
  explanation: "Datum features qualify each other in precedence order — A gets flatness; B gets ⟂ to A; C gets ⟂ to A and B. That chain is what makes the three derived planes an actual mutually perpendicular frame."
}, {
  phase: 2,
  question: "Why must a form callout be tighter than the feature's size tolerance (under Rule #1) to be meaningful?",
  options: ["Because form gages only exist below 0.1mm", "It needn't be — any value adds control", "Because inspection software rejects larger values", "Because size limits already cap form error at the size tolerance via the envelope; an equal-or-looser form callout can never govern and is dead weight"],
  correct: 3,
  explanation: "At MMC form must be perfect; at LMC form error may reach the full size tolerance — so Rule #1 already polices form at that scale. Flatness 0.1 under size ±0.05 adds nothing; flatness 0.02 would."
}, {
  phase: 3,
  question: "Position ⌖⌀0.3|A|B|C| on a hole located by basic dimensions requires (axis interpretation):",
  options: ["The hole's surface to stay within 0.3 of nominal everywhere", "Each of Δx and Δy independently under 0.3", "The hole's axis to lie within a ⌀0.3 cylindrical zone centered at true position in the A|B|C frame", "The hole's diameter to be within ±0.15 of nominal"],
  correct: 2,
  explanation: "Basic dims fix true position; the zone is a cylinder about it; the produced feature's axis must live inside. Size is governed separately by the limits of size. (The surface/boundary interpretation governs where they disagree — it's what functional gages check.)"
}, {
  phase: 3,
  question: "A CMM reports Δx=0.12, Δy=0.05 on a hole with ⌖⌀0.3 (RFS). The actual position deviation to compare against the zone is:",
  options: ["0.17 (sum of components)", "2×√(0.12²+0.05²) = ⌀0.26 — radial offset doubled, because the zone is a diameter", "√(0.12²+0.05²) = 0.13", "0.12, the larger component"],
  correct: 1,
  explanation: "Diametral deviation = 2×radial offset = 2×0.13 = 0.26 < 0.30 → pass, at 87% of budget. Forgetting the ×2 (or comparing per-axis components to the diametral zone) is the most common inspection-report misread."
}, {
  phase: 3,
  question: "Locating a hole pattern with basic dimensions + one position FCF eliminates chained stack-up because:",
  options: ["Basic dimensions carry zero tolerance and every feature answers directly to the same DRF — feature-to-feature error is bounded by two zones, not a sum of chained ± terms", "Position tolerances are numerically smaller than ± equivalents", "Patterns are inspected only at their first feature", "Stack-up remains identical; only documentation improves"],
  correct: 0,
  explanation: "± chains accumulate link by link; basics put every true position exactly on the frame, leaving each feature's zone as the only variation. Simpler drawing, unambiguous inspection, usually more usable tolerance."
}, {
  phase: 3,
  question: "MMC for a hole and for a pin respectively means:",
  options: ["Largest hole; smallest pin", "Nominal size for both", "Smallest hole; largest pin — the most-material states, worst case for assembly clearance", "Whichever size the process most often produces"],
  correct: 2,
  explanation: "Maximum material = heaviest part: minimum hole, maximum pin. That's the worst case for fit, which is why Ⓜ (tolerance applying at MMC, growing with departure) is the natural modifier for clearance functions."
}, {
  phase: 3,
  question: "Hole ⌀10.0 +0.2/−0 with ⌖⌀0.1Ⓜ, produced at ⌀10.15: the available position zone is:",
  options: ["⌀0.1 — the stated value always", "⌀0.35 — stated plus the full size tolerance", "⌀0.15 — the bonus replaces the stated value", "⌀0.25 — stated 0.1 + bonus 0.15 (departure from MMC ⌀10.0)"],
  correct: 3,
  explanation: "Bonus = |actual mating size − MMC| = 0.15, added to the stated zone. At MMC the zone is 0.1; at LMC ⌀10.2 it reaches 0.3. Physics of clearance written into acceptance."
}, {
  phase: 3,
  question: "Virtual condition for a hole ⌀10.0 +0.2/−0 with ⌖⌀0.1Ⓜ is:",
  options: ["⌀9.9 — MMC 10.0 minus tol 0.1: the largest perfect pin every conforming hole must accept; fixed regardless of produced size", "⌀10.1 — MMC plus tolerance", "⌀10.3 — LMC plus tolerance", "It varies with each produced hole's bonus"],
  correct: 0,
  explanation: "Internal feature: VC = MMC − geometric tol. The zone flexes with bonus; VC never moves — which is why mating parts are designed to it and functional gage pins are made at it."
}, {
  phase: 3,
  question: "Ⓜ placed after a DATUM reference (e.g., |BⓂ|) provides:",
  options: ["Bonus tolerance added to the feature's zone", "Datum shift: B is simulated at a fixed boundary (MMB), and as the produced datum feature departs from it the part may float on that boundary — zones don't grow; the pattern may shift as a group", "A requirement that B be produced at MMC", "Nothing; modifiers are meaningless on datum references"],
  correct: 1,
  explanation: "Modifier position changes mechanism: tolerance compartment → bonus (zone growth per feature); datum reference → shift (group float on a fixed simulator). Different math, both legitimate, frequently confused in inspection disputes."
}, {
  phase: 3,
  question: "The functionally correct modifier for a bearing-bore coaxiality requirement (alignment, not clearance) is:",
  options: ["Ⓜ — always take free tolerance", "Ⓛ — bearings are least-material functions", "RFS (no modifier): alignment does not relax as size departs; the stated zone must hold at every produced size", "Ⓔ — the envelope modifier"],
  correct: 2,
  explanation: "Modifiers are functional statements. Clearance relaxes with size → Ⓜ. Material minimums → Ⓛ. Alignment/press-fit/balance don't relax → RFS, accepting the loss of hard-gageability as the price of the correct requirement."
}, {
  phase: 3,
  question: "Profile of a surface WITHOUT datum references controls:",
  options: ["Shape, orientation, and location to the implied frame", "Form only — the zone follows the true profile but floats/tilts to best fit; orientation and location are ungoverned by that callout", "Nothing; datum-less profile is illegal", "Surface roughness along the profile"],
  correct: 1,
  explanation: "Datums are profile's dial: absent → sophisticated form control ('flatness for curved surfaces'); present → the zone locks to the frame and one number controls shape+orientation+location. Check for datums before interpreting any profile callout."
}, {
  phase: 3,
  question: "⌓ 0.8Ⓤ0.2 means the 0.8 zone is disposed:",
  options: ["±0.4 equally about true profile", "0.8 outside the material, 0.2 inside", "0.2 in the material-adding direction and 0.6 in the material-removing direction from true profile", "0.2 total, with 0.8 as a reference"],
  correct: 2,
  explanation: "Ⓤ syntax: total first, then the outward (material-adding) share; remainder lies inward. Since 2018 this modifier is the only sanctioned expression of unequal disposition — the phantom-line method was removed."
}, {
  phase: 3,
  question: "2018's dynamic profile modifier (composite lower segment) permits:",
  options: ["The zone to rotate freely about all datums", "Violating the upper segment when form is good", "Material modifiers on the profile tolerance itself", "The tight lower-segment zone to uniformly expand/contract normal to true profile — controlling form independent of size (e.g., molded shrinkage with crisp contour)"],
  correct: 3,
  explanation: "Standard composite lower zones translate but keep fixed size; dynamic profile adds uniform offsetting so shape is held while scale floats within the locating segment. The honest callout for shrink-prone contoured parts, unavailable before 2018."
}, {
  phase: 3,
  question: "Circular runout differs from total runout in that:",
  options: ["Circular runout is evaluated per cross-section independently (taper and bow reset each slice); total runout applies one FIM zone swept over the entire surface, catching taper/bow/straightness too", "Total runout ignores form error", "Circular runout requires two datum axes; total requires one", "They are identical except for symbol style"],
  correct: 0,
  explanation: "Per-slice vs. full-surface composite. Bearing journals and seal lands that must run true along their length take total runout; single shoulders/grooves often need only circular. Both always reference a datum axis."
}, {
  phase: 3,
  question: "A 2009-cited legacy print calls concentricity ◎0.05|A|. The correct professional handling is:",
  options: ["Measure total runout and record it as concentricity — functionally identical", "Interpret and inspect it per the cited revision (derived median points) — or pursue a formal drawing change to position/runout; silent substitution of a different quantity produces different verdicts", "Reject the drawing as invalid under 2018", "Convert it to ⌀0.05 position mentally and gage at VC"],
  correct: 1,
  explanation: "A lobed part can pass runout and fail concentricity (or vice versa) — they measure different things. Legacy prints govern per their cited revision; the choices are faithful inspection or a proper engineering change, never quiet substitution."
}, {
  phase: 3,
  question: "Runout can never carry Ⓜ because:",
  options: ["Indicators cannot register bonus values", "Runout applies only to internal features", "It is defined RFS: wobble limits protect rotation (vibration, seals, balance) and do not relax as journal size departs from MMC — size-dependent coaxial clearance belongs to position Ⓜ", "2018 removed all modifiers from runout as an editorial change"],
  correct: 2,
  explanation: "Bonus is legitimate only where size departure genuinely relaxes function. Rotational truth doesn't ease because the journal shrank. When runout-with-Ⓜ tempts, the real requirement is usually static coaxial assembly — reroute to position Ⓜ."
}, {
  phase: 4,
  question: "In a 1-D worst-case stack, the total variation on the gap equals:",
  options: ["The RSS of contributor tolerances", "The largest single contributor", "The sum of all contributor tolerances along the loop, regardless of dimension signs — variation hurts in both directions", "The average tolerance times the contributor count"],
  correct: 2,
  explanation: "Nominals carry loop signs; tolerances all add. Min gap = Σ(signed nominals) − Σ(tols). A negative minimum against a clearance requirement means in-spec parts can interfere — the drawing designed the scrap."
}, {
  phase: 4,
  question: "Six contributors of ±0.1: worst-case vs RSS stack tolerance:",
  options: ["±0.6 vs ±0.245 — RSS discounts by assuming centered, independent, capable processes and accepts a small predicted failure fraction", "±0.6 vs ±0.6 — identical results", "±0.245 vs ±0.6 — worst case is smaller", "±0.1 vs ±0.6"],
  correct: 0,
  explanation: "WC adds linearly; RSS in quadrature (√(6·0.01)≈0.245). The discount is bought with statistical assumptions and nonzero risk — hence WC for safety-of-flight/interchangeability, RSS (with capability evidence) for cost elsewhere."
}, {
  phase: 4,
  question: "Basic dimensions enter a stack-up loop:",
  options: ["At the title block general tolerance", "At ±half the associated geometric zone, in addition to the zone", "At zero — they're exact; all variation is already in the geometric zones (plus bonus/shift). Counting them again double-books variation", "As ± the drafting software's rounding increment"],
  correct: 2,
  explanation: "The basic skeleton is perfect; zones around it are the entire budget. The two classic amateur stack errors: double-counting basics, and mishandling ± values whose form Rule #1 already constrains."
}, {
  phase: 4,
  question: "For clearance fits toleranced with position Ⓜ, the efficient stack method is:",
  options: ["Track each axis deviation and bonus separately per Monte Carlo draw", "Stack the fixed boundaries — virtual conditions vs mating virtual conditions — collapsing size+location+bonus into one constant number per feature", "Ignore position and stack only size limits", "Convert everything to ± equivalents first"],
  correct: 1,
  explanation: "VC doesn't move with produced size; boundary-vs-boundary arithmetic proves assembly in one line per interface. This gaging/stacking economy is a core practical argument for Ⓜ on clearance features."
}, {
  phase: 4,
  question: "Datum shift (from Ⓜ'd datum references) enters a pattern's stack:",
  options: ["Once, as a group-level float term for the whole pattern — not added per feature", "Per feature, like bonus", "Never; shift is an inspection artifact", "As a reduction in every feature's zone"],
  correct: 0,
  explanation: "Shift lets the entire pattern float on the fixed datum boundary; features move together. Adding it per-feature double-counts and produces fictitious interference predictions."
}, {
  phase: 4,
  question: "A stud interface stack done without projected tolerance zones (Ⓟ) on the tapped holes tends to:",
  options: ["Overstate interference risk safely", "Change nothing; Ⓟ is cosmetic", "Apply only to through-holes", "Understate interference: the fastener's misalignment acts above the surface where the mating part lives, which is exactly the zone Ⓟ tolerances"],
  correct: 3,
  explanation: "A stud tilted within an in-material zone projects a larger error at the mating part's level. Ⓟ places the zone in the projection height, making the stack honest for threaded/press-fit interfaces."
}, {
  phase: 4,
  question: "Your stack fails worst-case (−0.05) but passes RSS (+0.12) on a non-critical fit. Defensible engineering is:",
  options: ["Ship on RSS with no further action; WC results are obsolete", "Adopt RSS only after verifying capability/centering assumptions with process data and documenting the accepted risk with the risk owner — or spend the insight on loosening/restructuring the top contributor to clear WC", "Reject the design; negative WC forbids production universally", "Reverse the loop direction to flip the sign"],
  correct: 1,
  explanation: "WC-fail/RSS-pass is the standard decision point and it's a governance question: check RSS's assumptions, own the residual risk in writing, or fix the dominant contributor cheaply. The stack's ranked contributors are the negotiation map."
}, {
  phase: 4,
  question: "Y14.5 defines tolerance meanings but not measurement methods. The math CMM software uses and the measurement-data practices come from:",
  options: ["ISO 9001 and AS9100 directly", "The CMM vendor's proprietary conventions, which govern", "ASME Y14.5.1 (mathematical definitions) and Y14.45 (measurement data reporting), with metrology practice choosing conforming methods", "OSHA metrology directives"],
  correct: 2,
  explanation: "Any method faithfully evaluating the defined zone is legitimate; Y14.5.1 supplies the formal math (e.g., constrained least-squares stabilization), Y14.45 the reporting practices. 'Meaning vs method' is a deliberate division of labor."
}, {
  phase: 4,
  question: "A functional gage for a 4-hole pattern at ⌖⌀0.25Ⓜ|A|BⓂ|C consists of:",
  options: ["Four expanding mandrels at each hole's actual size", "Pins at each hole's VC (MMC − 0.25) fixed at basic spacing, mounted on simulators: A-plate, B boundary pin at MMB, C engaged in order — one drop verifies size+location+bonus+shift", "Pins at LMC located at measured hole centers", "A CMM program; hard gaging cannot verify Ⓜ callouts"],
  correct: 1,
  explanation: "The gage is the mating condition in steel: VC pins, basic geometry, precedence-ordered datum simulation with fixed boundaries where Ⓜ appears. Go = conforms, by physics. Gagemaker's tolerance consumes part tolerance so hard gages err conservative — reject good near-boundary parts, never accept bad."
}, {
  phase: 4,
  question: "An inspection fixture uses a fixed undersize pin to simulate a datum bore referenced at RFS. The consequence:",
  options: ["Conservative results that reject marginal parts", "No effect if the part fits the pin", "Unauthorized datum shift: RFS demands expanding/self-centering simulation at actual size; the loose pin grants float the drawing never authorized, biasing all referenced measurements toward false accepts", "The pin merely violates Rule #1"],
  correct: 2,
  explanation: "Simulator type is dictated by the datum's modifier: RFS → adaptive (mandrel/chuck); Ⓜ → fixed boundary at MMB. A fixed loose pin under RFS quietly injects Ⓜ-style float — measurements can pass parts the requirement rejects."
}, {
  phase: 4,
  question: "On a full drawing review (six-pass method), the FIRST thing to establish is:",
  options: ["The governing standard revision, units, and general notes in the title block — everything downstream is interpreted through them", "The tightest tolerance on the sheet", "The CMM program's alignment sequence", "The largest bonus tolerance available"],
  correct: 0,
  explanation: "Revision (2018 vs 2009 changes meanings), units, general profile notes, and restraint conditions frame every subsequent interpretation. Datum identification and frame construction follow; translating FCFs before establishing context is how misreads start."
}, {
  phase: 4,
  question: "A drawing carries the note 'UNLESS OTHERWISE SPECIFIED: PROFILE 1.0 |A|B|C| ALL SURFACES'. Its effect:",
  options: ["Decorative; general notes are non-binding", "It overrides all explicit FCFs on the drawing", "Every surface without an explicit callout is toleranced to the frame within a 1.0 profile zone — the modern 'profile as default fabric' drawing style; explicit callouts refine where function demands", "Only datum features are affected"],
  correct: 2,
  explanation: "General profile notes complete the definition: no surface is left ungoverned, everything answers to the DRF, and MBD-era drawings increasingly use exactly this pattern with position handling features of size and refinements where needed."
}, {
  phase: 4,
  question: "A callout on the drawing has no feasible verification method in your quality system. Per professional practice and AS9102 FAI expectations:",
  options: ["Inspect a similar characteristic and note the substitution informally", "Skip it; unverifiable callouts are self-waiving", "Wait for the customer to notice at source inspection", "Raise it before hardware: every characteristic requires objective evidence at FAI — an unverifiable callout is a drawing problem to resolve with engineering now, not an inspection problem to improvise later"],
  correct: 3,
  explanation: "AS9102 demands evidence for every characteristic; 'we couldn't measure it' becomes a nonconformance at the worst time. Design-for-inspection review — verifiability as a release gate — is the professional close of the tolerancing loop."
}];
const {
  useState,
  useMemo
} = React;
const CREAM = "#142b25",
  BURNT = "#007260",
  PANEL = "#e8f3ee",
  BORDER = "#d5e2db",
  MUTED = "#496158";
const FD = "system-ui,-apple-system,Segoe UI,sans-serif",
  FB = FD;
const PASS_PCT = 0.85;
const EXAM_TOTAL = GDT_FINAL_EXAM.length;
const PASS_SCORE = Math.ceil(EXAM_TOTAL * PASS_PCT);
function lsGet(k, d) {
  try {
    const v = localStorage.getItem(k);
    return v === null ? d : v;
  } catch {
    return d;
  }
}
function lsSet(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch {}
}
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return React.createElement("strong", {
      key: i,
      style: {
        color: CREAM
      }
    }, p.slice(2, -2));
    const lk = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (lk) return React.createElement("a", {
      key: i,
      href: lk[2],
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        color: "#006b56",
        textDecoration: "underline"
      }
    }, lk[1]);
    return React.createElement("span", {
      key: i
    }, p);
  });
}
function ContentBlock({
  block: b
}) {
  if (b.type === "p") return React.createElement("p", {
    style: {
      lineHeight: 1.7,
      margin: "0 0 16px",
      color: "#25433b"
    }
  }, renderInline(b.text));
  if (b.type === "h3") return React.createElement("h3", {
    style: {
      fontFamily: FD,
      letterSpacing: "0.04em",
      fontSize: 24,
      color: BURNT,
      margin: "28px 0 12px",
      textTransform: "uppercase"
    }
  }, b.text);
  if (b.type === "ul") return React.createElement("ul", {
    style: {
      margin: "0 0 16px",
      paddingLeft: 22
    }
  }, b.items.map((it, i) => React.createElement("li", {
    key: i,
    style: {
      lineHeight: 1.65,
      margin: "0 0 10px",
      color: "#25433b"
    }
  }, renderInline(it))));
  if (b.type === "table") return React.createElement("div", {
    style: {
      overflowX: "auto",
      margin: "0 0 20px"
    }
  }, React.createElement("table", {
    style: {
      borderCollapse: "collapse",
      width: "100%",
      fontSize: 14
    }
  }, React.createElement("thead", null, React.createElement("tr", null, b.headers.map((h, i) => React.createElement("th", {
    key: i,
    style: {
      textAlign: "left",
      padding: "10px 12px",
      borderBottom: `2px solid ${BURNT}`,
      color: BURNT,
      fontFamily: FD,
      letterSpacing: "0.03em",
      fontSize: 16
    }
  }, h)))), React.createElement("tbody", null, b.rows.map((r, ri) => React.createElement("tr", {
    key: ri
  }, r.map((c, ci) => React.createElement("td", {
    key: ci,
    style: {
      padding: "10px 12px",
      borderBottom: `1px solid ${BORDER}`,
      color: "#25433b",
      verticalAlign: "top"
    }
  }, renderInline(c))))))));
  return null;
}
function Quiz({
  quiz,
  idx
}) {
  const [picked, setPicked] = useState(null);
  const letters = ["A", "B", "C", "D"];
  return React.createElement("div", {
    style: {
      border: `1px solid ${BORDER}`,
      borderRadius: 10,
      padding: "18px 20px",
      margin: "0 0 16px",
      background: "#f6f9f7"
    }
  }, React.createElement("div", {
    style: {
      fontWeight: 700,
      color: CREAM,
      marginBottom: 14,
      lineHeight: 1.5
    }
  }, React.createElement("span", {
    style: {
      color: BURNT,
      fontFamily: FD,
      marginRight: 8,
      fontSize: 18
    }
  }, "Q", idx + 1, "."), quiz.question), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, quiz.options.map((opt, i) => {
    const isPicked = picked === i,
      isCorrect = i === quiz.correct;
    let bg = "#fff",
      bd = BORDER,
      col = "#25433b";
    if (picked !== null) {
      if (isCorrect) {
        bg = "#e3f1e8";
        bd = "#1a6b3c";
        col = CREAM;
      } else if (isPicked) {
        bg = "#f8ecdf";
        bd = BURNT;
        col = CREAM;
      }
    }
    return React.createElement("button", {
      key: i,
      onClick: () => picked === null && setPicked(i),
      style: {
        textAlign: "left",
        padding: "10px 14px",
        borderRadius: 8,
        border: `1px solid ${bd}`,
        background: bg,
        color: col,
        cursor: picked === null ? "pointer" : "default",
        fontFamily: FB,
        fontSize: 15,
        lineHeight: 1.45
      }
    }, React.createElement("span", {
      style: {
        color: BURNT,
        fontWeight: 700,
        marginRight: 8
      }
    }, letters[i]), opt);
  })), picked !== null && React.createElement("div", {
    style: {
      marginTop: 14,
      padding: "12px 14px",
      borderRadius: 8,
      background: "#edf6f0",
      borderLeft: `3px solid ${picked === quiz.correct ? "#1a6b3c" : BURNT}`
    }
  }, React.createElement("div", {
    style: {
      fontWeight: 700,
      color: picked === quiz.correct ? "#187144" : BURNT,
      marginBottom: 6
    }
  }, picked === quiz.correct ? "✓ Correct" : "✗ Not quite"), React.createElement("div", {
    style: {
      color: "#3d554d",
      fontSize: 14,
      lineHeight: 1.6
    }
  }, renderInline(quiz.explanation))));
}
const COURSE_MEDIA_REVIEW = [{
  "focus": "Use the clip as a supplement to the written lesson and its checks.",
  "primary": "https://www.asme.org/codes-standards/find-codes-standards/dimensioning-and-tolerancing",
  "label": "Topic reference",
  "watch": "https://www.youtube.com/watch?v=cnt9sLxZxpk",
  "title": "Geometric Dimensioning & Tolerancing (GD&T) Introduction",
  "channel": "TriMech Tech Tips Channel",
  "date": "2021-07-19",
  "id": "cnt9sLxZxpk"
}, {
  "focus": "Use this focused source alongside the lesson rather than relying on the previous video.",
  "primary": "https://www.asme.org/codes-standards/find-codes-standards/dimensioning-and-tolerancing",
  "label": "Topic reference",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}, {
  "focus": "Use the clip as a supplement to the written lesson and its checks.",
  "primary": "",
  "label": "Topic reference",
  "watch": "https://www.youtube.com/watch?v=MxvJ9aWbiY8",
  "title": "GD&T Lesson 4: Datums & Datum Reference Frame",
  "channel": "R. Dean Odell",
  "date": "2022-03-16",
  "id": "MxvJ9aWbiY8"
}, {
  "focus": "Use the course example to read the control, tolerance zone and datum order. If you use the optional video, cross-check any symbol chart against the drawing’s invoked edition.",
  "primary": "https://www.asme.org/codes-standards/y14-standards",
  "label": "ASME Y14 standards: use the edition on the drawing",
  "watch": "https://www.youtube.com/watch?v=N346OP-_u-Q",
  "title": "Geometric Dimensioning and Tolerancing GD&T Symbols,Feature Control Frames, and Engineering Drawings",
  "channel": "Kay Rand Morgan",
  "date": "2026-03-14",
  "id": "N346OP-_u-Q"
}, {
  "focus": "Use this focused source alongside the lesson rather than relying on the previous video.",
  "primary": "https://www.keyence.com/ss/products/measure-sys/gd-and-t/type/",
  "label": "Topic reference",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}, {
  "focus": "Use this focused source alongside the lesson rather than relying on the previous video.",
  "primary": "https://www.asme.org/codes-standards/find-codes-standards/dimensioning-and-tolerancing",
  "label": "Identify the drawing’s invoked ASME edition before interpreting the envelope principle",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}, {
  "focus": "Use the lesson’s worked examples to compare parallelism, perpendicularity and angularity. Trace each tolerance zone back to its referenced datum before trying the quiz.",
  "primary": "https://www.asme.org/codes-standards/y14-standards",
  "label": "ASME Y14 standards: orientation controls",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}, {
  "focus": "YouTube does not allow this clip to be embedded. It is optional, and the in-course example does not require it.",
  "primary": "https://www.asme.org/codes-standards/y14-standards",
  "label": "Use the invoked ASME edition for interpretation; the GeoTolPro clip is direct-watch only",
  "watch": "https://www.youtube.com/watch?v=ch7XdSXsvtY",
  "title": "The MMC modifier with Position (Bonus Tolerance)",
  "channel": "GeoTolPro",
  "date": "2023-02-20",
  "id": ""
}, {
  "focus": "As you watch, compare the example with the written lesson. Follow the linked reference where version, requirements, or setup differ.",
  "primary": "",
  "label": "Topic reference",
  "watch": "https://www.youtube.com/watch?v=-CA5Qapp4qM",
  "title": "GD&T Bonus Tolerance Lesson 3 - NO MATH - MMC Explained Using Doughnuts!",
  "channel": "Quint GD&T",
  "date": "2017-12-25",
  "id": "-CA5Qapp4qM"
}, {
  "focus": "Use the written lesson and its exercise first.",
  "primary": "https://www.keyence.com/ss/products/measure-sys/gd-and-t/type/profile.jsp",
  "label": "Topic reference",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}, {
  "focus": "Use the written lesson and its exercise first.",
  "primary": "https://www.keyence.com/ss/products/measure-sys/gd-and-t/type/run-out-tolerance.jsp",
  "label": "Topic reference",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}, {
  "focus": "As you watch, compare the example with the written lesson. Follow the linked reference where version, requirements, or setup differ.",
  "primary": "",
  "label": "Topic reference",
  "watch": "https://www.youtube.com/watch?v=6Cb-u0_VQ5s",
  "title": "Avoiding Tolerance Stacks with GD&T",
  "channel": "GD&T Basics - Engineer Essentials",
  "date": "2022-05-13",
  "id": "6Cb-u0_VQ5s"
}, {
  "focus": "As you watch, compare the example with the written lesson. Follow the linked reference where version, requirements, or setup differ.",
  "primary": "",
  "label": "Topic reference",
  "watch": "https://www.youtube.com/watch?v=OonZQkwSZOk",
  "title": "An Updated Beginner's Guide to GD&T (Geometric Dimensioning and Tolerancing)",
  "channel": "ZEISS Research & Quality Solutions USA",
  "date": "2022-11-22",
  "id": "OonZQkwSZOk"
}, {
  "focus": "Complete the written lesson and knowledge check. No external video is required.",
  "primary": "",
  "label": "Use the original in-course drawing interpretation exercise as the primary activity",
  "watch": "",
  "title": "",
  "channel": "",
  "date": "",
  "id": ""
}];
function CourseMediaReview({
  index
}) {
  const media = COURSE_MEDIA_REVIEW[index];
  const [loadPlayer, setLoadPlayer] = React.useState(false);
  if (!media) return null;
  return React.createElement("section", {
    className: "cemedia",
    "data-media-lesson": index + 1,
    "aria-label": "Lesson media and references"
  }, React.createElement("h2", null, "Lesson media and references"), React.createElement("p", null, media.focus), media.primary && React.createElement("p", null, React.createElement("a", {
    href: media.primary,
    target: "_blank",
    rel: "noopener noreferrer"
  }, media.label)), media.watch && React.createElement("p", null, React.createElement("a", {
    href: media.watch,
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Optional: ", media.title || "Watch on YouTube"), React.createElement("small", null, [media.channel, media.date].filter(Boolean).join(" · "))), media.id && React.createElement("details", {
    onToggle: e => setLoadPlayer(e.currentTarget.open)
  }, React.createElement("summary", null, "Show video player"), loadPlayer && React.createElement(VideoEmbed, {
    video: {
      id: media.id,
      title: media.title
    }
  })));
}
function VideoEmbed({
  video
}) {
  if (!video || video.id === "PENDING_VERIFY" || !video.id) return null;
  return React.createElement("div", {
    style: {
      margin: "0 0 20px",
      borderRadius: 10,
      overflow: "hidden",
      border: `1px solid ${BORDER}`
    }
  }, React.createElement("div", {
    style: {
      position: "relative",
      paddingBottom: "56.25%",
      height: 0
    }
  }, React.createElement("iframe", {
    title: video.title,
    src: `https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`,
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      border: 0
    },
    allow: "accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture",
    allowFullScreen: true
  })), React.createElement("div", {
    style: {
      padding: "8px 12px",
      background: PANEL,
      color: MUTED,
      fontSize: 12
    }
  }, video.title));
}
function ResourceBlock({
  resource: r
}) {
  if (!r) return null;
  if (r.type === "reference") {
    return React.createElement("div", {
      style: {
        margin: "0 0 22px",
        borderRadius: 10,
        border: `1px solid ${BORDER}`,
        background: "#f6f9f7",
        overflow: "hidden"
      }
    }, React.createElement("div", {
      style: {
        padding: "10px 16px",
        background: PANEL,
        fontFamily: FD,
        letterSpacing: "0.06em",
        fontSize: 16,
        color: "#006b56",
        borderBottom: `1px solid ${BORDER}`
      }
    }, "\uD83D\uDCCE REFERENCE & FURTHER READING"), React.createElement("div", {
      style: {
        padding: "14px 16px"
      }
    }, React.createElement("ul", {
      style: {
        margin: "0 0 12px",
        paddingLeft: 20
      }
    }, r.items.map((it, i) => React.createElement("li", {
      key: i,
      style: {
        margin: "0 0 8px",
        lineHeight: 1.5
      }
    }, React.createElement("a", {
      href: it.url,
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        color: "#006b56",
        textDecoration: "underline",
        fontWeight: 600
      }
    }, it.label)))), React.createElement("p", {
      style: {
        margin: 0,
        lineHeight: 1.65,
        color: "#3d554d",
        fontSize: 14.5
      }
    }, renderInline(r.expansion))));
  }
  if (r.type === "diagram") {
    return React.createElement("div", {
      style: {
        margin: "0 0 22px",
        borderRadius: 10,
        border: `1px solid ${BORDER}`,
        background: "#f6f9f7",
        overflow: "hidden"
      }
    }, React.createElement("div", {
      style: {
        padding: "10px 16px",
        background: PANEL,
        fontFamily: FD,
        letterSpacing: "0.05em",
        fontSize: 18,
        color: "#006b56",
        borderBottom: `1px solid ${BORDER}`
      }
    }, r.title), React.createElement("div", {
      style: {
        padding: "16px"
      }
    }, r.caption && React.createElement("p", {
      style: {
        margin: "0 0 16px",
        lineHeight: 1.6,
        color: "#3d554d",
        fontSize: 14,
        fontStyle: "italic"
      }
    }, r.caption), React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 0
      }
    }, r.stages.map((s, i) => React.createElement("div", {
      key: i
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "stretch",
        borderRadius: 8,
        overflow: "hidden",
        border: `1px solid ${BORDER}`
      }
    }, React.createElement("div", {
      style: {
        width: 6,
        background: s.color,
        flexShrink: 0
      }
    }), React.createElement("div", {
      style: {
        padding: "10px 14px",
        background: "#fff",
        flex: 1
      }
    }, React.createElement("div", {
      style: {
        fontFamily: FD,
        fontSize: 18,
        letterSpacing: "0.03em",
        color: CREAM
      }
    }, s.label), React.createElement("div", {
      style: {
        color: "#3d554d",
        fontSize: 13.5,
        lineHeight: 1.5,
        marginTop: 3
      }
    }, s.detail))), i < r.stages.length - 1 && React.createElement("div", {
      style: {
        textAlign: "center",
        color: MUTED,
        fontSize: 18,
        lineHeight: 1,
        padding: "4px 0"
      }
    }, "\u2193"))))));
  }
  if (r.type === "summary") {
    return React.createElement("div", {
      style: {
        margin: "0 0 22px",
        padding: "16px 18px",
        borderRadius: 10,
        border: `1px solid ${BORDER}`,
        borderLeft: `4px solid ${BURNT}`,
        background: "#f0f7f3"
      }
    }, React.createElement("div", {
      style: {
        fontFamily: FD,
        fontSize: 15,
        letterSpacing: "0.06em",
        color: "#006b56",
        marginBottom: 8
      }
    }, "IN SUMMARY"), React.createElement("p", {
      style: {
        margin: 0,
        lineHeight: 1.65,
        color: "#25433b",
        fontSize: 15
      }
    }, renderInline(r.text)));
  }
  return null;
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function FinalExam({
  onResult
}) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const questions = useMemo(() => shuffle(GDT_FINAL_EXAM).map(q => {
    const opts = q.options.map((text, origIdx) => ({
      text,
      origIdx
    }));
    const so = shuffle(opts);
    return {
      ...q,
      displayOptions: so.map(o => o.text),
      displayCorrect: so.findIndex(o => o.origIdx === q.correct)
    };
  }), []);
  const score = questions.reduce((a, q, i) => a + (answers[i] === q.displayCorrect ? 1 : 0), 0);
  const pct = Math.round(score / questions.length * 100);
  const passed = score >= PASS_SCORE;
  const letters = ["A", "B", "C", "D"];
  function submit() {
    setSubmitted(true);
    if (onResult) onResult(score, passed);
  }
  return React.createElement("div", null, React.createElement("p", {
    style: {
      color: MUTED,
      marginBottom: 20,
      lineHeight: 1.6
    }
  }, questions.length, " questions from all four phases, random order, shuffled answers. Pass mark: ", React.createElement("strong", {
    style: {
      color: CREAM
    }
  }, "85% (", PASS_SCORE, "/", questions.length, ")"), " to earn the certificate."), questions.map((q, i) => React.createElement("div", {
    key: i,
    style: {
      border: `1px solid ${BORDER}`,
      borderRadius: 10,
      padding: "16px 18px",
      margin: "0 0 14px",
      background: "#f6f9f7"
    }
  }, React.createElement("div", {
    style: {
      fontWeight: 700,
      color: CREAM,
      marginBottom: 12,
      lineHeight: 1.5
    }
  }, React.createElement("span", {
    style: {
      color: BURNT,
      fontFamily: FD,
      marginRight: 8,
      fontSize: 17
    }
  }, i + 1, "."), React.createElement("span", {
    style: {
      color: MUTED,
      fontSize: 12,
      marginRight: 8
    }
  }, "[P", q.phase, "]"), q.question), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 7
    }
  }, q.displayOptions.map((opt, oi) => {
    const isPicked = answers[i] === oi,
      isCorrect = oi === q.displayCorrect;
    let bg = "#fff",
      bd = BORDER,
      col = "#25433b";
    if (submitted) {
      if (isCorrect) {
        bg = "#e3f1e8";
        bd = "#1a6b3c";
        col = CREAM;
      } else if (isPicked) {
        bg = "#f8ecdf";
        bd = BURNT;
        col = CREAM;
      }
    } else if (isPicked) {
      bg = "rgba(200,75,17,0.12)";
      bd = BURNT;
    }
    return React.createElement("button", {
      key: oi,
      onClick: () => !submitted && setAnswers(a => ({
        ...a,
        [i]: oi
      })),
      style: {
        textAlign: "left",
        padding: "9px 13px",
        borderRadius: 7,
        border: `1px solid ${bd}`,
        background: bg,
        color: col,
        cursor: submitted ? "default" : "pointer",
        fontFamily: FB,
        fontSize: 14.5,
        lineHeight: 1.45
      }
    }, React.createElement("span", {
      style: {
        color: BURNT,
        fontWeight: 700,
        marginRight: 8
      }
    }, letters[oi]), opt);
  })), submitted && React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 13.5,
      color: "#3d554d",
      lineHeight: 1.55,
      borderLeft: `3px solid ${answers[i] === q.displayCorrect ? "#1a6b3c" : BURNT}`,
      paddingLeft: 12
    }
  }, renderInline(q.explanation)))), !submitted ? React.createElement("button", {
    onClick: submit,
    style: {
      marginTop: 8,
      padding: "12px 28px",
      borderRadius: 8,
      border: "none",
      background: BURNT,
      color: "#fff",
      fontFamily: FD,
      fontSize: 20,
      letterSpacing: "0.05em",
      cursor: "pointer",
      textTransform: "uppercase"
    }
  }, "Submit Exam") : React.createElement("div", {
    style: {
      marginTop: 12,
      padding: "18px 22px",
      borderRadius: 10,
      background: PANEL,
      border: `1px solid ${passed ? "#1a6b3c" : BURNT}`
    }
  }, React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 32,
      color: passed ? "#187144" : BURNT,
      letterSpacing: "0.03em"
    }
  }, score, " / ", questions.length, " \xB7 ", pct, "%"), React.createElement("div", {
    style: {
      color: MUTED,
      marginTop: 4
    }
  }, passed ? "Pass — your certificate is now unlocked. See the Certificate tab." : `Below the 85% pass mark (${PASS_SCORE}/${questions.length}). Review and retry.`), React.createElement("button", {
    onClick: () => {
      setAnswers({});
      setSubmitted(false);
    },
    style: {
      marginTop: 14,
      padding: "9px 20px",
      borderRadius: 7,
      border: `1px solid ${BORDER}`,
      background: "transparent",
      color: CREAM,
      cursor: "pointer",
      fontFamily: FB
    }
  }, "Retake")));
}
function certId(name, dateStr) {
  const s = (name || "ANON") + "|" + dateStr + "|GDT";
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i) | 0;
  }
  const hex = (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
  return "CXE-GDT-" + hex.slice(0, 4) + "-" + hex.slice(4, 8);
}
function Certificate({
  passed,
  score
}) {
  const DARK = "#1a1208",
    CREAM = "#f5f0e8",
    BURNT = "#c84b11",
    PANEL = "#241a10",
    BORDER = "rgba(245,240,232,0.12)",
    MUTED = "#b8a98f";
  const FD = "'Bebas Neue','Barlow',system-ui,sans-serif",
    FB = "'Barlow',Georgia,serif";
  const [name, setName] = useState(() => lsGet("gdt-cert-name", ""));
  const dateStr = useMemo(() => new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  }), []);
  function updateName(v) {
    setName(v);
    lsSet("gdt-cert-name", v);
  }
  if (!passed) {
    return React.createElement("div", {
      style: {
        padding: "28px 24px",
        borderRadius: 12,
        border: `1px dashed ${BORDER}`,
        background: "rgba(0,0,0,0.18)",
        textAlign: "center"
      }
    }, React.createElement("div", {
      style: {
        fontSize: 40,
        marginBottom: 10
      }
    }, "\uD83D\uDD12"), React.createElement("div", {
      style: {
        fontFamily: FD,
        fontSize: 26,
        color: CREAM,
        letterSpacing: "0.03em"
      }
    }, "Certificate Locked"), React.createElement("p", {
      style: {
        color: MUTED,
        marginTop: 8,
        lineHeight: 1.6,
        maxWidth: 460,
        margin: "8px auto 0"
      }
    }, "Pass the Final Exam at ", React.createElement("strong", {
      style: {
        color: CREAM
      }
    }, "85% (", PASS_SCORE, "/", EXAM_TOTAL, ")"), " or higher to unlock your certificate of completion."));
  }
  const id = certId(name, dateStr);
  return React.createElement("div", null, React.createElement("div", {
    style: {
      marginBottom: 16,
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, React.createElement("label", {
    style: {
      color: MUTED,
      fontSize: 14
    }
  }, "Name on certificate:"), React.createElement("input", {
    value: name,
    onChange: e => updateName(e.target.value),
    placeholder: "Your name",
    style: {
      padding: "8px 12px",
      borderRadius: 7,
      border: `1px solid ${BORDER}`,
      background: PANEL,
      color: CREAM,
      fontFamily: FB,
      fontSize: 15,
      minWidth: 200
    }
  }), React.createElement("button", {
    onClick: () => window.print(),
    style: {
      padding: "8px 16px",
      borderRadius: 7,
      border: `1px solid ${BORDER}`,
      background: "transparent",
      color: CREAM,
      cursor: "pointer",
      fontFamily: FB
    }
  }, "\uD83D\uDDA8 Print / Save PDF")), React.createElement("div", {
    style: {
      border: `2px solid ${BURNT}`,
      borderRadius: 14,
      padding: "36px 32px",
      background: "linear-gradient(160deg, #241a10 0%, #1a1208 100%)",
      textAlign: "center",
      position: "relative"
    }
  }, React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 14,
      letterSpacing: "0.28em",
      color: "#e8a87c"
    }
  }, "CORTEXEDGE E-LEARNING"), React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 40,
      letterSpacing: "0.04em",
      color: CREAM,
      margin: "14px 0 4px"
    }
  }, "Certificate of Completion"), React.createElement("div", {
    style: {
      width: 80,
      height: 3,
      background: BURNT,
      margin: "10px auto 22px"
    }
  }), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 15
    }
  }, "This certifies that"), React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 34,
      color: CREAM,
      letterSpacing: "0.02em",
      margin: "8px 0",
      minHeight: 40
    }
  }, name || "—"), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 15,
      lineHeight: 1.6,
      maxWidth: 520,
      margin: "0 auto"
    }
  }, "has completed the training course"), React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 26,
      color: "#e8a87c",
      letterSpacing: "0.02em",
      margin: "8px 0 4px"
    }
  }, "Geometric Dimensioning & Tolerancing"), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 14
    }
  }, "Handling, Transmission & Rules \xB7 15 Lessons"), React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 36,
      margin: "24px 0 8px",
      flexWrap: "wrap"
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 24,
      color: CREAM
    }
  }, score, "/", EXAM_TOTAL), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 12,
      letterSpacing: "0.05em"
    }
  }, "EXAM SCORE")), React.createElement("div", null, React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 24,
      color: CREAM
    }
  }, Math.round(score / EXAM_TOTAL * 100), "%"), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 12,
      letterSpacing: "0.05em"
    }
  }, "RESULT")), React.createElement("div", null, React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 24,
      color: CREAM
    }
  }, dateStr), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 12,
      letterSpacing: "0.05em"
    }
  }, "DATE"))), React.createElement("div", {
    style: {
      color: MUTED,
      fontSize: 12,
      letterSpacing: "0.08em",
      marginTop: 6
    }
  }, "VERIFICATION ID \xB7 ", id), React.createElement("div", {
    style: {
      marginTop: 26,
      padding: "14px 16px",
      borderRadius: 8,
      background: "rgba(200,75,17,0.10)",
      border: `1px solid ${BORDER}`,
      textAlign: "left"
    }
  }, React.createElement("div", {
    style: {
      fontFamily: FD,
      fontSize: 14,
      letterSpacing: "0.06em",
      color: "#e8a87c",
      marginBottom: 6
    }
  }, "\u26A0 IMPORTANT \u2014 PLEASE READ"), React.createElement("p", {
    style: {
      margin: 0,
      color: "#d8ccb5",
      fontSize: 12.5,
      lineHeight: 1.6
    }
  }, "This certificate reflects completion of a ", React.createElement("strong", {
    style: {
      color: CREAM
    }
  }, "training and awareness course for reference purposes only"), ". CortexEdge is ", React.createElement("strong", {
    style: {
      color: CREAM
    }
  }, "not a standards body or certification authority"), ", and this course does not constitute an official ASME certification or a professional GD&T credential (such as GDTP). ASME Y14.5-2018 and its related standards are the governing documents, and the drawing and contract control in any specific application. Always verify interpretations against the cited standard revision and your engineering and quality authorities. Content reflects ASME Y14.5-2018 (R2024) as of early 2026 and is subject to change."))));
}
const CE_FLOWS = [["Design intent to tolerance zone", ["Name the function", "What mating behavior must the drawing protect?"], ["Choose a zone", "Compare a radial requirement with a coordinate zone."], ["Plan the check", "Can inspection measure the intended condition?"]], ["Orient yourself on a drawing", ["Read the invoked standard", "Verify the edition in notes or title block."], ["Find the nominal geometry", "Find the boxed dimensions that describe the target."], ["Find the allowed variation", "Read the corresponding geometric control."]], ["Set up the frame", ["Identify the physical feature", "Locate the feature called out by each datum symbol."], ["Follow precedence", "Engage the referenced features in the specified sequence."], ["Verify your alignment", "Confirm the setup represents the intended assembly."]], ["Read the control frame left to right", ["Identify the control", "Name the geometric characteristic."], ["Describe the zone", "State its shape, magnitude, and modifier if present."], ["Read the references", "Confirm which datum references are present and in what order."]], ["Select a form control", ["Identify what deforms", "A line element, a surface, or the full cylindrical shape."], ["Pick the matching control", "Compare straightness, flatness, circularity, and cylindricity."], ["Plan the measurement", "Do not substitute a size reading for a form check."]], ["Separate size from form", ["Find the size limits", "Identify the controlled feature of size."], ["Check the envelope rule", "Check the invoked standard and any exceptions."], ["Inspect the requirements", "Do not presume one caliper reading settles all form questions."]], ["Resolve an orientation requirement", ["Name the relationship", "Parallel, perpendicular, or set at a basic angle."], ["Find the referenced datum", "Check the frame the requirement uses."], ["Read the zone", "Separate allowed orientation from location."]], ["Interpret position", ["Locate the target", "Find the basic geometry and datum frame."], ["Read the tolerance zone", "Confirm its shape and any material-condition modifier."], ["Compare like with like", "Confirm the inspection output uses the specified deviation convention."]], ["Choose the modifier by function", ["Name the fit goal", "Clearance, alignment, or a minimum material requirement."], ["Read the modifier", "Separate the controlled feature from datum references."], ["Confirm the measured case", "Apply only the tolerance or datum mobility the drawing allows."]], ["Interpret a profile band", ["Find the true profile", "Identify the underlying nominal geometry."], ["Read the boundaries", "Check total width and any unequal disposition."], ["Verify the setup", "Confirm the datum references if present."]], ["Separate the runout checks", ["Identify the reference axis", "Use the drawing's specified datum setup."], ["Identify the control", "Distinguish circular from total runout."], ["Check legacy symbols", "Interpret under the standard edition named on the drawing."]], ["Build a tolerance stack", ["Name the functional gap", "Define the outcome and a positive direction."], ["Trace the contributors", "Build the loop and avoid counting basic dimensions twice."], ["Choose the method", "Document assumptions before relying on a statistical result."]], ["Choose how to inspect", ["Read the requirement", "Identify the zone, references, and modifiers."], ["Match a measurement method", "Compare the evidence a gage, CMM, or other method supplies."], ["Check the alignment", "Confirm the setup honors the stated datum precedence."]], ["Review a drawing in passes", ["Set the frame", "Check the drawing notes and locate the datum sequence."], ["Translate the callouts", "Describe each zone and compute the needed cases."], ["Plan verification", "Identify how each requirement will be checked and where to ask questions."]]];
function CEFlow({
  index
}) {
  const flow = CE_FLOWS[index];
  if (!flow) return null;
  return React.createElement("figure", {
    className: "ce-visual",
    "data-lesson-map": index + 1
  }, React.createElement("div", {
    className: "ce-tag"
  }, "LESSON MAP"), React.createElement("h2", null, flow[0]), React.createElement("ol", {
    className: "ce-flow"
  }, flow.slice(1).map(([label, detail], i) => React.createElement("li", {
    key: label
  }, React.createElement("span", {
    className: "ce-n",
    "aria-hidden": "true"
  }, String(i + 1).padStart(2, "0")), React.createElement("strong", null, label), detail, i < 2 && React.createElement("span", {
    className: "ce-arrow",
    "aria-hidden": "true"
  }, "\u2192")))), React.createElement("figcaption", null, "Use this summary as a reading aid; follow the applicable authority for real work."));
}
function GDTTrackApp() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [examScore, setExamScore] = useState(() => parseInt(lsGet("gdt-exam-score", "-1"), 10));
  const [passed, setPassed] = useState(() => lsGet("gdt-passed", "0") === "1");
  const lessons = GDT_LESSONS;
  const isExam = active === 14,
    isCert = active === 15;
  const lesson = !isExam && !isCert ? GDT_LESSONS[active] : null;
  const phaseGroups = useMemo(() => {
    const g = {};
    GDT_LESSONS.forEach((l, i) => {
      (g[l.phase] = g[l.phase] || []).push({
        ...l,
        _idx: i
      });
    });
    return g;
  }, []);
  const go = i => {
    setActive(i);
    setMenuOpen(false);
    requestAnimationFrame(() => {
      document.getElementById("ce-reading")?.focus();
      window.scrollTo(0, 0);
    });
  };
  function handleResult(score, didPass) {
    setExamScore(score);
    lsSet("gdt-exam-score", String(score));
    if (didPass) {
      setPassed(true);
      lsSet("gdt-passed", "1");
    }
  }
  return React.createElement("div", {
    className: "ce-app"
  }, React.createElement("a", {
    className: "ce-skip",
    href: "#ce-reading"
  }, "Skip to course content"), React.createElement("header", {
    className: "ce-bar"
  }, React.createElement("div", {
    className: "ce-wrap ce-bar-inner"
  }, React.createElement("a", {
    className: "ce-brand",
    href: "../"
  }, React.createElement("i", {
    className: "ce-mark",
    "aria-hidden": "true"
  }), React.createElement("span", null, "CortexELearn")), React.createElement("a", {
    className: "ce-back",
    href: "../"
  }, "\u2190 All courses"))), React.createElement("section", {
    className: "ce-wrap ce-hero",
    "aria-label": "Course overview"
  }, React.createElement("div", {
    className: "ce-tag"
  }, "Engineering practice"), React.createElement("div", {
    className: "ce-course-title"
  }, "Geometric Dimensioning & Tolerancing"), React.createElement("p", null, "Translate drawing callouts into functional requirements you can inspect."), React.createElement("section", {
    className: "ce-study",
    "aria-label": "Course guide"
  }, React.createElement("strong", null, "How to use this course"), React.createElement("p", null, "Work through each lesson and its knowledge check. The final assessment uses all 53 questions; pass with 46 correct. Progress is saved in this browser, not synced.")), React.createElement("div", {
    className: "ce-trackmeta"
  }, React.createElement("span", null, lessons.length, " lessons"), React.createElement("span", null, "Knowledge checks"), React.createElement("span", null, "Final assessment"))), React.createElement("div", {
    className: "ce-wrap ce-layout"
  }, React.createElement("button", {
    type: "button",
    className: "ce-toggle",
    "aria-expanded": menuOpen,
    "aria-controls": "ce-outline",
    onClick: () => setMenuOpen(o => !o)
  }, menuOpen ? "Hide course outline" : "Show course outline"), React.createElement("nav", {
    className: "ce-outline cui-sidebar" + (menuOpen ? " is-open" : ""),
    id: "ce-outline",
    "aria-label": "Course outline"
  }, React.createElement("div", {
    className: "ce-out-title"
  }, "Course outline"), Object.entries(phaseGroups).map(([phase, items]) => React.createElement("div", {
    key: phase
  }, React.createElement("div", {
    className: "ce-group"
  }, phase), items.map(l => React.createElement("button", {
    key: l._idx,
    type: "button",
    onClick: () => go(l._idx),
    "aria-current": active === l._idx ? "step" : undefined
  }, React.createElement("span", {
    className: "ce-n"
  }, String(l._idx + 1).padStart(2, "0")), React.createElement("span", null, l.title))))), React.createElement("div", {
    className: "ce-group"
  }, "Assessment"), React.createElement("button", {
    type: "button",
    onClick: () => go(lessons.length),
    "aria-current": isExam ? "step" : undefined
  }, "Final Exam"), React.createElement("button", {
    type: "button",
    onClick: () => go(lessons.length + 1),
    "aria-current": isCert ? "step" : undefined
  }, "Certificate")), React.createElement("main", {
    className: "ce-main"
  }, React.createElement("div", {
    className: "ce-lesson",
    id: "ce-reading",
    tabIndex: -1
  }, isCert ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "ce-tag"
  }, "ACHIEVEMENT"), React.createElement("h1", null, "Certificate"), React.createElement(Certificate, {
    passed: passed,
    score: examScore < 0 ? 0 : examScore
  })) : isExam ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "ce-tag"
  }, "ASSESSMENT"), React.createElement("h1", null, "Final Exam"), React.createElement(FinalExam, {
    onResult: handleResult
  })) : React.createElement(React.Fragment, {
    key: active
  }, React.createElement("div", {
    className: "ce-tag"
  }, lesson.phase, " \xB7 ", lesson.type, " \xB7 ", lesson.time, " \xB7 Lesson ", active + 1, " of ", lessons.length), React.createElement("h1", null, lesson.title), React.createElement("p", {
    className: "ce-lede"
  }, lesson.subtitle), React.createElement("section", {
    className: "ce-study",
    "aria-label": "Study guide"
  }, React.createElement("strong", null, "Study this lesson"), React.createElement("p", null, "Find the key idea, try a small example, then check what you learned."), React.createElement("nav", {
    "aria-label": "Lesson sections"
  }, React.createElement("a", {
    href: "#ce-learn"
  }, "Learn"), React.createElement("a", {
    href: "#ce-resources"
  }, "Resources"), React.createElement("a", {
    href: "#ce-knowledge"
  }, "Knowledge check"))), React.createElement("div", {
    className: "ce-study-jump",
    id: "ce-learn"
  }, React.createElement(CEFlow, {
    index: active
  })), React.createElement("div", {
    className: "ce-reading"
  }, lesson.content.map((b, i) => React.createElement(ContentBlock, {
    key: i,
    block: b
  }))), React.createElement("div", {
    className: "ce-study-jump",
    id: "ce-resources"
  }, React.createElement(CourseMediaReview, {
    key: active,
    index: active
  }), React.createElement(ResourceBlock, {
    resource: lesson.resource
  })), React.createElement("h2", {
    className: "ce-check ce-study-jump",
    id: "ce-knowledge"
  }, "Knowledge Check"), lesson.quizzes.map((q, i) => React.createElement(Quiz, {
    key: i,
    quiz: q,
    idx: i
  })), React.createElement("div", {
    className: "ce-lesson-footer"
  }, React.createElement("button", {
    type: "button",
    className: "ce-action",
    disabled: active === 0,
    onClick: () => go(Math.max(0, active - 1))
  }, "\u2190 Previous"), React.createElement("button", {
    type: "button",
    className: "ce-action ce-action-next",
    onClick: () => go(Math.min(lessons.length, active + 1))
  }, active === lessons.length - 1 ? "Final Exam →" : "Next lesson →")))), React.createElement("p", {
    className: "ce-lede",
    style: {
      margin: "30px 0 0",
      fontSize: 13
    }
  }, React.createElement("strong", null, "Training only \u2014 not engineering authority."), " This is a training and awareness course for reference. CortexEdge is not a standards body or certification authority. ASME Y14.5 and your drawing and contract govern in any specific application; verify specifics with your engineering and quality organizations. Content reflects ASME Y14.5-2018 (R2024) as of early 2026 and requires SME review before operational reliance."))));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(GDTTrackApp, null));
