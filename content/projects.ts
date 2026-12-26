import type { RoleId } from "./profile.ts";

export type DiagramNode = { id: string; label: string; sub?: string; x: number; y: number; note: string };
export type DiagramSpec = { width?: number; height: number; nodes: DiagramNode[]; edges: [string, string][] };

export type Project = {
  slug: string;
  name: string;
  role: RoleId;
  hue: string;
  summary: string;
  overview: string;
  problem: string;
  responsibilities: string[];
  challenges: { challenge: string; solution: string }[];
  stack: { frontend: string[]; backend: string[]; database: string[]; cloud: string[] };
  architecture: string;
  diagram: DiagramSpec;
  results: string[];
  metric?: { value: number; prefix?: string; suffix: string; label: string };
};

/* An empty stack list means the source resume does not name that layer; the UI says so. */
export const projects: Project[] = [
  {
    slug: "real-estate-platform",
    name: "Real estate application",
    role: "infovision",
    hue: "violet",
    summary: "React and .NET enhancements for business-critical workflows, with LLM-assisted flows for support and operations.",
    overview: "An enterprise real estate application whose workflows the business depends on daily. The work spans the React interface, the .NET modules behind it, and new AI-assisted features for internal teams.",
    problem: "Support and operations staff spent significant effort on manual handling, while the product still needed regular enhancements without disrupting live workflows.",
    responsibilities: [
      "Build enhancements across React UI and .NET backend modules.",
      "Integrate LLM-assisted features for support and operations use cases.",
      "Improve API response paths and code quality checks.",
      "Own production incident triage and fixes alongside QA and support.",
    ],
    challenges: [
      { challenge: "Introducing LLM features into workflows people already rely on.", solution: "Focused the AI on assisting support and operations tasks, inside the existing application." },
      { challenge: "Shipping enhancements while keeping production within SLA.", solution: "Paired tighter code quality checks with direct ownership of incident triage, so issues closed faster and sprints became more predictable." },
    ],
    stack: { frontend: ["React"], backend: [".NET", "Web API", "LLM integration"], database: [], cloud: [] },
    architecture: "A React client calls .NET APIs. The AI-assisted flows are shown behind the API, which keeps prompts and model access out of the browser.",
    diagram: {
      height: 260,
      nodes: [
        { id: "ui", label: "React UI", sub: "Client", x: 90, y: 130, note: "Screens for business-critical workflows, plus the surfaces where AI assistance appears." },
        { id: "api", label: ".NET API", sub: "Backend modules", x: 300, y: 130, note: "Owns business rules. Response-path improvements were made at this layer." },
        { id: "ai", label: "AI service", sub: "Prompt + model call", x: 530, y: 60, note: "Builds the prompt and calls the model on the server, returning a suggestion to the workflow." },
        { id: "data", label: "Data store", sub: "Application data", x: 530, y: 200, note: "Application records read and written by the backend modules." },
        { id: "ops", label: "Support & ops", sub: "Internal users", x: 710, y: 60, note: "The teams whose manual handling effort the AI-assisted features reduce." },
      ],
      edges: [["ui", "api"], ["api", "ai"], ["api", "data"], ["ai", "ops"]],
    },
    results: [
      "Manual handling effort reduced by an estimated 20% for support and operations use cases.",
      "More predictable sprint releases and faster issue closure.",
    ],
    metric: { value: 20, prefix: "~", suffix: "%", label: "estimated reduction in manual handling effort" },
  },
  {
    slug: "survey-marketplace",
    name: "Consumer survey marketplace",
    role: "borderless",
    hue: "cyan",
    summary: "Scalable APIs and Azure serverless services for high-volume survey data collection and processing.",
    overview: "A marketplace platform for consumer surveys, built to collect and process responses at high volume and pass them on to downstream systems.",
    problem: "High-volume data collection needs a backend that scales with demand and hands reliable data to the systems that depend on it.",
    responsibilities: [
      "Build scalable APIs and backend services with .NET Core on Azure serverless.",
      "Design Azure Functions that automate processes and integrate external services.",
      "Deliver Angular and ASP.NET MVC features, with supporting Node.js services.",
      "Support containerized deployments with Docker and Kubernetes.",
    ],
    challenges: [
      { challenge: "Absorbing high-volume survey traffic.", solution: "Built processing on Azure serverless, which scales out with incoming work, with Cosmos DB for large-scale survey data." },
      { challenge: "Keeping downstream systems supplied with reliable data.", solution: "Implemented dedicated backend services and integration flows, improving processing reliability." },
      { challenge: "Making releases smoother across many services.", solution: "Supported container-based deployments so services shipped in a consistent way." },
    ],
    stack: { frontend: ["Angular", "ASP.NET MVC"], backend: [".NET Core", "Azure Functions", "Node.js", "Microservices"], database: ["Cosmos DB", "MySQL"], cloud: ["Azure Serverless", "Docker", "Kubernetes"] },
    architecture: "Web clients call .NET Core APIs. Azure Functions handle processing and integration work, persisting to Cosmos DB and MySQL and feeding downstream systems.",
    diagram: {
      height: 280,
      nodes: [
        { id: "ui", label: "Angular app", sub: "Web client", x: 90, y: 140, note: "User-facing marketplace features built in Angular, alongside ASP.NET MVC." },
        { id: "api", label: ".NET Core APIs", sub: "Microservices", x: 280, y: 140, note: "Stateless REST services that validate and accept survey traffic." },
        { id: "fn", label: "Azure Functions", sub: "Serverless", x: 490, y: 60, note: "Automates business processes and integrates external services, scaling with demand." },
        { id: "cosmos", label: "Cosmos DB", sub: "Survey data", x: 490, y: 220, note: "Stores large-scale survey processing data." },
        { id: "down", label: "Downstream", sub: "Integrations", x: 700, y: 60, note: "Systems that consume processed results; reliability here was a direct goal." },
        { id: "mysql", label: "MySQL", sub: "Relational data", x: 700, y: 220, note: "Relational store used alongside Cosmos DB." },
      ],
      edges: [["ui", "api"], ["api", "fn"], ["api", "cosmos"], ["fn", "cosmos"], ["fn", "down"], ["fn", "mysql"]],
    },
    results: ["Improved processing reliability for downstream systems.", "Streamlined release execution through containerized deployments."],
  },
  {
    slug: "smartsight",
    name: "SmartSight platform",
    role: "experis",
    hue: "blue",
    summary: "AI/ML-enabled features for emotion detection and facial recognition, with operational reporting.",
    overview: "A platform with AI/ML capabilities for emotion detection and facial recognition scenarios, backed by operational and business reporting.",
    problem: "Model output is only useful to a business when it is built into the application and visible in reports stakeholders can act on.",
    responsibilities: [
      "Develop features end to end and manage defects.",
      "Implement AI/ML capabilities for emotion detection and facial recognition.",
      "Build Web API modules in C# and ASP.NET over several data stores.",
      "Create Crystal Reports for operational and business stakeholders.",
    ],
    challenges: [
      { challenge: "Bringing AI/ML capabilities into a line-of-business .NET platform.", solution: "Delivered them as application features within the platform, alongside its ASP.NET and Web API modules." },
      { challenge: "Working across three different data stores.", solution: "Built modules against SQL Server, MongoDB and MySQL as each part of the platform required." },
    ],
    stack: { frontend: ["JavaScript", "Bootstrap"], backend: ["ASP.NET", "C#", ".NET Web API", "AI/ML features"], database: ["SQL Server", "MongoDB", "MySQL"], cloud: [] },
    architecture: "A Bootstrap front end calls .NET Web APIs, which connect the AI/ML capabilities, the data stores and the reporting layer.",
    diagram: {
      height: 280,
      nodes: [
        { id: "ui", label: "Web client", sub: "JS + Bootstrap", x: 90, y: 140, note: "Browser interface for the platform's modules." },
        { id: "api", label: ".NET Web API", sub: "C# / ASP.NET", x: 290, y: 140, note: "Coordinates feature logic, AI/ML calls and data access." },
        { id: "ml", label: "AI/ML features", sub: "Emotion + face", x: 510, y: 60, note: "Emotion detection and facial recognition scenarios." },
        { id: "db", label: "Data stores", sub: "SQL, Mongo, MySQL", x: 510, y: 220, note: "SQL Server, MongoDB and MySQL based modules." },
        { id: "rep", label: "Crystal Reports", sub: "Stakeholders", x: 710, y: 220, note: "Operational and business reports for stakeholder visibility." },
      ],
      edges: [["ui", "api"], ["api", "ml"], ["api", "db"], ["db", "rep"]],
    },
    results: ["AI/ML features delivered for emotion detection and facial recognition scenarios.", "Improved stakeholder visibility through operational and business reports."],
  },
  {
    slug: "e-commerce-platform",
    name: "E-commerce workflows",
    role: "maxis",
    hue: "indigo",
    summary: "Shopping, payment and order processing features in ASP.NET MVC and SQL Server.",
    overview: "Core features for an e-commerce application, from the shopping flow through payment to order processing.",
    problem: "An online store depends on a stable shopping flow and a checkout that responds quickly and completes reliably.",
    responsibilities: [
      "Develop core e-commerce features full stack.",
      "Integrate secure payment gateways and third-party REST APIs.",
      "Build with reusable component patterns.",
      "Optimize SQL queries and application performance paths.",
    ],
    challenges: [
      { challenge: "Connecting checkout to external payment and order services.", solution: "Integrated secure payment gateways and third-party REST APIs for order and transaction processing." },
      { challenge: "Response time on data-heavy pages and checkout.", solution: "Optimized SQL queries and the application paths around them." },
    ],
    stack: { frontend: ["ASP.NET MVC"], backend: ["C#", "REST integrations"], database: ["SQL Server"], cloud: [] },
    architecture: "An ASP.NET MVC application over SQL Server, with payment gateways and partner services integrated through their APIs.",
    diagram: {
      height: 260,
      nodes: [
        { id: "ui", label: "Storefront", sub: "MVC views", x: 90, y: 130, note: "Shopping flow built from reusable components." },
        { id: "app", label: "ASP.NET MVC", sub: "Order logic", x: 310, y: 130, note: "Cart, order and transaction logic." },
        { id: "pay", label: "Payment gateway", sub: "External", x: 560, y: 60, note: "Secure third-party payment processing." },
        { id: "sql", label: "SQL Server", sub: "Orders + catalogue", x: 560, y: 200, note: "Query optimization here improved response time and checkout reliability." },
      ],
      edges: [["ui", "app"], ["app", "pay"], ["app", "sql"]],
    },
    results: ["Improved shopping flow stability and UX continuity.", "Better response time and checkout reliability."],
  },
];
