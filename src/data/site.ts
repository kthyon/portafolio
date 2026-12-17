const en = {
  "metadata": {
    "title": "Cris Alvarado | Software Engineer · AI Systems",
    "description": "Software Engineer at Mercado Libre, building AI agents, MCP integrations, developer tools and distributed software for Mercado Pago. Machine Learning and Deep Learning instructor."
  },
  "navbar": {
    "logoText": "CRIS ALVARADO",
    "logoInitials": "CA",
    "github": "https://github.com/kthyon",
    "links": [
      {
        "name": "Work",
        "href": "/#work"
      },
      {
        "name": "Experience",
        "href": "/#experience"
      },
      {
        "name": "About",
        "href": "/about/"
      },
      {
        "name": "Contact",
        "href": "/#contact"
      }
    ],
    "ctaText": "Let’s connect"
  },
  "hero": {
    "badge": "Mercado Libre · Mercado Pago",
    "title": {
      "line1": "SOFTWARE",
      "highlight": "ENGINEER",
      "subtitle": "Applied AI & Developer Tools"
    },
    "description": "I ship AI agents, MCP servers and backend integrations in production at Mercado Pago: tooling that engineers use inside their daily workflow.",
    "primaryCta": "Explore my work",
    "secondaryCta": "Download résumé",
    "trustIndicators": [
      "Go · TypeScript · React",
      "ML & Deep Learning instructor"
    ]
  },
  "about": {
    "title": "Engineering with context",
    "role": "Software Engineer · Applied AI & Developer Tools",
    "sections": {
      "profile": "Technical background",
      "workingStyle": "How I work",
      "practiceAreas": "Areas of practice"
    },
    "description": "I build software and AI tools for product and engineering teams.",
    "background": "At Mercado Libre, I develop software for Mercado Pago across Latin America. My work spans backend services, web interfaces and tools that automate internal team workflows.\n\nI have built AI agents, MCP servers and reusable components that integrate tools and services into engineering workflows. I have also collaborated with the team on Mercado Pago landing pages and Developers sites.\n\nI teach Machine Learning and Deep Learning at Universidad Tecnológica de Pereira. To support my classes, I created Nexo, a tool that combines interactive explanations with practical Python exercises.",
    "skills": {
      "technical": [
        {
          "title": "Applied AI & developer tools",
          "description": "AI agents, MCP servers, reusable skills and automation for real engineering workflows."
        },
        {
          "title": "Backend & enterprise integrations",
          "description": "Go, Node.js, Java, Python, TypeScript, APIs and databases in a regional fintech environment."
        },
        {
          "title": "Product engineering",
          "description": "React and TypeScript interfaces connected to backend services and product workflows."
        },
        {
          "title": "Cloud & operations",
          "description": "CI/CD, AWS/GCP, Kubernetes, Terraform and observability as part of reliable software delivery."
        },
        {
          "title": "Machine Learning & Deep Learning",
          "description": "Practical teaching, notebooks and visual explanations of training, preprocessing and model evaluation."
        }
      ],
      "soft": [
        {
          "title": "Architecture with context",
          "description": "Connect product requirements with reliability, maintainability and operating constraints."
        },
        {
          "title": "Regional collaboration",
          "description": "Contribute to solutions across Brazil, Mexico, Argentina, Colombia, Chile and Peru."
        },
        {
          "title": "Technical communication",
          "description": "Use teaching and practical examples to make complex engineering concepts easier to inspect and discuss."
        }
      ]
    },
    "location": "Pereira, Colombia · Remote from Colombia",
    "language": "Spanish · English B2",
    "caseTitle": "Engineering in practice",
    "caseIntro": "The problem, my contribution and the resulting capability.",
    "problemLabel": "Problem",
    "contributionLabel": "My contribution",
    "resultLabel": "Result",
    "educationTitle": "Education & technical teaching",
    "education": {
      "name": "Ingeniería de Software",
      "institution": "CIAF Educación Superior",
      "date": "2022-12-14",
      "displayDate": "Graduated December 14, 2022",
      "description": "Software Engineering degree."
    },
    "teaching": "Machine Learning & Deep Learning instructor at UTP in 2025 and 2026. Previously a Software Engineering instructor and speaker at CIAF in 2023. I explain models, implementation choices and limitations through practical examples.",
    "cases": [
      {
        "id": "user-onboarding",
        "category": "Mercado Pago · Workflow automation",
        "title": "Connecting internal user onboarding across LATAM",
        "problem": "Onboarding specific users into internal applications required connecting requests, communication and application access.",
        "contribution": "I built an automation that connects Jira requests, Slack and internal application onboarding for users across Latin America.",
        "result": "A request opened in Jira now carries through to Slack communication and access in the internal application as a single automated flow.",
        "flow": [
          "Jira requests",
          "Workflow automation",
          "Slack + internal applications"
        ],
        "tags": [
          "Enterprise integrations",
          "User provisioning",
          "Developer productivity"
        ],
        "href": "/#experience",
        "link": "View professional experience"
      },
      {
        "id": "developer-experiences",
        "category": "Mercado Pago · Collaborative delivery",
        "title": "Web experiences for Mercado Pago and Developers",
        "problem": "Product and developer audiences need clear web entry points into a regional payments ecosystem.",
        "contribution": "I collaborated with the team on Mercado Pago landing pages and Developers sites, contributing to their web implementation.",
        "result": "Published pages: Mercado Pago landings and Developers site sections that include my implementation work.",
        "flow": [
          "Product + engineering collaboration",
          "Web implementation",
          "Product & developer experiences"
        ],
        "tags": [
          "Product engineering",
          "Developer experience",
          "Team delivery"
        ],
        "href": "/#experience",
        "link": "View professional experience"
      },
      {
        "id": "nexo-reliability",
        "category": "Nexo · Creator & instructor",
        "title": "Learning continuity with an authenticated data layer",
        "problem": "ML explanations, notebooks and personal progress were fragmented. Classroom use also needed clear ownership of student records and continuity when synchronization was unavailable.",
        "contribution": "I created the learning interface and its connected records layer: server-side identity and role checks, relational persistence, batched writes and a browser queue for saves.",
        "result": "One teaching tool connects interactive explanations, practical notebooks and individual progress. Pending local edits can be retried after connectivity returns.",
        "flow": [
          "Interactive learning interface",
          "Authenticated JavaScript API",
          "D1 / SQLite + local pending changes"
        ],
        "tags": [
          "JavaScript",
          "Authorization",
          "Persistence",
          "Failure handling"
        ],
        "href": "/work/nexo/",
        "link": "Explore architecture and demo screenshots"
      },
      {
        "id": "profile-assistant",
        "category": "Portfolio · Applied AI in production",
        "title": "An AI assistant grounded in my profile, at $0",
        "problem": "Recruiters skim a portfolio in seconds and leave with unanswered questions. The site is static on GitHub Pages: no backend, no place to keep an API key, and the budget for an assistant was zero.",
        "contribution": "I built a Cloudflare Worker that runs Llama 3.3 70B (open-weights) on Workers AI and answers only from my published profile, fetched at runtime and streamed back to the chat. It has an origin allowlist, a per-IP rate limit and token caps. Testing caught the model attributing a metric to the wrong project, so I added explicit attribution rules and lowered the temperature. If the Worker fails or the free quota runs out, the chat falls back to a local bilingual retrieval engine that runs in the browser.",
        "result": "The assistant you can open on this site answers in English or Spanish with streamed responses at $0: on the Workers Free plan, usage above the daily free allocation fails instead of billing, and visitors then get the local engine without seeing an error.",
        "flow": [
          "Terminal-style chat (React)",
          "Cloudflare Worker · rate limit · grounding",
          "Workers AI · Llama 3.3 70B + local fallback"
        ],
        "tags": [
          "Workers AI",
          "Llama 3.3 70B",
          "Grounding",
          "Streaming",
          "Fallback"
        ],
        "href": "/about/#ask",
        "link": "Try it: open the assistant"
      }
    ]
  },
  "experience": {
    "title": "Professional experience",
    "jobs": [
      {
        "role": "Software Engineer",
        "company": "Mercado Libre · Mercado Pago",
        "period": "Dec 2023 – Present",
        "description": "Build software, AI tooling and automation for Mercado Pago, a production fintech platform operating in six Latin American markets.",
        "achievements": [
          "Build AI agents, MCP servers, reusable skills and workflows integrated with engineering tools and services, used by ~20 engineers and saving ~2 h/week each.",
          "Created user onboarding automation connecting Jira, Slack and internal applications for users across Latin America.",
          "Shipped web implementation for Mercado Pago landing pages and Developers site sections as part of the engineering team.",
          "Develop backend services with Go, Node.js and Java, and product interfaces with React and TypeScript; work with databases and CI/CD."
        ]
      },
      {
        "role": "Machine Learning & Deep Learning Instructor",
        "company": "Universidad Tecnológica de Pereira (UTP)",
        "period": "Sep 2026 – Present",
        "description": "Teach the Machine Learning and Deep Learning modules of the Data Science diploma program for agribusiness.",
        "achievements": [
          "Created Nexo, an interactive teaching tool connecting visual explanations, practical Python/Colab exercises and learning progress.",
          "Connect regression, classification, clustering, dimensionality reduction and computer vision with practical examples.",
          "Run the classes on Nexo: each topic moves from an interactive explanation to a Colab notebook that students complete on their own copy."
        ]
      },
      {
        "role": "Machine Learning & Deep Learning Instructor",
        "company": "Universidad Tecnológica de Pereira (UTP)",
        "period": "Sep – Oct 2025",
        "description": "Taught Machine Learning and Deep Learning in the Data Science diploma program.",
        "achievements": [
          "Connected learning algorithms and artificial neural networks with practical applications for professional learners."
        ]
      },
      {
        "role": "Software Engineering Instructor & Speaker",
        "company": "CIAF Educación Superior",
        "period": "Jan – Dec 2023",
        "description": "Taught programming and software engineering across multiple levels of the program.",
        "achievements": [
          "Covered programming logic, software architecture, agile methods and project management through practical learning activities."
        ]
      },
      {
        "role": "Software Engineer",
        "company": "Universidad Tecnológica de Pereira (UTP)",
        "period": "Sep 2020 – Oct 2023",
        "description": "Developed and supported institutional software and academic systems.",
        "achievements": [
          "Redesigned interfaces to improve interaction and usability in academic applications.",
          "Led development of a modular CRM for institutional relationship management."
        ]
      }
    ]
  },
  "bentoGrid": {
    "title": "Engineering focus",
    "subtitle": "How I approach the work",
    "cards": [
      {
        "title": "Applied AI & developer productivity",
        "description": "I wire agents, MCP servers and reusable skills into the tools engineers already use, so automation runs inside the workflow instead of beside it.",
        "href": "/#ai-tooling",
        "colSpan": "md:col-span-2",
        "variant": "neon",
        "delay": 0
      },
      {
        "title": "Enterprise integrations",
        "description": "Connect the systems a request already passes through (Jira, Slack, internal applications) into one flow.",
        "href": "/about/#user-onboarding",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.1
      },
      {
        "title": "Product engineering",
        "description": "Go, Node.js and Java services with React and TypeScript interfaces, delivered as part of a product team.",
        "href": "/about/#developer-experiences",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.2
      },
      {
        "title": "State & persistence",
        "description": "Server-side authorization, relational data and explicit handling of failed syncs, as built in Nexo.",
        "href": "/work/nexo/",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.3
      },
      {
        "title": "Technical communication",
        "description": "Teaching ML and Deep Learning demands precision: models, trade-offs and limits explained with working examples.",
        "href": "/about/#education",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.4
      }
    ]
  },
  "metrics": {
    "title": "Scope, in facts",
    "items": [
      {
        "value": "6+ years",
        "label": "Shipping production software",
        "sublabel": "Software Engineer at UTP (2020–2023) and Mercado Libre · Mercado Pago (2023–present)."
      },
      {
        "value": "6 markets",
        "label": "Regional engineering",
        "sublabel": "Brazil, Mexico, Argentina, Colombia, Chile and Peru."
      },
      {
        "value": "~20 engineers",
        "label": "Using my AI tooling",
        "sublabel": "Agents and MCP servers in daily engineering workflows, saving ~2 h/week per engineer."
      },
      {
        "value": "3 systems",
        "label": "One onboarding flow",
        "sublabel": "Jira, Slack and internal applications connected in a single user provisioning automation."
      }
    ]
  },
  "work": {
    "eyebrow": "Selected work",
    "title": "Software built around real problems.",
    "intro": "AI tooling, operational automation, collaborative product delivery and Nexo, the teaching tool I created.",
    "scope": "Scope",
    "contribution": "My contribution",
    "evidence": "Explore",
    "details": "Read engineering overview",
    "cards": [
      {
        "id": "ai-tooling",
        "category": "Applied AI · Developer tooling",
        "title": "AI workflow integration",
        "summary": "Agents, MCP servers and reusable skills inside engineering workflows. Used by ~20 engineers, saving ~2 h/week each.",
        "scope": "Applied AI and developer tooling in the Mercado Pago engineering environment.",
        "contribution": [
          "Build agents, MCP integrations, reusable skills and workflow automation.",
          "Connect tools and services to technical tasks and automate repetitive processes."
        ],
        "note": "Focus: connecting AI capabilities with the tools and workflows engineers already use.",
        "links": [
          {
            "label": "View experience",
            "href": "/#experience"
          }
        ],
        "tags": [
          "MCP",
          "AI agents",
          "Workflow automation"
        ]
      },
      {
        "id": "user-onboarding",
        "category": "Enterprise integrations",
        "title": "Cross-system user provisioning",
        "summary": "Automation connecting Jira requests, Slack communication and internal application onboarding across Latin America.",
        "scope": "One automated flow from the Jira request to Slack communication and access in the internal application.",
        "contribution": [
          "I built an automation that connects Jira requests, Slack and internal application onboarding for users across Latin America."
        ],
        "note": "Explore the problem and contribution in my technical background.",
        "links": [
          {
            "label": "Read the case",
            "href": "/about/#user-onboarding"
          }
        ],
        "tags": [
          "Enterprise integrations",
          "User provisioning",
          "Developer productivity"
        ]
      },
      {
        "id": "developer-experiences",
        "category": "Backend · Developer experience",
        "title": "Fintech product engineering",
        "summary": "Backend and interface development. Shipped web implementation for Mercado Pago landing pages and Developers site sections.",
        "scope": "Backend services and web implementation for Mercado Pago product pages and the Developers site.",
        "contribution": [
          "I collaborated with the team on Mercado Pago landing pages and Developers sites, contributing to their web implementation."
        ],
        "note": "Explore the problem and contribution in my technical background.",
        "links": [
          {
            "label": "Read the case",
            "href": "/about/#developer-experiences"
          }
        ],
        "tags": [
          "Product engineering",
          "Developer experience",
          "Team delivery"
        ]
      },
      {
        "id": "ml-classroom",
        "category": "Featured project · creator & instructor",
        "title": "Nexo: a tool built for my ML classes",
        "summary": "I created Nexo to connect concepts, interactive examples and notebook practice in the UTP Data Science diploma.",
        "scope": "A teaching tool for Machine Learning and Deep Learning, connecting interactive explanations, notebook practice and progress features.",
        "contribution": [
          "Created the learning interface, visual explanations, Python/Colab practice and progress tools.",
          "Built a connected layer for authenticated student records, individual progress and a teacher view."
        ],
        "note": "Explore the case study, architecture and local-demo screenshots. A guided demonstration is available by contact.",
        "links": [
          {
            "label": "Read the Nexo case study",
            "href": "/work/nexo/"
          }
        ],
        "tags": [
          "JavaScript · Three.js",
          "Python · Colab",
          "D1 · SQLite"
        ]
      },
      {
        "id": "profile-assistant",
        "category": "Applied AI · In production on this site",
        "title": "AI assistant grounded in my profile",
        "summary": "Llama 3.3 70B on Cloudflare Workers AI, grounded in my published profile, with streaming, rate limiting and a local fallback. Runs at $0.",
        "scope": "The assistant available on this portfolio.",
        "contribution": [
          "Built the Worker, grounding rules, streaming chat and local fallback engine."
        ],
        "note": "Explore the problem, decisions and result.",
        "links": [
          {
            "label": "Read the case",
            "href": "/about/#profile-assistant"
          }
        ],
        "tags": [
          "Workers AI",
          "Llama 3.3 70B",
          "Grounding"
        ]
      }
    ]
  },
  "stack": {
    "title": "Tools in context",
    "subtitle": "A focused stack, connected to the work above.",
    "groups": [
      {
        "title": "Applied AI",
        "items": "AI agents · MCP · reusable skills · Python",
        "href": "/#ai-tooling",
        "link": "Explore AI tooling"
      },
      {
        "title": "Backend & product",
        "items": "Go · Java · Node.js · TypeScript · React · databases",
        "href": "/#developer-experiences",
        "link": "Explore engineering work"
      },
      {
        "title": "Delivery & operations",
        "items": "CI/CD · AWS/GCP · Kubernetes · Terraform · observability",
        "href": "/#experience",
        "link": "View experience"
      }
    ]
  },
  "contact": {
    "eyebrow": "Connect",
    "title": "Hiring for applied AI or backend engineering? Let’s talk.",
    "description": "Based in Colombia (UTC−5), working hours overlap with US teams. Open to remote roles and contract work.",
    "linkedin": "Connect on LinkedIn",
    "github": "Explore GitHub",
    "resume": "Download résumé",
    "profile": "Read background",
    "creative": "Creative coding",
    "game": "Play Skills Invaders",
    "gameNote": "A separate interactive experiment. The technical profile is fully available without playing.",
    "copyright": "Cristian Alvarado · Software Engineer"
  },
  "game": {
    "title": "Creative coding lab",
    "description": "Skills Invaders is a browser game exploring canvas interactions and animation. The game interface is in English.",
    "back": "Back to engineering portfolio"
  },
  "nexo": {
    "back": "Back to selected work",
    "eyebrow": "Nexo · engineering case study",
    "title": "From ML concepts to hands-on practice.",
    "lead": "I created Nexo to support my Machine Learning and Deep Learning classes in the Data Science diploma program at Universidad Tecnológica de Pereira.",
    "role": "Creator & instructor",
    "edition": "2026 edition · UTP",
    "facts": [
      "Interactive learning",
      "Model practice",
      "Progress tools"
    ],
    "problemTitle": "The problem",
    "problem": "Students need to connect abstract ML concepts with data, model behavior and executable practice. Slides and notebooks alone can leave those connections fragmented during class. I needed one place to explain an idea, change its inputs, inspect the result and continue into a practical exercise.",
    "solutionTitle": "What I built",
    "solution": "Nexo brings the learning journey, interactive examples, reference concepts and Python/Colab exercises into one teaching interface. It also supports individual progress, notes and a connected teacher view. The visual tools support the explanation; notebooks provide the environment for full model training and inference.",
    "overviewAlt": "Local demonstration of the Nexo classroom, using a demonstration profile and no student records.",
    "overviewCaption": "Classroom overview. Local preview with a demonstration identity; no real student records.",
    "architectureTitle": "Architecture",
    "architectureIntro": "A modular learning interface, notebook execution and a separate data layer for personal records. This is a high-level view of the implemented system.",
    "uiTitle": "Learning interface",
    "uiText": "HTML, CSS and JavaScript modules. Interactive calculations, accessible controls and Three.js scenes with a 2D fallback.",
    "contentTitle": "Versioned teaching assets",
    "contentText": "Static learning content and notebooks, versioned with Git and delivered through GitHub Pages.",
    "apiTitle": "Authenticated records API",
    "apiText": "Same-origin JavaScript API on Sites. Server-side identity and role checks separate each student’s records from teacher administration.",
    "notebookTitle": "Model practice",
    "notebookText": "Python notebooks in Google Colab. Students work on personal copies; model execution is separate from the visual interface.",
    "dbTitle": "Relational persistence",
    "dbText": "Cloudflare D1 / SQLite: students, courses, topics, enrollments, progress and notes. Record ownership uses authenticated identity.",
    "localTitle": "Local continuity",
    "localText": "Browser progress and pending changes remain local when synchronization is unavailable. Personal export/import supports continuity.",
    "decisionsTitle": "Engineering decisions",
    "decisions": [
      {
        "title": "Explain first, then execute",
        "text": "Visual explorers make parameters, units, predictions and errors inspectable. Full training and inference remain in notebooks, so the interface does not imply that a teaching illustration is a production model."
      },
      {
        "title": "Separate learning content from personal records",
        "text": "The connected API owns identity and authorization. A typed name or browser storage does not grant the teacher role. Student progress and teacher notes have separate access rules."
      },
      {
        "title": "Handle synchronization failures explicitly",
        "text": "Pending browser changes are retained for retry. Related record writes are batched, and saves are queued within each browser. The current API saves snapshots; simultaneous edits from multiple devices can overwrite each other, so this design does not provide automatic conflict merging."
      },
      {
        "title": "Make visual explanations usable",
        "text": "Controls and calculations stay connected; keyboard access, mobile layouts, reduced motion and projection views support different classroom needs."
      }
    ],
    "learningAlt": "Nexo regression explorer showing six simulated farms, a prediction line and editable parameters.",
    "learningCaption": "Interactive regression example with simulated data. Changing parameters updates the visible prediction and error.",
    "resultTitle": "What the project demonstrates",
    "result": "Nexo demonstrates my ability to turn a teaching need into a working web product: interactive explanations, practical model exercises, personal progress and a connected data layer. It brings product thinking, software engineering and technical communication together.",
    "techTitle": "Technology choices",
    "tech": [
      "HTML · CSS · JavaScript modules",
      "Three.js · SVG / 2D fallback",
      "Python · Google Colab",
      "JavaScript API · Sites hosting",
      "Cloudflare D1 · SQLite",
      "Git · GitHub Actions · GitHub Pages"
    ],
    "accessTitle": "See Nexo in a guided demonstration",
    "accessText": "This page presents the problem, architecture and demonstration screenshots. Application access and source links are not included in the portfolio. Contact me for a guided walkthrough.",
    "accessCta": "Request a demonstration on LinkedIn"
  }
};
const es = {
  "metadata": {
    "title": "Cris Alvarado | Software Engineer · Sistemas de IA",
    "description": "Ingeniero de software en Mercado Libre. Agentes de IA, integraciones MCP, herramientas para desarrolladores y sistemas distribuidos para Mercado Pago. Docente de ML y Deep Learning."
  },
  "navbar": {
    "logoText": "CRIS ALVARADO",
    "logoInitials": "CA",
    "github": "https://github.com/kthyon",
    "links": [
      {
        "name": "Trabajo",
        "href": "/#work"
      },
      {
        "name": "Experiencia",
        "href": "/#experience"
      },
      {
        "name": "Acerca de",
        "href": "/about/"
      },
      {
        "name": "Contacto",
        "href": "/#contact"
      }
    ],
    "ctaText": "Conectar"
  },
  "hero": {
    "badge": "Mercado Libre · Mercado Pago",
    "title": {
      "line1": "SOFTWARE",
      "highlight": "ENGINEER",
      "subtitle": "IA aplicada y herramientas para desarrolladores"
    },
    "description": "Construyo agentes de IA, servidores MCP e integraciones backend en producción en Mercado Pago: herramientas que los ingenieros usan dentro de su flujo de trabajo diario.",
    "primaryCta": "Explorar mi trabajo",
    "secondaryCta": "Descargar CV",
    "trustIndicators": [
      "Go · TypeScript · React",
      "Docente de ML y Deep Learning"
    ]
  },
  "about": {
    "title": "Ingeniería con contexto",
    "role": "Software Engineer · IA aplicada y herramientas para desarrolladores",
    "sections": {
      "profile": "Trayectoria técnica",
      "workingStyle": "Cómo trabajo",
      "practiceAreas": "Áreas de práctica"
    },
    "description": "Desarrollo software y herramientas de IA para equipos de producto e ingeniería.",
    "background": "En Mercado Libre desarrollo software para Mercado Pago en Latinoamérica. Mi trabajo abarca servicios backend, interfaces web y herramientas que automatizan procesos para equipos internos.\n\nHe construido agentes de IA, servidores MCP y componentes reutilizables para integrar herramientas y servicios en los flujos de ingeniería. También he colaborado con el equipo en las landing pages y los sitios de Developers de Mercado Pago.\n\nAdemás, enseño Machine Learning y Deep Learning en la Universidad Tecnológica de Pereira. Para apoyar mis clases creé Nexo, una herramienta que combina explicaciones interactivas con ejercicios prácticos en Python.",
    "skills": {
      "technical": [
        {
          "title": "IA aplicada y herramientas para desarrolladores",
          "description": "Agentes, servidores MCP, skills reutilizables y automatización para flujos reales de ingeniería."
        },
        {
          "title": "Backend e integraciones empresariales",
          "description": "Go, Node.js, Java, Python, TypeScript, APIs y bases de datos en un entorno fintech regional."
        },
        {
          "title": "Ingeniería de producto",
          "description": "Interfaces con React y TypeScript conectadas a servicios backend y flujos de producto."
        },
        {
          "title": "Cloud y operación",
          "description": "CI/CD, AWS/GCP, Kubernetes, Terraform y observabilidad como parte de la entrega de software confiable."
        },
        {
          "title": "Machine Learning y Deep Learning",
          "description": "Docencia práctica, cuadernos y explicaciones visuales de entrenamiento, preparación de datos y evaluación."
        }
      ],
      "soft": [
        {
          "title": "Arquitectura con contexto",
          "description": "Conecto necesidades de producto con confiabilidad, mantenibilidad y restricciones operativas."
        },
        {
          "title": "Colaboración regional",
          "description": "Contribuyo a soluciones para Brasil, México, Argentina, Colombia, Chile y Perú."
        },
        {
          "title": "Comunicación técnica",
          "description": "Uso docencia y ejemplos prácticos para hacer comprensibles las decisiones y los conceptos técnicos."
        }
      ]
    },
    "location": "Pereira, Colombia · Remoto desde Colombia",
    "language": "Español · Inglés B2",
    "caseTitle": "Ingeniería en la práctica",
    "caseIntro": "El problema, mi contribución y la capacidad que quedó construida.",
    "problemLabel": "Problema",
    "contributionLabel": "Mi contribución",
    "resultLabel": "Resultado",
    "educationTitle": "Formación y docencia técnica",
    "education": {
      "name": "Ingeniería de Software",
      "institution": "CIAF Educación Superior",
      "date": "2022-12-14",
      "displayDate": "Graduado el 14 de diciembre de 2022",
      "description": "Título de Ingeniero de Software."
    },
    "teaching": "Docente de Machine Learning y Deep Learning en la UTP en 2025 y 2026. Anteriormente docente y conferencista de Ingeniería de Software en CIAF en 2023. Explico modelos, decisiones de implementación y limitaciones con ejemplos prácticos.",
    "cases": [
      {
        "id": "user-onboarding",
        "category": "Mercado Pago · Automatización de flujos",
        "title": "Altas de usuarios internos conectadas en LATAM",
        "problem": "Dar de alta usuarios específicos en aplicaciones internas requería conectar solicitudes, comunicación y acceso a las aplicaciones.",
        "contribution": "Construí una automatización que conecta solicitudes de Jira, Slack y las altas en aplicaciones internas para usuarios de Latinoamérica.",
        "result": "Una solicitud abierta en Jira llega hasta la comunicación en Slack y el alta en la aplicación interna como un solo flujo automatizado.",
        "flow": [
          "Solicitudes de Jira",
          "Automatización del flujo",
          "Slack + aplicaciones internas"
        ],
        "tags": [
          "Integraciones empresariales",
          "Alta de usuarios",
          "Productividad de ingeniería"
        ],
        "href": "/#experience",
        "link": "Ver experiencia profesional"
      },
      {
        "id": "developer-experiences",
        "category": "Mercado Pago · Desarrollo colaborativo",
        "title": "Experiencias web para Mercado Pago y Developers",
        "problem": "Los públicos de producto y de desarrollo necesitan puntos de entrada claros al ecosistema regional de pagos.",
        "contribution": "Colaboré con el equipo en las landing pages y los sitios de Developers de Mercado Pago, contribuyendo a su implementación web.",
        "result": "Páginas publicadas: landings de Mercado Pago y secciones del sitio de Developers que incluyen mi trabajo de implementación.",
        "flow": [
          "Colaboración de producto e ingeniería",
          "Implementación web",
          "Experiencias de producto y Developers"
        ],
        "tags": [
          "Ingeniería de producto",
          "Developer experience",
          "Trabajo en equipo"
        ],
        "href": "/#experience",
        "link": "Ver experiencia profesional"
      },
      {
        "id": "nexo-reliability",
        "category": "Nexo · Creador y docente",
        "title": "Continuidad del aprendizaje con datos autenticados",
        "problem": "Las explicaciones de ML, los notebooks y el progreso personal estaban fragmentados. El uso en clase también requería controlar la propiedad de los registros y continuar cuando la sincronización no estuviera disponible.",
        "contribution": "Creé la interfaz de aprendizaje y su capa de registros: validación de identidad y roles en el servidor, persistencia relacional, escrituras agrupadas y una cola de guardado en el navegador.",
        "result": "Una herramienta conecta explicaciones interactivas, notebooks y progreso individual. Los cambios locales pendientes pueden reintentarse cuando vuelve la conexión.",
        "flow": [
          "Interfaz de aprendizaje interactiva",
          "API JavaScript autenticada",
          "D1 / SQLite + cambios locales pendientes"
        ],
        "tags": [
          "JavaScript",
          "Autorización",
          "Persistencia",
          "Manejo de fallos"
        ],
        "href": "/work/nexo/",
        "link": "Explorar arquitectura y capturas de demostración"
      },
      {
        "id": "profile-assistant",
        "category": "Portafolio · IA aplicada en producción",
        "title": "Un asistente de IA anclado a mi perfil, con costo $0",
        "problem": "Un recruiter revisa un portafolio en segundos y se va con preguntas sin responder. El sitio es estático en GitHub Pages: no tiene backend ni dónde guardar una API key, y el presupuesto para un asistente era cero.",
        "contribution": "Construí un Cloudflare Worker que ejecuta Llama 3.3 70B (open-weights) en Workers AI y responde solo con mi perfil publicado, que lee en tiempo de ejecución y devuelve al chat en streaming. Tiene lista de orígenes permitidos, límite por IP y tope de tokens. En las pruebas detecté que el modelo atribuía una métrica al proyecto equivocado, así que agregué reglas explícitas de atribución y bajé la temperatura. Si el Worker falla o se agota la cuota gratuita, el chat pasa a un motor local de recuperación bilingüe que corre en el navegador.",
        "result": "El asistente que puedes abrir en este sitio responde en español o inglés, en streaming y con costo $0: en el plan Workers Free, el uso por encima de la cuota diaria gratuita falla en lugar de cobrarse, y entonces el visitante recibe el motor local sin ver un error.",
        "flow": [
          "Chat estilo terminal (React)",
          "Cloudflare Worker · límite · anclaje al perfil",
          "Workers AI · Llama 3.3 70B + respaldo local"
        ],
        "tags": [
          "Workers AI",
          "Llama 3.3 70B",
          "Anclaje",
          "Streaming",
          "Respaldo"
        ],
        "href": "/about/#ask",
        "link": "Pruébalo: abre el asistente"
      }
    ]
  },
  "experience": {
    "title": "Experiencia profesional",
    "jobs": [
      {
        "role": "Software Engineer",
        "company": "Mercado Libre · Mercado Pago",
        "period": "Dic 2023 – Actualidad",
        "description": "Desarrollo software, herramientas de IA y automatizaciones para Mercado Pago, una plataforma fintech en producción que opera en seis mercados de Latinoamérica.",
        "achievements": [
          "Construyo agentes de IA, servidores MCP, skills reutilizables y flujos integrados con herramientas y servicios de ingeniería, usados por ~20 ingenieros con un ahorro de ~2 h por semana cada uno.",
          "Creé una automatización de altas de usuarios que conecta Jira, Slack y aplicaciones internas para Latinoamérica.",
          "Implementé, como parte del equipo de ingeniería, landing pages de Mercado Pago y secciones del sitio de Developers.",
          "Desarrollo servicios backend con Go, Node.js y Java, e interfaces con React y TypeScript; trabajo con bases de datos y CI/CD."
        ]
      },
      {
        "role": "Docente de Machine Learning y Deep Learning",
        "company": "Universidad Tecnológica de Pereira (UTP)",
        "period": "Sep 2026 – Actualidad",
        "description": "Enseño los módulos de Machine Learning y Deep Learning del Diplomado en Ciencia de Datos para Agronegocios.",
        "achievements": [
          "Creé Nexo, una herramienta docente que conecta explicaciones visuales, ejercicios prácticos en Python y Colab y seguimiento del aprendizaje.",
          "Conecto regresión, clasificación, clustering, reducción de dimensionalidad y visión por computador con ejemplos prácticos.",
          "Dicto las clases sobre Nexo: cada tema va de una explicación interactiva a un notebook en Colab que cada estudiante resuelve en su propia copia."
        ]
      },
      {
        "role": "Docente de Machine Learning y Deep Learning",
        "company": "Universidad Tecnológica de Pereira (UTP)",
        "period": "Sep – Oct 2025",
        "description": "Docencia de Machine Learning y Deep Learning en el Diplomado en Ciencia de Datos.",
        "achievements": [
          "Conecté algoritmos de aprendizaje y redes neuronales artificiales con aplicaciones prácticas para profesionales."
        ]
      },
      {
        "role": "Docente de Ingeniería de Software y conferencista",
        "company": "CIAF Educación Superior",
        "period": "Ene – Dic 2023",
        "description": "Docencia de programación e ingeniería de software en distintos niveles del programa.",
        "achievements": [
          "Enseñé lógica de programación, arquitectura de software, metodologías ágiles y gestión de proyectos mediante actividades prácticas."
        ]
      },
      {
        "role": "Ingeniero de software",
        "company": "Universidad Tecnológica de Pereira (UTP)",
        "period": "Sep 2020 – Oct 2023",
        "description": "Desarrollo y soporte de software institucional y sistemas académicos.",
        "achievements": [
          "Rediseñé interfaces para mejorar la interacción y usabilidad de aplicaciones académicas.",
          "Lideré el desarrollo de un CRM modular para gestionar relaciones institucionales."
        ]
      }
    ]
  },
  "bentoGrid": {
    "title": "Enfoque técnico",
    "subtitle": "Cómo abordo el trabajo",
    "cards": [
      {
        "title": "IA aplicada y productividad de ingeniería",
        "description": "Integro agentes, servidores MCP y skills reutilizables en las herramientas que el equipo ya usa: la automatización corre dentro del flujo, no al lado.",
        "href": "/#ai-tooling",
        "colSpan": "md:col-span-2",
        "variant": "neon",
        "delay": 0
      },
      {
        "title": "Integraciones empresariales",
        "description": "Conecto los sistemas por los que ya pasa una solicitud (Jira, Slack, aplicaciones internas) en un solo flujo.",
        "href": "/about/#user-onboarding",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.1
      },
      {
        "title": "Ingeniería de producto",
        "description": "Servicios en Go, Node.js y Java con interfaces en React y TypeScript, entregados como parte de un equipo de producto.",
        "href": "/about/#developer-experiences",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.2
      },
      {
        "title": "Estado y persistencia",
        "description": "Autorización en el servidor, datos relacionales y manejo explícito de fallos de sincronización, como en Nexo.",
        "href": "/work/nexo/",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.3
      },
      {
        "title": "Comunicación técnica",
        "description": "Enseñar ML y Deep Learning exige precisión: modelos, compromisos y límites explicados con ejemplos que funcionan.",
        "href": "/about/#education",
        "colSpan": "md:col-span-1",
        "variant": "default",
        "delay": 0.4
      }
    ]
  },
  "metrics": {
    "title": "Alcance, en hechos",
    "items": [
      {
        "value": "6+ años",
        "label": "Software en producción",
        "sublabel": "Ingeniero de software en la UTP (2020–2023) y en Mercado Libre · Mercado Pago (2023–hoy)."
      },
      {
        "value": "6 mercados",
        "label": "Ingeniería regional",
        "sublabel": "Brasil, México, Argentina, Colombia, Chile y Perú."
      },
      {
        "value": "~20 ingenieros",
        "label": "Usan mis herramientas de IA",
        "sublabel": "Agentes y servidores MCP en el flujo diario de ingeniería, con un ahorro de ~2 h por semana por ingeniero."
      },
      {
        "value": "3 sistemas",
        "label": "Un solo flujo de altas",
        "sublabel": "Jira, Slack y aplicaciones internas conectados en una única automatización de altas de usuarios."
      }
    ]
  },
  "work": {
    "eyebrow": "Trabajo seleccionado",
    "title": "Software construido alrededor de problemas reales.",
    "intro": "Herramientas de IA, automatización operativa, desarrollo colaborativo de producto y Nexo, la herramienta que creé para enseñar.",
    "scope": "Contexto",
    "contribution": "Mi contribución",
    "evidence": "Explorar",
    "details": "Leer resumen técnico",
    "cards": [
      {
        "id": "ai-tooling",
        "category": "IA aplicada · Developer tooling",
        "title": "Integración de agentes y herramientas",
        "summary": "Agentes, servidores MCP y skills dentro de los flujos de ingeniería. Usados por ~20 ingenieros, con un ahorro de ~2 h por semana cada uno.",
        "scope": "IA aplicada y herramientas para desarrolladores en el entorno de ingeniería de Mercado Pago.",
        "contribution": [
          "Construyo agentes, integraciones MCP, skills reutilizables y automatización de flujos.",
          "Conecto herramientas y servicios con tareas técnicas y automatizo procesos repetitivos."
        ],
        "note": "Enfoque: conectar capacidades de IA con las herramientas y flujos que ya usan los equipos de ingeniería.",
        "links": [
          {
            "label": "Ver experiencia",
            "href": "/#experience"
          }
        ],
        "tags": [
          "MCP",
          "Agentes de IA",
          "Automatización"
        ]
      },
      {
        "id": "user-onboarding",
        "category": "Integraciones empresariales",
        "title": "Orquestación de altas internas",
        "summary": "Automatización que conecta solicitudes en Jira, comunicación en Slack y altas en aplicaciones internas para Latinoamérica.",
        "scope": "Un solo flujo automatizado desde la solicitud en Jira hasta la comunicación en Slack y el alta en la aplicación interna.",
        "contribution": [
          "Construí una automatización que conecta solicitudes de Jira, Slack y las altas en aplicaciones internas para usuarios de Latinoamérica."
        ],
        "note": "Explora el problema y mi contribución en mi trayectoria técnica.",
        "links": [
          {
            "label": "Leer el caso",
            "href": "/about/#user-onboarding"
          }
        ],
        "tags": [
          "Integraciones empresariales",
          "Alta de usuarios",
          "Productividad de ingeniería"
        ]
      },
      {
        "id": "developer-experiences",
        "category": "Backend · Developer experience",
        "title": "Ingeniería de producto en fintech",
        "summary": "Desarrollo de backend e interfaces. Implementación web publicada en landing pages de Mercado Pago y secciones del sitio de Developers.",
        "scope": "Servicios backend e implementación web para las páginas de producto de Mercado Pago y el sitio de Developers.",
        "contribution": [
          "Colaboré con el equipo en las landing pages y los sitios de Developers de Mercado Pago, contribuyendo a su implementación web."
        ],
        "note": "Explora el problema y mi contribución en mi trayectoria técnica.",
        "links": [
          {
            "label": "Leer el caso",
            "href": "/about/#developer-experiences"
          }
        ],
        "tags": [
          "Ingeniería de producto",
          "Developer experience",
          "Trabajo en equipo"
        ]
      },
      {
        "id": "ml-classroom",
        "category": "Proyecto destacado · creador y docente",
        "title": "Nexo: una herramienta para mis clases de ML",
        "summary": "Creé Nexo para conectar conceptos, ejemplos interactivos y práctica en cuadernos del Diplomado en Ciencia de Datos de la UTP.",
        "scope": "Herramienta docente de Machine Learning y Deep Learning que conecta explicaciones interactivas, práctica en cuadernos y seguimiento del aprendizaje.",
        "contribution": [
          "Creé la interfaz de aprendizaje, las explicaciones visuales, las prácticas Python/Colab y las herramientas de progreso.",
          "Desarrollé una capa conectada para registros autenticados, progreso individual y vista docente."
        ],
        "note": "Consulta el caso, la arquitectura y capturas de demostración local. La demostración guiada se solicita por contacto.",
        "links": [
          {
            "label": "Leer el caso de Nexo",
            "href": "/work/nexo/"
          }
        ],
        "tags": [
          "JavaScript · Three.js",
          "Python · Colab",
          "D1 · SQLite"
        ]
      },
      {
        "id": "profile-assistant",
        "category": "IA aplicada · En producción en este sitio",
        "title": "Asistente de IA anclado a mi perfil",
        "summary": "Llama 3.3 70B en Cloudflare Workers AI, anclado a mi perfil publicado, con streaming, límite de uso y respaldo local. Funciona con costo $0.",
        "scope": "El asistente disponible en este portafolio.",
        "contribution": [
          "Construí el Worker, las reglas de anclaje, el chat en streaming y el motor local de respaldo."
        ],
        "note": "Explora el problema, las decisiones y el resultado.",
        "links": [
          {
            "label": "Leer el caso",
            "href": "/about/#profile-assistant"
          }
        ],
        "tags": [
          "Workers AI",
          "Llama 3.3 70B",
          "Anclaje"
        ]
      }
    ]
  },
  "stack": {
    "title": "Herramientas en contexto",
    "subtitle": "Un stack enfocado, conectado con el trabajo anterior.",
    "groups": [
      {
        "title": "IA aplicada",
        "items": "Agentes de IA · MCP · skills reutilizables · Python",
        "href": "/#ai-tooling",
        "link": "Explorar herramientas de IA"
      },
      {
        "title": "Backend y producto",
        "items": "Go · Java · Node.js · TypeScript · React · bases de datos",
        "href": "/#developer-experiences",
        "link": "Explorar trabajo de ingeniería"
      },
      {
        "title": "Entrega y operación",
        "items": "CI/CD · AWS/GCP · Kubernetes · Terraform · observabilidad",
        "href": "/#experience",
        "link": "Ver experiencia"
      }
    ]
  },
  "contact": {
    "eyebrow": "Contacto",
    "title": "¿Buscas ingeniería de IA aplicada o backend? Hablemos.",
    "description": "Colombia (UTC−5), con horario compatible con equipos de EE. UU. Disponible para roles remotos y proyectos por contrato.",
    "linkedin": "Conectar en LinkedIn",
    "github": "Explorar GitHub",
    "resume": "Descargar CV",
    "profile": "Leer trayectoria",
    "creative": "Programación creativa",
    "game": "Jugar Skills Invaders",
    "gameNote": "Experimento interactivo independiente. El perfil técnico se puede consultar completo sin jugar.",
    "copyright": "Cristian Alvarado · Software Engineer"
  },
  "game": {
    "title": "Laboratorio de programación creativa",
    "description": "Skills Invaders explora interacciones y animaciones con canvas. La interfaz del juego está en inglés.",
    "back": "Volver al portafolio de ingeniería"
  },
  "nexo": {
    "back": "Volver al trabajo seleccionado",
    "eyebrow": "Nexo · caso de ingeniería",
    "title": "Del concepto de ML a la práctica.",
    "lead": "Creé Nexo para apoyar mis clases de Machine Learning y Deep Learning del Diplomado en Ciencia de Datos de la Universidad Tecnológica de Pereira.",
    "role": "Creador y docente",
    "edition": "Edición 2026 · UTP",
    "facts": [
      "Aprendizaje interactivo",
      "Práctica con modelos",
      "Seguimiento del aprendizaje"
    ],
    "problemTitle": "El problema",
    "problem": "Los estudiantes necesitan conectar conceptos abstractos de ML con datos, comportamiento de modelos y práctica ejecutable. Las diapositivas y los cuadernos por separado pueden fragmentar esas conexiones durante la clase. Necesitaba un lugar para explicar una idea, cambiar entradas, inspeccionar el resultado y continuar con un ejercicio práctico.",
    "solutionTitle": "Qué construí",
    "solution": "Nexo reúne el recorrido de aprendizaje, ejemplos interactivos, conceptos de consulta y ejercicios Python/Colab en una interfaz de apoyo docente. También incorpora progreso individual, notas y una vista docente conectada. Las herramientas visuales apoyan la explicación; los cuadernos ofrecen el entorno para entrenamientos e inferencias completos.",
    "overviewAlt": "Demostración local del aula Nexo con un perfil de demostración y sin registros de estudiantes.",
    "overviewCaption": "Vista general del aula. Copia local con identidad de demostración; sin registros reales de estudiantes.",
    "architectureTitle": "Arquitectura",
    "architectureIntro": "Una interfaz modular de aprendizaje, ejecución en cuadernos y una capa separada para registros personales. Es una vista de alto nivel del sistema implementado.",
    "uiTitle": "Interfaz de aprendizaje",
    "uiText": "HTML, CSS y módulos JavaScript. Cálculos interactivos, controles accesibles y escenas Three.js con alternativa 2D.",
    "contentTitle": "Materiales versionados",
    "contentText": "Contenido estático y cuadernos versionados con Git y distribuidos mediante GitHub Pages.",
    "apiTitle": "API de registros autenticados",
    "apiText": "API JavaScript en Sites y en el mismo origen. La identidad y los roles se verifican en servidor para separar registros individuales y administración docente.",
    "notebookTitle": "Práctica con modelos",
    "notebookText": "Cuadernos Python en Google Colab. Cada estudiante trabaja en su copia; la ejecución de modelos está separada de la interfaz visual.",
    "dbTitle": "Persistencia relacional",
    "dbText": "Cloudflare D1 / SQLite: estudiantes, cursos, temas, inscripciones, progreso y notas. La propiedad del registro usa identidad autenticada.",
    "localTitle": "Continuidad local",
    "localText": "El navegador conserva progreso y cambios pendientes si no hay sincronización. Exportación e importación personales permiten continuar el trabajo.",
    "decisionsTitle": "Decisiones de ingeniería",
    "decisions": [
      {
        "title": "Explicar antes de ejecutar",
        "text": "Los exploradores hacen visibles parámetros, unidades, predicciones y errores. Los entrenamientos e inferencias completos se realizan en cuadernos, sin presentar una ilustración didáctica como un modelo de producción."
      },
      {
        "title": "Separar contenido y registros personales",
        "text": "La API conectada controla identidad y autorización. Un nombre escrito o el almacenamiento local no conceden rol docente. El progreso del estudiante y las notas docentes tienen reglas de acceso separadas."
      },
      {
        "title": "Manejar fallos de sincronización explícitamente",
        "text": "El navegador conserva cambios pendientes para reintentarlos. Las escrituras relacionadas se agrupan y los guardados se encolan en cada navegador. La API actual guarda instantáneas: las ediciones simultáneas desde varios dispositivos pueden sobrescribirse; este diseño no fusiona conflictos automáticamente."
      },
      {
        "title": "Hacer utilizables las explicaciones visuales",
        "text": "Controles y cálculos permanecen conectados; teclado, diseño móvil, movimiento reducido y vistas para proyectar responden a distintas necesidades del aula."
      }
    ],
    "learningAlt": "Explorador de regresión de Nexo con seis fincas simuladas, recta de predicción y parámetros editables.",
    "learningCaption": "Ejemplo interactivo de regresión con datos simulados. Los parámetros modifican la predicción y el error visibles.",
    "resultTitle": "Qué demuestra el proyecto",
    "result": "Nexo demuestra mi capacidad para convertir una necesidad docente en un producto web funcional: explicaciones interactivas, ejercicios prácticos con modelos, progreso personal y una capa de datos conectada. Reúne criterio de producto, ingeniería de software y comunicación técnica.",
    "techTitle": "Tecnologías utilizadas",
    "tech": [
      "HTML · CSS · módulos JavaScript",
      "Three.js · SVG / alternativa 2D",
      "Python · Google Colab",
      "API JavaScript · alojamiento en Sites",
      "Cloudflare D1 · SQLite",
      "Git · GitHub Actions · GitHub Pages"
    ],
    "accessTitle": "Conoce Nexo en una demostración guiada",
    "accessText": "Esta página presenta el problema, la arquitectura y capturas de demostración. El portafolio no incluye acceso a la aplicación ni enlaces al código. Puedes contactarme para solicitar una demostración guiada.",
    "accessCta": "Solicitar demostración por LinkedIn"
  }
};
export type Language = 'en' | 'es';
export const siteConfig = en;
export const siteData = { en, es };
export function useSiteConfig(lang: Language = 'en') {
 return { config: siteData[lang], lang };
}
