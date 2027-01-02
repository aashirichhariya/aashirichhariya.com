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
    /* A strap over the heading, set as apparatus. */
    kicker?: string;
    /* Opens the section a size up. */
    lead?: boolean;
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
    "titleTop": "Building an Android design system for a global apparel retailer,",
    "titleItalic": "and shipping the app on it in under six months.",
    "year": "2026",
    "meta": [],
    "body": [],
    "client": "lululemon",
    "logo": "/logos/lululemon.png",
    "sector": "Apparel · Android · Design systems",
    "lede": "Phase one of lululemon's Android app, and the design system it is built from, released on the Google Play Store in under six months.",
    "dek": "lululemon's customers already had a mature iOS app. I led the design of the Android build and of the design system it is assembled from, and set the rule that resolved the brief: defer to Android's own conventions rather than to a house vocabulary or to the iOS names.",
    "clientFull": "Lululemon Athletica",
    "role": "Design lead, team of three",
    "duration": "January – June 2026",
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
          "lululemon's customers already had a mature iOS app. Alpine was the Android build at phase one, and Zest Global was the Android design system it would be assembled from. Neither existed in finished form when the work started, and both had to exist by the same date.",
          "I led the design, January to June 2026, directing two senior designers. Engineering compiled against components that were still being specified, which is the constraint that shaped everything that follows."
        ],
        "figures": [
          {
            "src": "/case/lululemon/cover.jpg",
            "alt": "Three screens of the lululemon Android app: shop tab, category page and the shop-the-look sheet.",
            "caption": "The app as it stands. Browse, category and the look you can buy in one tap.",
            "ratio": "1474 / 1004"
          }
        ],
        "lead": true
      },
      {
        "label": "Challenge",
        "heading": "Parity is the trap in the brief.",
        "paras": [
          "The brief was parity, and the trap in parity is that it reads as an instruction to copy. A platform's design lifted onto another platform is correct in every screenshot and wrong in the hand. Android users do not experience the absence of an iOS convention as a gap. They experience the presence of one as a mistake.",
          "So the question underneath every screen was the same. Is this the same as iOS because it should be, or because nobody asked? Parity in the shape of the flow, in the names, in what the product promises. Native in the state, the gesture and the way a control answers a thumb."
        ]
      },
      {
        "label": "Goals",
        "heading": "A library that is safe to build against before it is finished.",
        "paras": [
          "The immediate problem was delivery against a date that did not move. The larger one was a system people could work inside rather than one they had to ask me about.",
          "Both pointed at the same answer. If a component carries a readiness state before it carries a final design, a team can tell what is safe to build on without asking anyone, and the library stops being a bottleneck while it is still incomplete."
        ]
      },
      {
        "label": "Role",
        "heading": "Design lead, on the app and the system at once.",
        "paras": [
          "I set the rule that governed the library: semantics and properties defer to Android token conventions rather than to a house vocabulary or to the iOS names, so a component is called what an engineer implementing it in Jetpack Compose would call it.",
          "I designed the Android experience and the system under it from the ground up, across the shopping spine from the shop tab through product detail and the filter sheet to the bag and post-purchase, and specified the pieces clothing needs that a general library does not have.",
          "I directed two senior designers through it and partnered with product and engineering on sequencing, which on a build this compressed is most of the job."
        ]
      },
      {
        "label": "Impact",
        "heading": "Phase one shipped ahead of schedule.",
        "paras": [
          "Phase one released on the Google Play Store ahead of its date, with the design system delivered alongside the product rather than after it. The library made that possible rather than obstructing it.",
          "At handover no approval routed through me. The statuses, the changelogs and the readiness checklists do that work, which is what lets a library outlast the engagement that produced it."
        ]
      },
      {
        "label": "Design System",
        "heading": "Approved means three people, and none of them is me.",
        "paras": [
          "Every page in the library carries its status in its name, and the statuses are the governance. Approved means approved by three parties: accessibility, design systems and Alpine leadership. Approved conditionally means the Android lead has signed it and someone else has not yet.",
          "Most of the lead work here was not drawing. It was getting three groups with different definitions of done to agree on the same page, then making the state of that agreement legible to a designer who was not in the room for it."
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
          "Chips for what is already applied. A switch for same-day pickup, bound to a chosen store. Accordions for sort and collection and activity and size and colour and inseam. Radio buttons where one answer is allowed and checkboxes where several are. Six components at once, from six different pages of the library, and the sheet is only right if all six are.",
          "Clothing also asks for pieces a general library does not have. A size grid that shows a size as sold out without hiding it, because hiding it makes a customer think they looked in the wrong place. Colour swatches that name the colour rather than only showing it. Fulfillment tiles that separate what is in the store you picked from what is two hours away."
        ],
        "film": {
          "src": "/case/lululemon/tour-flow.mp4",
          "poster": "/case/lululemon/tour-poster.jpg",
          "caption": "The second prototype: cold launch, editorial, membership and the account surfaces behind it.",
          "length": "2 min",
          "ratio": "1920 / 1080"
        }
      },
      {
        "label": "Takeaway",
        "heading": "Parity is a question about authority, not about pixels.",
        "paras": [
          "A brief that says match the other platform is really asking who decides, and the answer has to be settled once rather than screen by screen. Defer to the platform and you give up a house vocabulary; you get back the thing that actually costs money on a deadline, which is translation between what the spec says and what the engineer types.",
          "The same holds wherever a system has to ship at the same time as the product it serves. Decide what the system defers to, put the readiness where a team can see it, and the library stops being the thing everyone waits for."
        ]
      }
    ],
    "outcomes": [
      {
        "stat": "Ahead of schedule",
        "label": "Phase one released on the Google Play Store before its date."
      },
      {
        "stat": "< 6 months",
        "label": "Start to release, with the design system built alongside the product rather than ahead of it."
      },
      {
        "stat": "0",
        "label": "Approvals that route through me. The library signs its own components off."
      }
    ],
    "links": [
      {
        "label": "Zest Global Android Design System",
        "href": "https://www.figma.com/design/bOFQ3KdW1UMSjbJvYj8P9X/Zest-Global-Android-Design-System?node-id=3315-6549",
        "note": "Library"
      }
    ]
  }
];

