/**
 * Single source of truth for the website AND the generated resume files.
 * After editing, run `npm run resume` to regenerate the PDF and DOCX.
 */

export const profile = {
  name: "Aravindaswamy Arumugam",
  shortName: "Aravindaswamy A.",
  title: "Senior Full-Stack .NET Engineer",
  focus: ["React", "Azure", "AI Integration"],
  tagline:
    "Building scalable backend systems, modern frontend experiences and intelligent AI-powered applications.",
  email: "aaravindeveloper@gmail.com",
  phone: "+91 9489662143",
  location: "Bangalore, India",
  linkedin: "https://www.linkedin.com/in/aravindaswamy-arumugam-a17a45258",
  github: "https://github.com/Aravdeveloper",
  source: "https://github.com/Aravdeveloper/Personal_Info",
  resumePdf: "/Aravindaswamy_Arumugam_Resume.pdf",
  resumeDocx: "/Aravindaswamy_Arumugam_Resume.docx",
  careerStart: 2020,
  summary:
    "Senior full-stack .NET engineer with 6+ years of experience delivering enterprise web applications in C#, ASP.NET Core, React and Angular. Builds Web APIs, microservices and Azure serverless backends over SQL Server, Cosmos DB and MySQL, and integrates LLM-assisted features into business workflows. Works across the full lifecycle, from feature design and performance tuning to production incident triage under SLA.",
};

export type RoleId = "maxis" | "experis" | "borderless" | "ltim" | "infovision";

export type Role = {
  id: RoleId;
  title: string;
  company: string;
  short: string;
  location: string;
  start: string;
  end: string;
  stack: string[];
  bullets: string[];
};

/** Newest first. Titles, employers and dates are taken from the original resume. */
export const roles: Role[] = [
  {
    id: "infovision",
    title: "Technical Specialist",
    company: "Info Vision Pvt Ltd",
    short: "Info Vision",
    location: "Bangalore",
    start: "Aug 2025",
    end: "Present",
    stack: ["React", ".NET", "Web API", "LLM integration"],
    bullets: [
      "Enhance a real estate application across React UI and .NET backend modules that support business-critical workflows.",
      "Integrated LLM-assisted features for support and operations teams, reducing manual handling effort by an estimated 20%.",
      "Improved API response paths and code quality checks, making sprint releases more predictable and issue closure faster.",
      "Own production incident triage and fixes, working with QA and support to keep delivery within SLA.",
    ],
  },
  {
    id: "ltim",
    title: "Senior Software Engineer",
    company: "LTIMindtree Pvt Ltd",
    short: "LTIMindtree",
    location: "Bangalore",
    start: "May 2025",
    end: "Aug 2025",
    stack: ["Performance tuning", "Production support"],
    bullets: [
      "Delivered maintenance, enhancements and performance tuning for enterprise modules in a high-availability environment.",
      "Diagnosed production issues and resolved critical defects to improve uptime and customer experience.",
      "Prioritized the defect backlog with QA and support teams and closed tickets within agreed SLA timelines.",
    ],
  },
  {
    id: "borderless",
    title: "Software Engineer",
    company: "Borderless Access Pvt Ltd",
    short: "Borderless Access",
    location: "Bangalore",
    start: "Jul 2023",
    end: "May 2025",
    stack: [".NET Core", "Azure Functions", "Angular", "Node.js", "Cosmos DB", "MySQL", "Docker", "Kubernetes"],
    bullets: [
      "Built and enhanced a consumer survey marketplace platform supporting high-volume data collection.",
      "Designed Azure Functions that automate business processes and integrate with external services.",
      "Developed RESTful .NET Core APIs and microservices with Cosmos DB and MySQL, improving processing reliability for downstream systems.",
      "Delivered user-facing features in Angular and ASP.NET MVC, with supporting services in Node.js.",
      "Supported containerized deployments with Docker and Kubernetes to streamline releases.",
    ],
  },
  {
    id: "experis",
    title: "Software Engineer",
    company: "Experis Pvt Ltd",
    short: "Experis",
    location: "Bangalore",
    start: "Nov 2022",
    end: "Jul 2023",
    stack: ["ASP.NET", "C#", "Web API", "SQL Server", "MongoDB", "MySQL", "Crystal Reports"],
    bullets: [
      "Delivered end-to-end features and managed defects for the SmartSight platform using ASP.NET, C# and .NET Web API.",
      "Implemented AI/ML capabilities for emotion detection and facial recognition scenarios.",
      "Worked across SQL Server, MongoDB and MySQL data stores, with JavaScript and Bootstrap front ends.",
      "Built operational and business reports in Crystal Reports for stakeholders.",
    ],
  },
  {
    id: "maxis",
    title: "Associate Software Engineer",
    company: "Maxis Software Pvt Ltd",
    short: "Maxis Software",
    location: "Hyderabad",
    start: "Feb 2020",
    end: "Nov 2022",
    stack: ["ASP.NET MVC", "C#", "SQL Server", "REST APIs", "Payment gateways"],
    bullets: [
      "Developed core e-commerce features in ASP.NET MVC and SQL Server using reusable component patterns.",
      "Integrated secure payment gateways and third-party REST APIs for order and transaction processing.",
      "Optimized SQL queries and application performance paths to improve response time and checkout reliability.",
    ],
  },
];

/** Resume skills. Everything outside `additional` appears in the original resume or portfolio. */
export const resumeSkills: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["C#", ".NET Core", "ASP.NET Core Web API", "ASP.NET MVC", "Entity Framework Core", "LINQ", "REST APIs", "Microservices", "Node.js"] },
  { group: "Frontend", items: ["React", "Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap", "jQuery", "Kendo UI"] },
  { group: "Database", items: ["Microsoft SQL Server", "Query optimization", "Azure Cosmos DB", "MySQL", "MongoDB", "SSRS", "Crystal Reports"] },
  { group: "Cloud & DevOps", items: ["Microsoft Azure", "Azure Functions", "App Services", "Key Vault", "Azure DevOps", "Docker", "Kubernetes", "Git"] },
  { group: "AI", items: ["LLM integration", "Prompt engineering", "AI feature prototyping", "Cursor"] },
  { group: "Workflow & tools", items: ["Camunda", "Jira", "Redmine", "Bitbucket", "Visual Studio"] },
];

/** Listed by Aravindaswamy but not tied to a role in the source resume, so labelled separately. */
export const additionalSkills = [
  ".NET 8/10", "Clean Architecture", "Repository and Unit of Work patterns", "Dependency injection",
  "RabbitMQ", "Worker Services", "Event-driven architecture", "Application Insights", "Azure Monitor",
  "Distributed tracing", "CI/CD", "Stored procedures", "Indexing", "GitHub Copilot",
];

export const education = [
  { award: "B.E. Electrical & Electronics", school: "Hindusthan College, Coimbatore", year: "2019", result: "CGPA 6.0" },
  { award: "HSC", school: "Indian Matric Hr Sec School", year: "2015", result: "78%" },
  { award: "SSLC", school: "Dewan Mohammed Matric School", year: "2013", result: "75%" },
];
