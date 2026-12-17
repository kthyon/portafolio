# Cristian Alvarado — Software Engineer

At Mercado Libre, I develop software for Mercado Pago across Latin America. My work spans backend services, web interfaces and tools that automate internal team workflows.

I have built AI agents, MCP servers and reusable components that integrate tools and services into engineering workflows. I have also collaborated with the team on Mercado Pago landing pages and Developers sites.

I teach Machine Learning and Deep Learning at Universidad Tecnológica de Pereira. To support my classes, I created Nexo, a tool that combines interactive explanations with practical Python exercises.

## Location and languages
Pereira, Colombia · Remote from Colombia. Spanish · English B2 (upper-intermediate English).

## Professional experience
### Software Engineer — Mercado Libre · Mercado Pago
Dec 2023 – Present
Build software, AI tooling and automation for Mercado Pago, a production fintech platform operating in six Latin American markets.
- Build AI agents, MCP servers, reusable skills and workflows integrated with engineering tools and services, used by ~20 engineers and saving ~2 h/week each.
- Created user onboarding automation connecting Jira, Slack and internal applications for users across Latin America.
- Shipped web implementation for Mercado Pago landing pages and Developers site sections as part of the engineering team.
- Develop backend services with Go, Node.js and Java, and product interfaces with React and TypeScript; work with databases and CI/CD.

### Machine Learning & Deep Learning Instructor — Universidad Tecnológica de Pereira (UTP)
Sep 2026 – Present
Teach the Machine Learning and Deep Learning modules of the Data Science diploma program for agribusiness.
- Created Nexo, an interactive teaching tool connecting visual explanations, practical Python/Colab exercises and learning progress.
- Connect regression, classification, clustering, dimensionality reduction and computer vision with practical examples.
- Run the classes on Nexo: each topic moves from an interactive explanation to a Colab notebook that students complete on their own copy.

### Machine Learning & Deep Learning Instructor — Universidad Tecnológica de Pereira (UTP)
Sep – Oct 2025
Taught Machine Learning and Deep Learning in the Data Science diploma program.
- Connected learning algorithms and artificial neural networks with practical applications for professional learners.

### Software Engineering Instructor & Speaker — CIAF Educación Superior
Jan – Dec 2023
Taught programming and software engineering across multiple levels of the program.
- Covered programming logic, software architecture, agile methods and project management through practical learning activities.

### Software Engineer — Universidad Tecnológica de Pereira (UTP)
Sep 2020 – Oct 2023
Developed and supported institutional software and academic systems.
- Redesigned interfaces to improve interaction and usability in academic applications.
- Led development of a modular CRM for institutional relationship management.

## Engineering cases
### Connecting internal user onboarding across LATAM
Context: Mercado Pago · Workflow automation
Problem: Onboarding specific users into internal applications required connecting requests, communication and application access.
My contribution: I built an automation that connects Jira requests, Slack and internal application onboarding for users across Latin America.
Result: A request opened in Jira now carries through to Slack communication and access in the internal application as a single automated flow.
Architecture / workflow: Jira requests → Workflow automation → Slack + internal applications
Case: https://kthyon.github.io/portafolio/about/#user-onboarding

### Web experiences for Mercado Pago and Developers
Context: Mercado Pago · Collaborative delivery
Problem: Product and developer audiences need clear web entry points into a regional payments ecosystem.
My contribution: I collaborated with the team on Mercado Pago landing pages and Developers sites, contributing to their web implementation.
Result: Published pages: Mercado Pago landings and Developers site sections that include my implementation work.
Architecture / workflow: Product + engineering collaboration → Web implementation → Product & developer experiences
Case: https://kthyon.github.io/portafolio/about/#developer-experiences