export type Crit = { hook: string; body: string; who: string; role: string; org?: string };
export const crits: Crit[] = [
  {
    "hook": "\"Aashi seamlessly stepped into a leadership role...\"",
    "body": "creating all the necessary work products and overseeing the process. This initiative and follow-through exemplified her readiness for leadership responsibilities. Throughout the process, Aashi fostered inclusive collaboration among creative leadership, design teams and engineers; integrating multiple perspectives while keeping the project on track.",
    "who": "Joanna Tsai",
    "role": "Associate Design Director",
    "org": "CoreAI"
  },
  {
    "hook": "\"Aashi owned and led the LionCore block component work on the app framework team, enabling streamlined development and consistency across teams.\"",
    "body": "Her leadership in CoreAI product Q/A has paved the way for a strong direction as we head into the new year.",
    "who": "Tre Tate",
    "role": "Senior Experience Designer",
    "org": "CoreAI"
  },
  {
    "hook": "\"I had been struggling to come up with a coherent solution on my own, but Aashi walked me step-by-step through my thought process and helped identify gaps in my logic.\"",
    "body": "After an iterative back-and-forth process, we defined a new set of system rules that would ultimately go on to define the backend behavior of our web app.",
    "who": "Ezra Truneh",
    "role": "Senior Experience Designer",
    "org": "CoreAI"
  },
  {
    "hook": "\"The CoreAI project is a difficult one because there are so many different teams of people that are utilizing the work we deliver and it's like having multiple stakeholders each giving conflicting requirements at times. I'm constantly impressed with the enthusiasm and skill Aashi demonstrates when taking on these challenges. She's able to create designs that inspire discussion and steer the stakeholders into refining it.\"",
    "body": "",
    "who": "Michael Muraszko",
    "role": "Manager Content Design",
    "org": "Publicis Groupe"
  },
  {
    "hook": "\"Her design files are consistently neat, making it easy to understand her intent and build on her work.\"",
    "body": "Her solutions are always well-considered, reflecting her ability to address the immediate need while also ensuring designs are future-proofed.",
    "who": "Adum Brusky",
    "role": "Experience Lead",
    "org": "CoreAI"
  },
  {
    "hook": "\"Aashi's designs were intuitive, visually polished and delivered with attention to detail.\"",
    "body": "She always exceeded expectations, even while handling multiple projects. Her ability to collaborate across functions made her a valuable member of our team.",
    "who": "Michael Ennis",
    "role": "Wawa Experience Manager",
    "org": "Wawa"
  },
  {
    "hook": "\"Aashi's versatility was evident as she adeptly tackled various tasks, including interaction design explorations and prototype building in Figma.\"",
    "body": "This not only demonstrated her technical skills but also underscored her commitment to being a team player.",
    "who": "Nicole Folgate",
    "role": "Design Lead",
    "org": "CoreAI"
  },
  {
    "hook": "\"You approached your work with a steady resolve, providing outstanding support for our design team.\"",
    "body": "I very much appreciate all the times that you raised your hand and took on extra work to help the team (and me) get through some of our hardest moments. You truly helped us to be successful in so many ways, big and small.",
    "who": "David Oberst",
    "role": "Creative Director",
    "org": "CoreAI"
  }
];

