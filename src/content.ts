/* ============================================================
   Content for the monograph. Copy is Aashi's own, carried over
   from the static edition so nothing is paraphrased in transit.
   ============================================================ */

export const profile = {
  name: 'Aashi Richhariya',
  meridian: 'Toronto \u00b7 43\u00b0N 79\u00b0W',
  email: 'aashi.rich@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aashi-richhariya-81415a163',
  /* The hero used to open with "The block is the new screen. Agentic
     platforms are composed of contracts, not pages." That is a thesis
     statement, not an introduction: a recruiter three seconds in
     learned neither the title nor the discipline. Role first, then
     what the role actually does, in words a hiring manager uses. */
  role: "Principal Product Designer",
  discipline: "Design Systems",
  /* The claim stands. The three things it rests on are features, so
     each is a name and a line, not a sentence with a colon in it.
     The glosses are short because they are written out a character
     at a time and nobody waits through a paragraph. */
  claim: "I design the systems other teams build on.",
  features: [
    { term: "Token architecture", gloss: "Decisions every product inherits." },
    { term: "Multi-brand theming", gloss: "Many brands, one system." },
    { term: "Governance at Fortune 500 scale", gloss: "What holds as teams grow." },
  ],
  /* The soft gate on the locked case studies. Change it here. */
  casePin: "2026",
  scope: "50+ designers \u00b7 7 product tracks \u00b7 4 brands",
};

export type PlateMeta = { k: string; v: string };
export type Film = {
  src: string;
  poster: string;
  caption: string;
  length: string;
  ratio?: string;
};
export type Plate = {
  id: string;
  client: string;
  logo: string | null;
  /* Pulled from each case page's cover in the static edition, so the
     listing can say who the work was for and what it was in one line
     without reprinting the essay. `lede` is the first sentence of
     `dek`; the full `dek` opens the project page. */
  sector: string | null;
  lede: string;
  dek: string;
  clientFull: string | null;
  role: string | null;
  duration: string | null;
  /* The case study itself, lifted from each project's own page in the
     static edition. This is the detail the index no longer carries. */
  sections: {
    label: string | null;
    heading: string | null;
    paras: string[];
    bullets?: string[];
    film?: Film;
    /* A figure is a still unless it carries `video`, in which case
       `src` is its poster and the clip loops silently in its place. */
    figures?: { src: string; alt: string; caption: string; video?: string; ratio?: string }[];
  }[];
  outcomes: { stat: string; label: string }[];
  /* The case's own film, shown directly under the cover. `ratio` is
     the film's aspect, so a case is not stuck with one shape. */
  film?: Film | null;
  /* The source files, where there are any to point at. Listed under
     the engagement facts on the case page, never on the index. */
  links?: { label: string; href: string; note?: string }[];
  titleTop: string;
  titleItalic: string;
  year: string;
  meta: PlateMeta[];
  body: string[];
};

