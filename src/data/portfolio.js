const portfolio = {
  profile: {
    name: "Roshan Birla",
    role: "Backend / Full-Stack Software Engineer",
    headlinePrefix: "Building scalable systems that",
    headlineHighlight: "solve real problems.",
    summary:
      "I build reliable backend services, event-driven workflows and full-stack products with a focus on system design, data consistency and production reliability.",
    location: "India",
    education: "B.Tech · NIT Patna",
    avatar: "https://avatars.githubusercontent.com/u/129684288?v=4",
    github: "https://github.com/roshanbirla07",
    linkedin: "https://www.linkedin.com/in/roshan-birla-1bb782267/",
    email: "mailto:roshanbirla07@gmail.com",
    leetcode: "https://leetcode.com/u/God_USOPPP/",
    codechef: "https://www.codechef.com/users/rbirla",
    codeforces: "https://codeforces.com/profile/rbirla",
  },

  heroTags: ["Node.js", "TypeScript", "Kafka", "PostgreSQL", "AWS", "Redis"],

  stats: [
    { value: "1000+", label: "DSA Problems Solved", href: "https://leetcode.com/u/God_USOPPP/" },
    { value: "Knight", label: "LeetCode · 1900+", href: "https://leetcode.com/u/God_USOPPP/" },
    { value: "4★", label: "CodeChef · 1800+", href: "https://www.codechef.com/users/rbirla" },
    { value: "Pupil", label: "Codeforces", href: "https://codeforces.com/profile/rbirla" },
  ],

  sections: {
    projects: {
      kicker: "Featured work",
      title: "Projects with engineering depth",
      copy: "Each project highlights a different engineering dimension: distributed workflows, native algorithms and product architecture.",
    },
    experience: {
      kicker: "Experience",
      title: "Production systems, testing infrastructure and product engineering",
    },
    skills: {
      kicker: "Technical toolkit",
      title: "Tools I use to ship software",
      copy: "Grouped by where I use them rather than arbitrary proficiency percentages.",
    },
    about: {
      kicker: "About",
      title: "Backend thinking with full-stack range",
      paragraphs: [
        "I’m a B.Tech graduate from NIT Patna and a software engineer focused on backend and distributed systems. I enjoy problems where correctness, scale and product behavior meet: message pipelines, database bottlenecks, payment state, authorization boundaries and algorithm-heavy tooling.",
        "Competitive programming shaped my algorithmic fundamentals; production work taught me that the difficult part is often everything around the happy path — failure recovery, observability, migrations and safe state transitions.",
      ],
    },
    engineering: {
      kicker: "Engineering notes",
      title: "The decisions behind the code",
      copy: "Short explanations of system-design topics I’ve worked with and can discuss deeply.",
    },
  },

  projects: [
    {
      slug: "digisutra",
      number: "01",
      name: "DigiSutra",
      subtitle: "Digital Marketplace & Payment Infrastructure",
      description:
        "A marketplace for downloadable products with authentication, payment verification, internal ledgers, seller payouts, refunds and protected digital delivery.",
      tags: ["Python", "Flask", "PostgreSQL", "Razorpay", "AWS", "Docker"],
      github: "https://github.com/roshanbirla07/DigiSutra",
      accent: "ledger",
      status: "Active build",
      visualFlow: "Order → Payment → Ledger → Access → Payout",
      caseStudy: {
        problem:
          "Digital marketplaces have to solve more than checkout. The platform must keep buyer access, seller earnings, platform fees, refunds and payouts consistent even when provider callbacks arrive late or are retried.",
        solution:
          "DigiSutra keeps an internal source of truth for marketplace state. Provider payments are verified before ledger transitions, seller balances are derived from internal records, and digital access is tied to paid orders rather than a client session.",
        architecture: [
          "React/static client calls a Flask API for identity, catalog and marketplace workflows.",
          "PostgreSQL stores users, products, orders, refunds, payouts, invoices and access records.",
          "Razorpay handles payment collection while the application maintains its own payment and ledger state.",
          "Private S3 stores original assets; presigned uploads and CloudFront delivery separate storage from application traffic.",
        ],
        highlights: [
          "EdDSA-signed bearer authentication with route-level role guards",
          "Idempotent Razorpay webhook handling and explicit payment state validation",
          "Seller pending-balance, payout batch, retry and reconciliation workflows",
          "Refund bookkeeping with hooks to revoke purchased content access",
          "Single-use delivery tokens bound to buyer, asset and order",
          "Seller onboarding and KYC lifecycle before seller privileges are granted",
        ],
        decisions: [
          {
            title: "Internal ledger over provider state",
            copy: "The gateway collects money, but application records remain the source of truth for orders, refunds, seller balances and payouts. This keeps business state auditable and provider-independent.",
          },
          {
            title: "Private object storage",
            copy: "Original files remain private in S3. The API authorizes purchase access, while short-lived delivery credentials and CloudFront handle file delivery without routing large payloads through Flask.",
          },
          {
            title: "Explicit state machines",
            copy: "Payment, payout, seller onboarding and refund transitions are validated centrally so controllers cannot silently create impossible financial states.",
          },
        ],
        next: [
          "Production reconciliation and provider-refund integration",
          "CloudFront signed/private delivery hardening",
          "Operational dashboards, alerts and end-to-end regression coverage",
        ],
      },
    },
    {
      slug: "routeforge",
      number: "02",
      name: "RouteForge",
      subtitle: "C++ Graph Engine & Algorithm Visualizer",
      description:
        "An interactive graph IDE that combines a React editor, Node.js orchestration and a C++17 computation engine for Dijkstra and A* playback.",
      tags: ["C++17", "React", "Node.js", "Express", "A*", "Dijkstra"],
      github: "https://github.com/roshanbirla07/RouteForge",
      accent: "route",
      status: "v0.2",
      visualFlow: "Graph → API → C++ Engine → Events → Playback",
      caseStudy: {
        problem:
          "Algorithm implementations are easy to test with static inputs but difficult to understand visually. RouteForge turns graph execution into an inspectable event stream while keeping computation inside a reusable C++ engine.",
        solution:
          "The browser owns graph editing and playback, Node.js validates and orchestrates requests, and the native C++ binary computes routes and emits visitation, relaxation and final-path events.",
        architecture: [
          "React + React Flow provides interactive graph creation, edge weights and playback controls.",
          "Express validates requests and translates browser graph state into engine inputs.",
          "A C++17 executable contains graph structures and algorithm implementations.",
          "Unique temporary files isolate concurrent engine invocations and are cleaned after execution.",
        ],
        highlights: [
          "Interactive weighted graph editor with click-to-connect and drag interactions",
          "Dijkstra and A* execution through a reusable C++17 engine",
          "Event-driven playback for node visits, edge relaxation and final-path highlighting",
          "Per-request IPC files to prevent concurrent request corruption",
          "Forward/backward playback with UI state restoration",
          "CMake-based native engine with Node.js orchestration",
        ],
        decisions: [
          {
            title: "Keep computation in C++",
            copy: "The frontend visualizes algorithms rather than reimplementing them. A native engine keeps the computation layer portable and leaves room for larger graphs, profiling and eventual WebAssembly compilation.",
          },
          {
            title: "Zero heuristic for graph-general A*",
            copy: "Without trustworthy spatial coordinates, a fabricated heuristic can break optimality. A zero heuristic makes A* equivalent to Dijkstra while preserving the extension point for future coordinate-aware heuristics.",
          },
          {
            title: "Events instead of only a final path",
            copy: "Returning execution events lets the same algorithm output power step-by-step education, debugging and future benchmarking views without coupling the engine to the browser UI.",
          },
        ],
        next: [
          "Add BFS, DFS, Bellman-Ford, MST and graph-analysis algorithms",
          "Move the C++ engine toward WebAssembly or a long-running service",
          "Add algorithm comparison and large-graph benchmarking views",
        ],
      },
    },
    {
      slug: "qna-portal",
      number: "03",
      name: "QnA Portal",
      subtitle: "Role-Based Community Platform",
      description:
        "A full-stack question-and-answer product with authenticated user/admin flows, tags, discussions and moderation-oriented features.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/roshanbirla07/QnA-Portal",
      accent: "community",
      status: "Project",
      visualFlow: "User → API → Content → Moderation",
      caseStudy: {
        problem:
          "Community products need clear ownership and moderation boundaries while keeping content creation and discovery simple for regular users.",
        solution:
          "The project separates authenticated user actions from administrative operations, with backend APIs managing persisted question, answer and moderation state.",
        architecture: [
          "React handles authenticated community workflows and content views.",
          "Node.js and Express expose the application API.",
          "MongoDB stores community and user-oriented data.",
        ],
        highlights: [
          "Authenticated application flows",
          "Question, answer and comment-oriented interaction model",
          "Role-aware user and administrator experiences",
          "Tagging and community content organization",
        ],
        decisions: [
          {
            title: "Server-side authorization",
            copy: "Role-sensitive actions belong behind API authorization checks rather than only hiding controls in the browser.",
          },
          {
            title: "Document-oriented content model",
            copy: "MongoDB fits the evolving community content model and keeps the early product iteration loop straightforward.",
          },
        ],
        next: [
          "Improve repository documentation and automated tests",
          "Add richer search, reputation and moderation workflows",
          "Refresh the UI and deployment pipeline",
        ],
      },
    },
  ],

  experience: [
    {
      company: "Delhivery",
      role: "Full Stack Developer",
      period: "Oct 2025 — Present",
      summary: "Production backend systems for logistics workflows.",
      points: [
        "Worked on migration of legacy asynchronous processing toward Kafka-based producer pipelines.",
        "Worked with PostgreSQL, PgBouncer, Redis, DynamoDB and OpenSearch across production backend flows.",
        "Contributed to containerized services and production infrastructure using Kubernetes/Devtron.",
        "Worked on reliability-oriented fallback and migration initiatives across backend services.",
      ],
      technologies: ["Node.js", "TypeScript", "Kafka", "PostgreSQL", "Redis", "Kubernetes"],
    },
    {
      company: "Mobile Premier League (MPL)",
      role: "Backend Development Intern",
      period: "Feb 2025 — Aug 2025",
      summary: "Replay, integration and load-testing infrastructure for multiplayer games.",
      points: [
        "Built replay workflows that reconstructed production game sessions from ordered CRM and server logs.",
        "Used Node.js, TypeScript, Redis and Kafka for event-driven testing and acknowledgement tracking.",
        "Built load/integration testing flows to make production failures reproducible and reduce manual QA effort.",
        "Worked with GCP logs, Kibana/Elasticsearch and real-time socket event flows.",
      ],
      technologies: ["Node.js", "TypeScript", "Kafka", "Redis", "React", "Kibana"],
    },
  ],

  skillGroups: [
    { title: "Languages", items: ["C++", "TypeScript", "JavaScript", "Python"] },
    { title: "Backend", items: ["Node.js", "Express.js", "Flask", "REST APIs", "Authentication"] },
    { title: "Data", items: ["PostgreSQL", "Redis", "MongoDB", "DynamoDB", "OpenSearch"] },
    { title: "Distributed", items: ["Kafka", "Zookeeper", "PgBouncer", "Event-driven systems"] },
    { title: "Infrastructure", items: ["AWS", "S3", "CloudFront", "Docker", "Kubernetes", "Linux"] },
    { title: "Frontend", items: ["React", "Redux", "HTML", "CSS", "Tailwind"] },
  ],

  principles: [
    {
      title: "Correctness before cleverness",
      copy: "For financial state, authorization and distributed workflows, explicit invariants beat hidden magic.",
    },
    {
      title: "Own the failure path",
      copy: "Retries, fallbacks, timeouts, reconciliation and observability are product features in production systems.",
    },
    {
      title: "Use the simplest boundary that scales",
      copy: "I prefer clear APIs and modular components first, then introduce extra infrastructure when the workload justifies it.",
    },
  ],

  notes: [
    {
      title: "Designing a Payment Ledger",
      copy: "Why payments, refunds and payouts need an internal auditable source of truth instead of a mutable balance field.",
      detail: "Provider events can be delayed, duplicated or fail independently from internal business operations. A ledger records each transition and makes reconciliation possible.",
    },
    {
      title: "Scaling PostgreSQL Connections",
      copy: "How application scaling can overwhelm a database long before CPU becomes the bottleneck.",
      detail: "Connection budgets, PgBouncer pooling, ASG limits and controlled warm-up need to be designed together rather than tuned independently.",
    },
    {
      title: "Building Reliable Kafka Pipelines",
      copy: "Designing producers and consumers around retries, idempotency and failure recovery rather than only message throughput.",
      detail: "A reliable event pipeline treats delivery semantics, consumer state, retry policy and observability as part of the application contract.",
    },
  ],

  contact: {
    eyebrow: "Open to engineering opportunities",
    title: "Let’s build something useful.",
    copy: "Backend systems, distributed workflows, product engineering or a technically interesting problem.",
  },

  footer: {
    copy: "Built to show the engineering, not just the stack.",
  },
};

export default portfolio;
export const {
  profile,
  heroTags,
  stats,
  sections,
  projects,
  experience,
  skillGroups,
  principles,
  notes,
  contact,
  footer,
} = portfolio;