export type AboutBlock = { label: string; heading: string; paras: string[] };
/* Four figures that say the size of the room rather than the length
   of the CV. Set as a strip under the opening line. */
export const aboutStats: { stat: string; label: string }[] = [
  { stat: "7+", label: "Years designing" },
  { stat: "50+", label: "Designers building against foundations I set" },
  { stat: "7", label: "Product tracks on one framework" },
  { stat: "Delhi, Toronto", label: "Two cities, one habit of looking" },
];

export const about: AboutBlock[] = [
  {
    "label": "",
    "heading": "I ask what holds a thing together before I ask what it looks like.",
    "paras": [
      "A fine arts degree leaves you with that habit and it turns out to be most of what this job is. I build design systems for organisations too big for anyone to hold in their head at once."
    ]
  },
  {
    "label": "",
    "heading": "Most of the work is architecture and argument.",
    "paras": [
      "Tokens, component structure, theming, who is allowed to add what and who has to agree before they do. I spend more time getting three groups to mean the same thing by the word done than I spend drawing, and the drawing is the easy part.",
      "The habit I trust most is looking before drawing. At a fertility clinic I sat through three months of clinic mornings before I drew a screen, because the thing that ruins a patient's day is rarely the thing that looks broken in a flow diagram. I would rather spend the first month asking questions that sound obvious.",
      "I came up as the only designer on a small team, shipping every week against a live lunch rush, and I have not forgotten what that costs. Leading a team now mostly means making the standard clear enough that nobody has to come and ask me what it is."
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
    "heading": "Also true.",
    "paras": [
      "I came to this from painting. A fine arts degree at the University of Delhi, then a post-graduate certificate in Toronto. I co-founded Artist At Work Productions, a visual arts community for fine art, theatre and photography, and I have organised and shown work at AIFACS in New Delhi. Google Cloud Certified in Generative AI.",
      "If you are building something where the foundations matter more than the surface, that is the work I want. Write to aashi.rich@gmail.com."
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
    "role": "Lead Experience Designer",
    "org": "Publicis Sapient",
    "years": "2021 / Present",
    "body": "I lead the system work for Circle K across B2B, B2C, web, mobile and in-store, and own design direction for the App Framework beneath CoreAI, Publicis Groupe's agentic AI platform, where I set the quality bar across seven product tracks and a fifty-designer organisation. Replacing one-off agent configurations with a block architecture cut workflow build time by about 40% and now carries more than a hundred workflow templates. I also led a team of three on lululemon's Android app and its design system, and built systems for Wawa and Sunbelt Rentals."
  },
  {
    "role": "AI Product Design Expert",
    "org": "Mercor · contract",
    "years": "2025 / Present",
    "body": "Evaluating AI-generated product experiences against standards for interaction, hierarchy, motion and polish, and turning what separates the good ones from the rest into criteria other people can apply."
  },
  {
    "role": "Senior Experience Designer",
    "org": "FH Health · Pollin Fertility, contract",
    "years": "2022 / 2024",
    "body": "One design system across patient apps, responsive web and the clinician dashboard and EMR portal. Two audiences who needed different interaction models, with shared components underneath. I sat through three months of clinic mornings before I drew a screen."
  },
  {
    "role": "Product Designer",
    "org": "hungerhub",
    "years": "2020 / 2022",
    "body": "Sole designer across two websites, two mobile apps, the restaurant partner portal and the ordering portal. I led the rebrand and carried it through product, marketing and packaging, shipping weekly against a live lunch rush."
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