export const plates: Plate[] = [
  {
    "id": "coreai",
    "client": "Publicis Sapient",
    "clientFull": "Publicis Sapient · CoreAI",
    "logo": "/logos/publicisgroupe.png",
    "sector": "AI workflow · Enterprise platform",
    "year": "2023 / 2025",
    "titleTop": "The App Framework",
    "titleItalic": "on CoreAI.",
    "role": "Design Lead, App Framework",
    "duration": "Publicis Groupe · pharma, finance and CPG",
    "lede": "The foundation of an agentic platform: the block container, build and run modes, the context plane and the conversational surface.",
    "dek": "The foundation of Publicis Groupe's agentic AI platform: the block container, Build and Run modes, the Context Plane and the ALX conversational surface. A ground-up redesign for the way teams build with autonomous agents and the component vocabulary seven product tracks now ship against.",
    "meta": [
      {
        "k": "Client",
        "v": "Publicis Groupe: internal platform."
      },
      {
        "k": "Medium",
        "v": "Agentic platform UX. App framework, workflow surfaces, agent-native conversational layer."
      },
      {
        "k": "Dimensions",
        "v": "Foundation for 7 product tracks. 50+ designers build against it; 100+ workflow templates run on it."
      },
      {
        "k": "Role",
        "v": "Lead Experience Designer. I own the framework end-to-end; App Framework ownership since May 2024."
      }
    ],
    "body": [],
    "sections": [
      {
        "label": "The Brief",
        "heading": "An agent-first platform, redesigned from the ground up.",
        "paras": [
          "As artificial intelligence shifts from static models to intelligent, autonomous agents, CoreAI set out to create a platform that empowers teams to build, customize and run agentic workflows across industries.",
          "The v3 platform (codenamed Hudson) was a ground up redesign built around modular agents that could reason, act and collaborate. These agents weren't just tools; they were decision makers with context, capable of driving real outcomes across domains like pharma, finance and consumer goods.",
          "As Design Lead for the App Framework, I was responsible for designing CoreAI's foundational experiences:"
        ],
        "bullets": [
          "The block container, the modular unit that powers every workflow",
          "Build Mode, where teams create, test and configure agentic workflows",
          "Run Mode, where end users execute those workflows and see intelligent results",
          "The Context Plane, a shared memory system powering contextual understanding",
          "ALX, a conversational interface that collects inputs, configures agents and gathers insights in real time"
        ],
        "figures": [
          {
            "src": "/case/coreai/cover.jpg",
            "alt": "The CoreAI v3 platform, across its surfaces",
            "caption": "The v3 platform. One component vocabulary across seven product tracks.",
            "ratio": "2000 / 1098"
          }
        ]
      },
      {
        "label": "The Problem",
        "heading": "Users were no longer calling models. They were building systems.",
        "paras": [
          "The introduction of agentic workflows added a new layer of complexity. Users weren't just calling models anymore; they were building intelligent systems that needed configuration, memory, tools and oversight.",
          "Earlier versions were rigid for advanced customisation, complex for the non-technical operators who used them daily and opaque exactly where it mattered: they lacked clear transparency into how agents reasoned and acted."
        ],
        "bullets": [
          "Designing an approachable, modular system for building agent workflows",
          "Ensuring clarity across multiple modes of interaction: visual and conversational",
          "Creating a cohesive design system across 7+ teams and 50+ designers",
          "Supporting data-rich, stateful and asynchronous workflows without overwhelming the user"
        ],
        "figures": []
      },
      {
        "label": "The Work",
        "heading": "The block and the two modes built on it.",
        "paras": [
          "The block container is the core building unit of the entire CoreAI platform. Every agent, task and tool is encapsulated inside a block, making it the visual and functional foundation of workflows. The block container had to support both novice users and advanced developers, serving as a scalable UI model for the entire platform.",
          "Build Mode is where creators and admins configure their agents and connect them into complete workflows. Think of it as a no code development environment for intelligent systems. Build Mode empowered creators without overwhelming them by balancing transparency with control.",
          "Run Mode is where workflows are triggered by end users to generate intelligent outputs. Here the focus shifts from creation to execution, delivering a clean, minimal experience. This was the interface most clients touched daily, so clarity, speed and confidence were key."
        ],
        "bullets": [
          "Consistent structure across input, processing and output types",
          "Drag-and-drop composition of agentic blocks, with visual cues for task types, execution paths and dependencies",
          "Templated Run Mode views per workflow type, with inline customisation of inputs",
          "An expandable insights panel showing reasoning paths, context sources and tool actions"
        ],
        "figures": [
          {
            "src": "/case/coreai/block-container.jpg",
            "alt": "Block component setup",
            "caption": "The block container. Every agent, task and tool lives inside one.",
            "ratio": "1800 / 1110"
          },
          {
            "src": "/case/coreai/build-mode.jpg",
            "alt": "Build Mode documentation",
            "caption": "Build Mode. A no-code environment for composing agentic workflows.",
            "ratio": "1800 / 1110"
          },
          {
            "src": "/case/coreai/run-mode.jpg",
            "alt": "Run Mode workflow",
            "caption": "Run Mode. The surface most clients touched daily.",
            "ratio": "1800 / 1110"
          }
        ]
      },
      {
        "label": "Context",
        "heading": "Agents reason only as well as what they can see.",
        "paras": [
          "Agentic workflows require more than just input: they need access to relevant context to reason well. I led the design of the Context Plane, which lets people upload documents, databases and structured data, manage the knowledge tied to a workflow and inspect what an agent actually sees before it decides anything.",
          "Not all users interact via visual workflows; many prefer natural language. ALX is the conversational layer. I designed it to balance familiar chat interaction with the depth of agentic reasoning happening behind the scenes, using structured message components for hybrid input and smart fallback flows for errors, ambiguity or missing data."
        ],
        "bullets": [
          "Safe, predictable Retrieval-Augmented Generation, with fallback states for missing or malformed context",
          "Reuse of block-level metadata, so the conversational and visual modes stay consistent"
        ],
        "figures": [
          {
            "src": "/case/coreai/context-plane.jpg",
            "alt": "Context Plane accessibility documentation",
            "caption": "The Context Plane, with its accessibility specification.",
            "ratio": "1800 / 1110"
          }
        ]
      },
      {
        "label": "Standards",
        "heading": "Systems aren't just well designed. They are teachable.",
        "paras": [
          "As the CoreAI platform scaled across teams and clients, I recognized that great systems aren't just well designed; they're sustainable, shareable and teachable.",
          "I led cross functional initiatives that helped stabilize a v1 launch timeline, align 50+ designers on shared standards and reduce engineering ambiguity through clear QA practices.",
          "Leadership, for me, isn't about claiming credit. It's about making space for better ideas, quieter voices and more thoughtful execution and about holding high standards while multiplying the talent around you."
        ],
        "bullets": [
          "Documentation that designers and engineers could grow within",
          "Component standards defined with the design systems team",
          "Keyboard-friendly navigation and screen reader support across blocks, canvas and execution flows",
          "Guidance and fallback mechanisms for varying levels of AI literacy"
        ],
        "figures": [
          {
            "src": "/case/coreai/block-spec.jpg",
            "alt": "Block container specification sheet",
            "caption": "The written standard. What the component is and what it owes a user.",
            "ratio": "1800 / 975"
          },
          {
            "src": "/case/coreai/cui-poster.jpg",
            "video": "/case/coreai/cui.mp4",
            "alt": "The CUI v3 component library, the voice orb and the chat shell.",
            "caption": "CUI v3. The library, the voice surface and the chat shell composed from it.",
            "ratio": "1180 / 1266"
          }
        ]
      }
    ],
    "outcomes": [
      {
        "stat": "$100M",
        "label": "New investment secured post-MVP."
      },
      {
        "stat": "$5M+",
        "label": "New client business from enterprise sectors."
      },
      {
        "stat": "7+",
        "label": "Teams shipping on one shared design foundation."
      },
      {
        "stat": "40%",
        "label": "Faster time-to-workflow for internal and external users."
      }
    ],
    "film": {
      "src": "/case/coreai/walkthrough.mp4",
      "poster": "/case/coreai/walkthrough-poster.jpg",
      "caption": "The platform in use: workspaces, Build Mode and the agent surface.",
      "length": "1 min 27 sec"
    }
  },
  {
    "meta": [],
    "body": [],
    "logo": "/logos/circlek.png",
    "sections": [],
    "outcomes": [],
    "clientFull": "Circle K · Alimentation Couche-Tard",
    "role": "Principal Design System Lead",
    "duration": null,
    "titleItalic": "revival.",
    "id": "circlek",
    "client": "Circle K",
    "sector": "Retail · Design systems",
    "year": "2025 / Present",
    "titleTop": "A design system",
    "lede": "Reviving the core design system across multiple products, including the global mobile application and bringing acquired ventures under one design ecosystem.",
    "dek": "Reviving the core design system across multiple products, including the global mobile application and bringing acquired ventures under one design ecosystem. Commissioned to build a streamlined design-system practice that scales across the organisation."
  },
  {
    "id": "pollin",
    "titleTop": "A calmer",
    "titleItalic": "clinical day.",
    "year": "2022 / 2024",
    "meta": [],
    "body": [],
    "client": "Pollin · FH Health",
    "logo": "/logos/pollin.png",
    "sector": "Healthcare · Multi-product",
    "lede": "One system, two audiences, four surfaces: native iOS, native Android, responsive web for patients in treatment and an EMR-integrated dashboard for their clinicians.",
    "dek": "One system, two audiences, four surfaces: native iOS, native Android, responsive web for patients in treatment and an EMR-integrated dashboard for their clinicians. I led the design of all four and I started by sitting in the clinic rather than in a file.",
    "clientFull": "Pollin Fertility",
    "role": "Senior Experience Designer, Contract",
    "duration": "July 2022 – February 2024",
    "sections": [
      {
        "label": "The Brief",
        "heading": "A slow emergency, made quieter.",
        "paras": [
          "Fertility care is a slow emergency. Patients live inside a cycle that does not negotiate; clinicians live inside a schedule that does; the chart moves between them with the patience of a paper file in a hurry.",
          "Before I designed anything, I sat in the clinic. I went to cycles of clinical meetings, sat through mornings in the waiting area and heard the same conversation between a nurse and a patient three times before lunch. I watched where the chart got reopened. I watched what the clinician quietly retyped instead of correcting: the small, uncomplaining workaround that never appears in a requirements document and never gets raised in a workshop, because to the person doing it, it is simply Tuesday. Sitting still like that set the brief more accurately than the brief did.",
          "What it told me was that Pollin did not need a product. It needed one system serving two audiences across four surfaces: native iOS, native Android and responsive web for patients in active treatment and an EMR-integrated dashboard for the clinicians those patients depend on. On the patient side, medication timing, lab results, monitoring appointments and real emotional weight all converge on one interface. On the clinician side, the same underlying data has to feel as sharp as a surgical tray. My job was designing for coherence across all of it: holding both registers in one system and being the person accountable when they disagreed."
        ],
        "figures": [
          {
            "src": "/case/pollin/cover.jpg",
            "alt": "Pollin on three phones: sign in, onboarding and the milestone list.",
            "caption": "Pollin on three surfaces. Signing in, onboarding and the milestone list a patient lives in.",
            "ratio": "1460 / 1209"
          }
        ]
      },
      {
        "label": "The Work",
        "heading": "One system. Two audiences. Four surfaces.",
        "paras": [
          "The patient apps, the clinician dashboard, the EMR portal and the lab-results pipeline became one design system with two voices: soft where the patient lives, sharp where the clinician works, shared where the data crossed between them. I set the direction and owned the seams; the other designers on the product built inside the system with me; the engineering team made it real; the clinic's nurse leads told me weekly where it was still wrong and rejected any state that added a click at seven in the morning.",
          "Native iOS, native Android and responsive web: cycle tracking, medication scheduling, lab results, appointment management. I designed each surface to lower anxiety without sacrificing medical accuracy. Reminders arrive on time and stop arriving once acknowledged. Results explain themselves in language that does not require a degree to read: copy I drafted and then took back to the clinic's nurses twice, because the first version was accurate and still frightening.",
          "I designed the clinician dashboard end to end: scheduling, test ordering, lab results, clinical reporting. The structure came from what I had watched in the clinic rather than from the workflow the org chart described: including the retyping, which I treated as a design defect rather than a training problem. Chart-prep time fell; double-entry between systems fell with it.",
          "The hardest design problem was at the join: where the clinician's order becomes the patient's notification, where the lab result returns to the dashboard, where a protocol change propagates to the cycle plan. I designed the seam between systems to be inspectable, not invisible. Clinicians could see what the patient had been shown; patients could see what the clinic had received. The integration engineers held me to what the EMR could actually guarantee and the design got more honest for it.",
          "I built and governed a centralised Figma system covering the patient apps, the web experience and the clinician dashboard: one source of truth, one component vocabulary. Components stayed shared where the meaning was shared (results, schedules, medications) and forked where the audiences diverged, in tone, density and escalation. Deciding which of those two things a given component was became the most useful conversation the design team had each week."
        ],
        "figures": [
          {
            "src": "/case/pollin/onboarding-poster.jpg",
            "video": "/case/pollin/onboarding.mp4",
            "alt": "The Pollin onboarding carousel, four screens.",
            "caption": "Onboarding. Four screens, each naming one thing the app will carry for you.",
            "ratio": "706 / 1530"
          },
          {
            "src": "/case/pollin/splash-poster.jpg",
            "video": "/case/pollin/splash.mp4",
            "alt": "The Pollin launch screen, the mark settling.",
            "caption": "The launch screen. The mark settles before the first frame of the app.",
            "ratio": "748 / 1622"
          }
        ]
      },
      {
        "label": "Reflection",
        "heading": "Nobody talks about the design any more.",
        "paras": [
          "Pollin still runs on the system I led. The most quietly satisfying outcome of the whole engagement is that nobody inside the clinic talks about the design any more. They talk about the cycle.",
          "What I carry out of it is the method rather than the screens. Being embedded is not a research technique; it is the only way to find the workaround that nobody reports. And this is the project I point to when someone asks about multi-product leadership: two audiences, four surfaces, one component vocabulary, one seam designed to be inspectable and one person accountable for whether all of it cohered. That is what a systems thinker designing for coherence across multiple products actually does on a Tuesday."
        ]
      }
    ],
    "outcomes": [
      {
        "stat": "85%+",
        "label": "Patient engagement across active cycles: doses logged on the day they were taken."
      },
      {
        "stat": "40%",
        "label": "More efficient clinical workflow: chart prep stopped eating the morning."
      },
      {
        "stat": "1",
        "label": "One source of truth across patient and provider: two audiences, one component vocabulary."
      },
      {
        "stat": "0",
        "label": "Double entries between the clinician dashboard and the EMR; the chart is typed once."
      }
    ]
  },
  {
    "id": "lululemon",
    "titleTop": "An Android app in six months,",
    "titleItalic": "and the system under it.",
    "year": "2026",
    "meta": [],
    "body": [],
    "client": "lululemon",
    "logo": "/logos/lululemon.png",
    "sector": "Apparel · Android · Design systems",
    "lede": "Phase one of lululemon's Android app, and the design system it is built from, released on the Google Play Store in under six months.",
    "dek": "Phase one of lululemon's Android app, and the design system it is built from, released on the Google Play Store in under six months. I was the design lead on both. The brief was parity with a mature iOS product, and the rule I set to resolve it governed everything after: the system defers to Android's own conventions rather than to a house vocabulary or to the iOS names.",
    "clientFull": "Lululemon Athletica",
    "role": "Design lead",
    "duration": "February – August 2026",
    "film": {
      "src": "/case/lululemon/shop-flow.mp4",
      "poster": "/case/lululemon/shop-poster.jpg",
      "caption": "The prototype, run end to end: shop, category, filters, product, size and colour, bag, checkout, order placed.",
      "length": "2 min 16 sec",
      "ratio": "1920 / 1080"
    },
    "sections": [
      {
        "label": "Overview",
        "heading": "A mature iOS product, and an Android app at phase one.",
        "paras": [
          "lululemon is a global athletic apparel company whose customers had a mature iOS app and an Android app at phase one. Alpine was that Android build. Zest Global was the Android design system it would be assembled from. Neither existed in finished form when the work started, and both had to exist by the same date.",
          "The programme ran from February to August 2026. Phase one released on the Google Play Store inside six months of the start, with the design system delivered alongside the product rather than ahead of it."
        ],
        "figures": [
          {
            "src": "/case/lululemon/cover.jpg",
            "alt": "Three screens of the lululemon Android app: shop tab, category page and the shop-the-look sheet.",
            "caption": "The app as it stands. Browse, category and the look you can buy in one tap.",
            "ratio": "1474 / 1004"
          }
        ]
      },
      {
        "label": "Goals",
        "heading": "Ship phase one. Leave a library that does not need me.",
        "paras": [
          "The immediate challenge was delivery. Engineering needed components they could build against before the library was finished, against a date that did not move. That rules out the comfortable sequence where the system is completed and the product is then assembled from it, and it makes the real requirement a library that is safe to build against while incomplete.",
          "The larger goal was a system people could work inside rather than one they had to ask me about. That meant governance more than drawing: a status on every component that more than one party had to agree to, a changelog and a readiness checklist on every page, and naming that matched the code closely enough that the specification and the implementation could not quietly drift apart."
        ]
      },
      {
        "label": "Role",
        "heading": "Design lead, on the app and the system at the same time.",
        "paras": [
          "I was the design lead on Alpine and on the Zest Global Android Design System. I set the rule that governed the library: semantics and properties defer to Android token conventions rather than to a house vocabulary or to the iOS names, so that a component is called what an engineer implementing it in Jetpack Compose would call it.",
          "I designed across the app's shopping spine: the shop tab, the category pages, product detail, shop the look, the filter and sort sheet and the tiles that carry a product through the bag and out into post-purchase. I specified the components that clothing needs and a general library does not have, and the commerce pieces grouped by where they fall in the funnel.",
          "I ran the approval model rather than sitting above it. A component counts as approved when accessibility, design systems and Alpine leadership have all signed it, which meant most of the lead work here was getting three groups with different definitions of done to agree on the same page, then making the state of that agreement legible to a designer who was not in the room for it."
        ]
      },
      {
        "label": "Impact",
        "heading": "Phase one made its date.",
        "paras": [
          "The app and the library moved together, with engineering compiling against components that were still being specified. Phase one released on the Google Play Store inside six months. The library made that possible rather than obstructing it, because a component carried a readiness state before it carried a final design, so a team could tell what was safe to build on without asking anyone.",
          "The system shipped with the product it serves instead of arriving after it, which is the usual and more expensive order. At handover no approval routed through me. The statuses, the changelog and the three part readiness checklist do that work, which is what lets a library outlast the engagement that produced it."
        ]
      },
      {
        "label": "The Parity Problem",
        "heading": "Parity is the trap in the brief.",
        "paras": [
          "The brief was parity, and the trap in parity is that it reads as an instruction to copy. A platform's design lifted onto another platform is correct in every screenshot and wrong in the hand. Android users do not experience the absence of an iOS convention as a gap. They experience the presence of one as a mistake.",
          "So the question underneath every screen was the same. Is this the same as iOS because it should be, or because nobody asked? Parity in the shape of the flow, in the names, in what the product promises. Native in the state, the gesture, the focus ring, the ripple. Where the two pulled against each other the platform won and the reason got written down.",
          "Deferring to Android's conventions cost something worth naming. A house vocabulary is how a design system announces itself, and giving it up makes the library less obviously lululemon's and less obviously mine. What it bought was the removal of translation between the specification and the Kotlin, on a build where the app and the library were moving at the same time. Translation is the expensive thing on a schedule like that. The vocabulary was not."
        ]
      },
      {
        "label": "Design System",
        "heading": "Six foundations, twenty-three components, three signatures.",
        "paras": [
          "The Zest Global Android Design System is the library the app is built from: six foundations, twenty-three components and a set of commerce pieces grouped by where they fall in the funnel. The foundations are the unglamorous half and they come first, because a component argued about before its spacing and corner radius are settled is an argument with no end: accessibility, corner radius, elevation, icons, image aspect ratios, spacing.",
          "Every page carries its status in its name, and the statuses are the governance. Approved means approved by three parties: accessibility, design systems and Alpine leadership. Approved conditionally means the Android lead has signed it and someone else has not yet. Then ready for review, then not started. I could not approve a component by drawing it well, which was the point of building it that way. Most of the lead work on this engagement was not design work. It was getting three groups with different definitions of done to sign the same page, and then making the state of that signature legible to a designer who was not in the room for it.",
          "Underneath each page sits a changelog and a three part readiness checklist: the component, its usage guidelines, its spacing and anatomy. A component is not done until all three are. That is what lets a library be safe to build against while it is still incomplete, which was the constraint from day one and the reason phase one made its date. Nobody has to ask me what is ready, and after August nobody could."
        ],
        "figures": [
          {
            "src": "/case/lululemon/ds-buttons.jpg",
            "alt": "The button page: variant matrix, button groups, sticky action bar, focus and pressed state documentation.",
            "caption": "The button matrix. Nine variants by three states, including the cells that record there is no variant for that state.",
            "ratio": "1759 / 466"
          }
        ]
      },
      {
        "label": "Product Design",
        "heading": "The filter sheet is where a system is proved or embarrassed.",
        "paras": [
          "Alpine is the Android app. The work ran across its shopping spine: the shop tab where editorial and catalogue share one surface, the category pages, product detail, shop the look, the filter and sort sheet and the tiles that carry a product through the bag and out into post-purchase.",
          "The filter sheet is where a design system is proved or embarrassed, which is why it is the screen I would show first. Removable chips for what is already applied. A switch for same-day pickup, bound to a chosen store. Accordions for sort and collection and activity and size and colour and inseam. Radio buttons where one answer is allowed and checkboxes where several are. Dividers holding them apart. Six components at once, from six different pages of the library, and the sheet is only right if all six are. Nothing in a component library is tested by the component page. It is tested by the screen that uses six of them at the same time.",
          "Clothing also asks for components a general library does not have, and these are the ones that had to be designed rather than inherited. A size grid that shows a size as sold out without hiding it, because hiding it makes a customer think they looked in the wrong place. A length selector. Colour swatches that name the colour rather than only showing it. Fulfillment tiles that distinguish what is in the store you picked from what is two hours away. Material has no opinion about any of this."
        ],
        "film": {
          "src": "/case/lululemon/tour-flow.mp4",
          "poster": "/case/lululemon/tour-poster.jpg",
          "caption": "The second prototype: cold launch, editorial, membership and the account surfaces behind it.",
          "length": "2 min",
          "ratio": "1920 / 1080"
        },
        "figures": [
          {
            "src": "/case/lululemon/shop.jpg",
            "alt": "The lululemon Android shop tab: search, category tabs and an editorial block.",
            "caption": "The Shop tab. Editorial and catalogue on one surface.",
            "ratio": "824 / 1784"
          },
          {
            "src": "/case/lululemon/cdp.jpg",
            "alt": "A category display page showing forty-five new arrivals as product tiles.",
            "caption": "A category page. Tiles that carry colour count, price and a badge without crowding.",
            "ratio": "786 / 1784"
          },
          {
            "src": "/case/lululemon/sheet.jpg",
            "alt": "The filter sheet: chips, a pickup switch, sort radio buttons and collection checkboxes.",
            "caption": "The filter sheet. Six components doing their jobs at once.",
            "ratio": "824 / 1784"
          },
          {
            "src": "/case/lululemon/stl.jpg",
            "alt": "The shop-the-look sheet with a size grid, one size struck through as unavailable.",
            "caption": "Shop the look. The size grid has to say sold out without hiding the size.",
            "ratio": "824 / 1584"
          }
        ]
      },
      {
        "label": "Accessibility",
        "heading": "One decision in this section is actually mine.",
        "paras": [
          "Android gives a great deal away for free and the skill is knowing which parts, because the parts you do not own are the parts you must not redraw. Keyboard, keyboard-emulating and d-pad users inherit the focus states defined in code. Switch Access users get the system's own scanning highlight drawn over the top of whatever we did. TalkBack draws its own indicator regardless. The app-level focus ring is the one piece we genuinely own, so it is the one the file specifies and the rest is left alone on purpose.",
          "Parity said to take the pressed and focused states from the global iOS design system rather than invent them twice. Mostly that was right. In one place it was not: iOS draws its focus ring at one point, Material asks for three and one point is not enough to see on an Android device. The system takes two. That is the whole tension of the brief in a single value, and it is the kind of decision that is invisible unless you write down why you made it, which is why the file does.",
          "The page also records what is not settled, which is the part most system documentation leaves out and the part I would defend hardest. The ripple customisations are recommendations until engineering has scoped them and the accessibility team has reviewed them. Pressed and focused states are not defined for every component, so a first build will fall back to what Jetpack Compose gives natively. Writing that down costs a little credibility on the day and saves an engineer a week. A system that only documents its finished edges is not being confident. It is making its gaps the next person's problem."
        ],
        "figures": [
          {
            "src": "/case/lululemon/ds-a11y.jpg",
            "alt": "The accessibility overview page and the page on customising focused and pressed states.",
            "caption": "The accessibility page. What the platform gives you and what you still owe a user.",
            "ratio": "763 / 755"
          }
        ]
      }
    ],
    "outcomes": [
      {
        "stat": "Live",
        "label": "Phase one of the Android app released on the Google Play Store."
      },
      {
        "stat": "< 6 mo",
        "label": "Start to Play Store release, with the design system built alongside the app rather than ahead of it."
      },
      {
        "stat": "1",
        "label": "Android design system delivered with the product it serves, not after it."
      },
      {
        "stat": "0",
        "label": "Approvals routed through me at handover. The library signs its own components off."
      }
    ],
    "links": [
      {
        "label": "Alpine Android app, launch flow",
        "href": "https://www.figma.com/proto/TIFqjUWH77NBwhiwAV4LtU/Alpine-Android-App-P1---Prototype-2?node-id=5686-19152&starting-point-node-id=5686%3A19152&page-id=1%3A98",
        "note": "Prototype"
      },
      {
        "label": "Alpine Android app, shop and browse",
        "href": "https://www.figma.com/proto/TIFqjUWH77NBwhiwAV4LtU/Alpine-Android-App-P1---Prototype-2?node-id=5108-10105&starting-point-node-id=5108%3A10105&page-id=1%3A98",
        "note": "Prototype"
      },
      {
        "label": "Zest Global Android Design System",
        "href": "https://www.figma.com/design/bOFQ3KdW1UMSjbJvYj8P9X/Zest-Global-Android-Design-System?node-id=3315-6549",
        "note": "Library"
      }
    ]
  }
];