### Learning continuity with an authenticated data layer
Context: Nexo · Creator & instructor
Problem: ML explanations, notebooks and personal progress were fragmented. Classroom use also needed clear ownership of student records and continuity when synchronization was unavailable.
My contribution: I created the learning interface and its connected records layer: server-side identity and role checks, relational persistence, batched writes and a browser queue for saves.
Result: One teaching tool connects interactive explanations, practical notebooks and individual progress. Pending local edits can be retried after connectivity returns.
Architecture / workflow: Interactive learning interface → Authenticated JavaScript API → D1 / SQLite + local pending changes
Case: https://kthyon.github.io/portafolio/about/#nexo-reliability

### An AI assistant grounded in my profile, at $0
Context: Portfolio · Applied AI in production
Problem: Recruiters skim a portfolio in seconds and leave with unanswered questions. The site is static on GitHub Pages: no backend, no place to keep an API key, and the budget for an assistant was zero.
My contribution: I built a Cloudflare Worker that runs Llama 3.3 70B (open-weights) on Workers AI and answers only from my published profile, fetched at runtime and streamed back to the chat. It has an origin allowlist, a per-IP rate limit and token caps. Testing caught the model attributing a metric to the wrong project, so I added explicit attribution rules and lowered the temperature. If the Worker fails or the free quota runs out, the chat falls back to a local bilingual retrieval engine that runs in the browser.
Result: The assistant you can open on this site answers in English or Spanish with streamed responses at $0: on the Workers Free plan, usage above the daily free allocation fails instead of billing, and visitors then get the local engine without seeing an error.
Architecture / workflow: Terminal-style chat (React) → Cloudflare Worker · rate limit · grounding → Workers AI · Llama 3.3 70B + local fallback
Case: https://kthyon.github.io/portafolio/about/#profile-assistant

## Education
Ingeniería de Software, CIAF Educación Superior. Graduated December 14, 2022.

## Technical practice
- Applied AI & developer tools: AI agents, MCP servers, reusable skills and automation for real engineering workflows.
- Backend & enterprise integrations: Go, Node.js, Java, Python, TypeScript, APIs and databases in a regional fintech environment.
- Product engineering: React and TypeScript interfaces connected to backend services and product workflows.
- Cloud & operations: CI/CD, AWS/GCP, Kubernetes, Terraform and observability as part of reliable software delivery.
- Machine Learning & Deep Learning: Practical teaching, notebooks and visual explanations of training, preprocessing and model evaluation.

## Nexo — creator and instructor
Nexo brings the learning journey, interactive examples, reference concepts and Python/Colab exercises into one teaching interface. It also supports individual progress, notes and a connected teacher view. The visual tools support the explanation; notebooks provide the environment for full model training and inference.
Architecture: HTML, CSS and JavaScript modules. Interactive calculations, accessible controls and Three.js scenes with a 2D fallback. Static learning content and notebooks, versioned with Git and delivered through GitHub Pages. Same-origin JavaScript API on Sites. Server-side identity and role checks separate each student’s records from teacher administration. Cloudflare D1 / SQLite: students, courses, topics, enrollments, progress and notes. Record ownership uses authenticated identity. Python notebooks in Google Colab. Students work on personal copies; model execution is separate from the visual interface. Browser progress and pending changes remain local when synchronization is unavailable. Personal export/import supports continuity.
Pending browser changes are retained for retry. Related record writes are batched, and saves are queued within each browser. The current API saves snapshots; simultaneous edits from multiple devices can overwrite each other, so this design does not provide automatic conflict merging.
The public case contains demonstration screenshots without real student records. Guided demonstrations are available by contact.
Case study: https://kthyon.github.io/portafolio/work/nexo/

## Professional links
- Portfolio: https://kthyon.github.io/portafolio/
- About: https://kthyon.github.io/portafolio/about/
- LinkedIn: https://www.linkedin.com/in/crisalvarado-ingeniero/
- GitHub: https://github.com/kthyon
- Résumé: https://kthyon.github.io/portafolio/CV_Cris_Alvarado.pdf

The formal role at Mercado Libre is Software Engineer. Regional coverage describes work context; no traffic, uptime, savings or employer-wide user metrics are claimed as personal results.
