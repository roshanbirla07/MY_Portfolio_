export const profile = {
  name: "Roshan Birla",
  role: "Backend / Full-Stack Software Engineer",
  headline: "Building scalable systems that solve real problems.",
  summary:
    "I build reliable backend systems, distributed workflows and full-stack products with a focus on clean architecture, performance and real-world impact.",
  location: "India",
  github: "https://github.com/roshanbirla07",
  linkedin: "https://www.linkedin.com/",
  email: "mailto:roshanbirla07@gmail.com",
};

export const stats = [
  { value: "1000+", label: "DSA Problems Solved" },
  { value: "Knight", label: "LeetCode · 1900+" },
  { value: "4★", label: "CodeChef · 1800+" },
  { value: "Pupil", label: "Codeforces" },
];

export const projects = [
  {
    number: "01",
    name: "DigiSutra",
    subtitle: "Digital Marketplace & Payment Infrastructure",
    description:
      "A marketplace for creators to sell digital products with secure payment, refund, settlement and delivery workflows.",
    tags: ["Flask", "PostgreSQL", "AWS", "Docker"],
    github: "https://github.com/roshanbirla07/DigiSutra",
    accent: "ledger",
  },
  {
    number: "02",
    name: "RouteForge",
    subtitle: "Pathfinding & Route Optimization Engine",
    description:
      "A route-planning project centered on graph search and A* pathfinding, designed to make algorithmic decisions visible and easy to inspect.",
    tags: ["C++", "JavaScript", "A* Search", "Graphs"],
    github: "https://github.com/roshanbirla07/RouteForge",
    accent: "route",
  },
];

export const experience = [
  {
    company: "Delhivery",
    role: "Full Stack Developer",
    period: "Oct 2025 — Present",
    points: [
      "Worked on production backend systems and asynchronous Kafka-based workflows.",
      "Worked with PostgreSQL, PgBouncer, Redis, Kubernetes and service reliability concerns.",
      "Contributed to backend platform and migration initiatives across production services.",
    ],
  },
  {
    company: "Mobile Premier League (MPL)",
    role: "Backend Development Intern",
    period: "Feb 2025 — Aug 2025",
    points: [
      "Built replay and testing workflows for real-time multiplayer game systems.",
      "Used Node.js, TypeScript, Redis and Kafka for event-driven testing flows.",
      "Helped make production issues reproducible through log-driven replay tooling.",
    ],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["C++", "TypeScript", "JavaScript", "Python"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Flask", "REST APIs"] },
  { title: "Data", items: ["PostgreSQL", "Redis", "MongoDB", "DynamoDB", "Elasticsearch"] },
  { title: "Distributed", items: ["Kafka", "Zookeeper", "PgBouncer"] },
  { title: "Infrastructure", items: ["AWS", "Docker", "Kubernetes", "Linux"] },
  { title: "Frontend", items: ["React", "Redux", "HTML", "CSS"] },
];

export const notes = [
  {
    title: "Designing a Payment Ledger",
    copy: "How immutable financial entries simplify payments, refunds, seller balances and payouts.",
  },
  {
    title: "Scaling PostgreSQL Connections",
    copy: "Connection pooling, database limits and why PgBouncer matters when application fleets scale.",
  },
  {
    title: "Building Reliable Kafka Pipelines",
    copy: "Producers, consumers, retries and the trade-offs behind dependable asynchronous workflows.",
  },
];