export type Crit = { hook: string; body: string; who: string; role: string };
export const crits: Crit[] = [
  {
    "hook": "\"The CoreAI project is a difficult one because there are so many different teams of people that are utilizing the work we deliver and it's like having multiple stakeholders each giving conflicting requirements at times. I'm constantly impressed with the enthusiasm and skill Aashi demonstrates when taking on these challenges. She's able to create designs that inspire discussion and steer the stakeholders into refining it.\"",
    "body": "",
    "who": "Michael Muraszko",
    "role": "Manager Content Design, Publicis Groupe"
  },
  {
    "hook": "\"Her design files are consistently neat, making it easy to understand her intent and build on her work.\"",
    "body": "Her solutions are always well-considered, reflecting her ability to address the immediate need while also ensuring designs are future-proofed.",
    "who": "Adum Brusky",
    "role": "Experience Lead, CoreAI"
  },
  {
    "hook": "\"Aashi seamlessly stepped into a leadership role...\"",
    "body": "creating all the necessary work products and overseeing the process. This initiative and follow-through exemplified her readiness for leadership responsibilities. Throughout the process, Aashi fostered inclusive collaboration among creative leadership, design teams and engineers; integrating multiple perspectives while keeping the project on track.",
    "who": "Joanna Tsai",
    "role": "Associate Design Director, CoreAI"
  },
  {
    "hook": "\"Aashi owned and led the LionCore block component work on the app framework team, enabling streamlined development and consistency across teams.\"",
    "body": "Her leadership in CoreAI product Q/A has paved the way for a strong direction as we head into the new year.",
    "who": "Tre Tate",
    "role": "Senior Experience Designer, CoreAI"
  },
  {
    "hook": "\"I had been struggling to come up with a coherent solution on my own, but Aashi walked me step-by-step through my thought process and helped identify gaps in my logic.\"",
    "body": "After an iterative back-and-forth process, we defined a new set of system rules that would ultimately go on to define the backend behavior of our web app.",
    "who": "Ezra Truneh",
    "role": "Senior Experience Designer, CoreAI"
  },
  {
    "hook": "\"You approached your work with a steady resolve, providing outstanding support for our design team.\"",
    "body": "I very much appreciate all the times that you raised your hand and took on extra work to help the team (and me) get through some of our hardest moments. You truly helped us to be successful in so many ways, big and small.",
    "who": "David Oberst",
    "role": "Creative Director, CoreAI"
  },
  {
    "hook": "\"Aashi's designs were intuitive, visually polished and delivered with attention to detail.\"",
    "body": "She always exceeded expectations, even while handling multiple projects. Her ability to collaborate across functions made her a valuable member of our team.",
    "who": "Michael Ennis",
    "role": "Wawa Experience Manager, Wawa"
  },
  {
    "hook": "\"Aashi's versatility was evident as she adeptly tackled various tasks, including interaction design explorations and prototype building in Figma.\"",
    "body": "This not only demonstrated her technical skills but also underscored her commitment to being a team player.",
    "who": "Nicole Folgate",
    "role": "Design Lead, CoreAI"
  }
];

export type AboutBlock = { label: string; heading: string; paras: string[] };
export const about: AboutBlock[] = [
  {
    "label": "",
    "heading": "Aashi Richhariya.",
    "paras": [
      "I design the foundations other people build on: agentic AI platforms, design systems and the standards a large design organisation builds against. I am a Lead Experience Designer at Publicis Sapient in Toronto and Principal Design System Lead on the Circle K engagement."
    ]
  },
  {
    "label": "",
    "heading": "Trained as a fine artist. I work at the system level.",
    "paras": [
      "I came to design from painting, by way of a fine arts degree in Delhi and a post-graduate certificate in Toronto. What carried over was composition: the habit of asking what holds a thing together before asking what it looks like. That is most of what I do now, at a larger scale and with more people in the room.",
      "I have spent the last five years at Publicis Sapient, latterly owning the App Framework beneath CoreAI, Publicis Groupe's agentic AI platform. Seven product tracks and more than fifty designers build against that foundation. Before that I led a fertility clinic's patient and clinician experience end to end and before that I owned the surface of a restaurant operations platform through its busiest hours. The through-line is the same: I am most useful where the answer has to work for people I will never meet, made by teams I will not be part of."
    ]
  },
  {
    "label": "",
    "heading": "Where I have worked and what I held there.",
    "paras": [
      "Principal Design System Lead, Circle K engagement (2025 to present). Lead Experience Designer, CoreAI App Framework (2023 to present). I own the App Framework beneath Publicis Groupe's CoreAI platform and I set and hold the design bar for 50+ designers across seven product tracks. I wrote the component standards, interaction guidelines and platform documentation the organisation builds against, run the weekly critique and built the release QA ritual that has cleared 98+ pre-launch issues across two platform cuts.",
      "Senior Experience Designer, contract. Lead designer across native iOS, native Android, responsive web and the clinician EMR portal. One design system, two audiences, four surfaces. I sat through three months of clinic mornings before I drew a screen.",
      "Product Designer. The restaurant partner dashboard and the Uncatering B2B experience, owned end to end on a small team, shipping weekly against a live lunch rush.",
      "Post-Graduate Certificate, Interactive Media Management: UX design, content strategy, digital project management. Bachelor of Fine Arts: drawing, painting, composition.",
      "Google Cloud Certified: Generative AI Leader, 2024. Co-founder and contributing artist, Artist At Work Productions, a visual arts community supporting fine art, theatre and photography. Organiser and exhibiting artist, Indo-Korean Art Exhibition, AIFACS Art Gallery, New Delhi."
    ]
  },
  {
    "label": "",
    "heading": "Open to leadership conversations.",
    "paras": [
      "I am interested in roles where the design problem is a foundation rather than a feature: platform, systems and the organisations that build on them. Work from the CoreAI programme was presented to clients at Cannes Lions 2024.",
      "Write to aashi.rich@gmail.com or find me on LinkedIn ↗."
    ]
  }
];

/* Marks shown as a client colophon. Two exist as artwork; the rest of
   the roster is carried typographically, in the same row.

   Publicis is deliberately typeset rather than drawn: the only artwork
   supplied is the Publicis Media lockup, and the work described here is
   Publicis Sapient / Publicis Groupe. Shipping the wrong agency's mark
   beside copy that names a different one is a factual error, not a
   styling choice. Swap in a Sapient mark and this becomes a logo. */
/* `h` is the drawn height in px, set per mark rather than by one
   shared cap. These six run from 2.19 to 7.05 in aspect: a single
   max-height makes the wide wordmarks enormous and the stacked ones
   unreadable. The heights below are chosen so each mark occupies a
   similar area, which is what "the same size" means optically. */
export const clientMarks = [
  { name: 'Circle K',        src: '/logos/circlek.png',        h: 25 },
  { name: 'Publicis Groupe', src: '/logos/publicisgroupe.png', h: 50 },
  { name: 'lululemon',       src: '/logos/lululemon.png',      h: 20 },
  { name: 'Wawa',            src: '/logos/wawa.png',           h: 33 },
  { name: 'Pollin',          src: '/logos/pollin.png',         h: 23 },
  { name: 'hungerhub',       src: '/logos/hungerhub.png',      h: 29 },
  { name: 'Mercor',          src: '/logos/mercor.png',         h: 21 },
];

/* Same mark, same optical height, wherever it is drawn. */
export const markHeight = (src: string | null): number =>
  clientMarks.find((c) => c.src === src)?.h ?? 26;

/* The roster, in the order the work runs. Derived from `plates` so a
   brand cannot appear here that has no project behind it, and cannot
   be forgotten when one is added. The two with artwork are drawn by
   `clientMarks`; the rest are set in type. */
export const roster: string[] = (() => {
  /* A project contributes a typeset name only when it has no mark of
     its own. Matching on the client string instead meant "Publicis
     Sapient · CoreAI" was not recognised as the Publicis Groupe mark
     already in the row, and the brand appeared twice. */
  const drawn = clientMarks.map((c) => c.name.toLowerCase());
  const isDrawn = (n: string) => {
    const k = n.toLowerCase();
    return drawn.some((d) => k.includes(d) || d.includes(k));
  };
  const names = plates
    .filter((p) => !p.logo)
    .map((p) => (p.clientFull || p.client).replace(/,\s*Inc\.?$/, ''));
  return Array.from(new Set(names)).filter((n) => !isDrawn(n));
})();

/* The CV, structured.
   It was four run-on paragraphs inside one prose block, with the role
   titles buried mid-sentence — unreadable as a record of what she has
   held. Split into rows. Every string below is lifted verbatim from
   those paragraphs; the years come from the matching project years in
   `plates`, not from anywhere new. Nothing here is invented. */
export const roles = [
  {
    "role": "Principal Design System Lead",
    "org": "Circle K engagement",
    "years": "2025 / Present",
    "body": ""
  },
  {
    "role": "Model evaluation and eval tooling",
    "org": "Mercor · a frontier AI lab",
    "years": "2024 / 2026",
    "body": "Evaluating model output and designing the tooling evaluators work in. Engaged through Mercor; the lab is not named."
  },
  {
    "role": "Lead Experience Designer",
    "org": "CoreAI App Framework, Publicis Sapient",
    "years": "2023 / Present",
    "body": "I own the App Framework beneath Publicis Groupe's CoreAI platform and I set and hold the design bar for 50+ designers across seven product tracks. I wrote the component standards, interaction guidelines and platform documentation the organisation builds against, run the weekly critique and built the release QA ritual that has cleared 98+ pre-launch issues across two platform cuts."
  },
  {
    "role": "Senior Experience Designer",
    "org": "Pollin · FH Health, contract",
    "years": "2022 / 2024",
    "body": "Lead designer across native iOS, native Android, responsive web and the clinician EMR portal. One design system, two audiences, four surfaces. I sat through three months of clinic mornings before I drew a screen."
  },
  {
    "role": "Product Designer",
    "org": "hungerhub",
    "years": "2020 / 2022",
    "body": "The restaurant partner dashboard and the Uncatering B2B experience, owned end to end on a small team, shipping weekly against a live lunch rush."
  }
];

export const extras = [
  {
    "label": "Education",
    "body": "Post-Graduate Certificate, Interactive Media Management: UX design, content strategy, digital project management. Bachelor of Fine Arts: drawing, painting, composition."
  },
  {
    "label": "Credentials and practice",
    "body": "Google Cloud Certified: Generative AI Leader, 2024. Co-founder and contributing artist, Artist At Work Productions, a visual arts community supporting fine art, theatre and photography. Organiser and exhibiting artist, Indo-Korean Art Exhibition, AIFACS Art Gallery, New Delhi."
  }
];
