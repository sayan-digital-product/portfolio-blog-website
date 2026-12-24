// Keep this copy and scripts/resume/resume.html (the PDF source) in step.

export const profile = {
  name: "Sayan Banerjee",
  url: "https://sayanbanerjee.in",
  // Search results show about 60 characters of the title and 155 of the description.
  seoTitle: "Sayan Banerjee | Technology & Architecture Leader, Pune",
  seoDescription:
    "Sayan Banerjee, technology and architecture leader in Pune: 15 years in fintech and banking, enterprise architecture, modernisation and generative AI.",
  title: "Technology & Architecture Leader",
  focus: "Modernisation & Generative AI",
  role: "Software Architect Lead",
  company: "FIS",
  location: "Pune, India",
  email: "sayan.official87@gmail.com",
  linkedin: "https://www.linkedin.com/in/sayan-banerjee-0007",
  resume: "/Sayan_Banerjee_Resume.pdf",
  photo: "/sayan-banerjee.png",
  blog: "https://banerjeespeaks.com",
  summary:
    "15 years in fintech, banking and enterprise technology, providing solution architecture and technical direction across applications and products.",
  about:
    "I connect architecture strategy, AI adoption and engineering capability, so that modernisation is consistent, practical and something teams can grow with.",
};

export const stats = [
  { value: "15", label: "Years in enterprise technology" },
  { value: "10–25", label: "Professionals in project teams I have led" },
  { value: "2", label: "Enterprise GenAI initiatives contributed to, from architecture to product strategy" },
  { value: "4", label: "Industries: banking, fintech, HR tech, energy" },
];

export const leadership = [
  {
    name: "Architecture strategy",
    summary: "Solution architecture and technical direction across multiple applications and products.",
    items: ["Enterprise architecture", "Modernisation", "Technology evaluation", "Architecture governance"],
  },
  {
    name: "AI adoption",
    summary: "Generative AI in software delivery and business documentation, from architecture to product strategy.",
    items: ["LLM applications", "RAG", "Agentic workflows", "Product strategy contribution"],
  },
  {
    name: "Engineering capability",
    summary: "Centre of Excellence initiatives and engineering enablement, and mentoring several people through technology upskilling.",
    items: ["Mentoring", "Technology upskilling", "Engineering practices", "Reusable capabilities"],
  },
  {
    name: "Delivery & stakeholders",
    summary: "Led project teams of 10–25 in previous roles, working with product, engineering, business and client stakeholders.",
    items: ["Project team leadership", "Stakeholder alignment", "Scope & estimation", "Budget planning contribution"],
  },
];

export const initiatives = [
  {
    title: "Modernisation & CoE enablement",
    category: "Centre of Excellence",
    summary:
      "Participation in multiple modernisation programmes and enterprise-wide Centre of Excellence initiatives.",
    contribution: "Participated in multiple modernisation programmes, supporting architecture decisions and technology evolution.",
    tags: ["Architecture consistency", "Engineering practices", "Reusable capabilities"],
    flow: [
      { label: "Starting point", items: ["Multiple applications", "Multiple products"] },
      { label: "CoE", items: ["Architecture practices", "Engineering enablement"] },
      { label: "Aims", items: ["Scalability", "Maintainability", "Consistency"] },
    ],
    colors: ["#34D399", "#60A5FA"],
  },
  {
    title: "AI-led software delivery",
    category: "Generative AI for software delivery",
    summary:
      "An enterprise AI initiative applying agentic development to software delivery, grounded in organisational knowledge and context.",
    contribution: "Contributed across architecture, implementation and product strategy.",
    tags: ["Knowledge management", "RAG", "LLM integration", "Agentic workflows", "Quality evaluation"],
    flow: [
      { label: "Inputs", items: ["Enterprise knowledge", "Contextual information"] },
      { label: "Orchestration", items: ["Generate", "Refine", "Research"] },
      { label: "Outputs", items: ["Planning artefacts", "Quality artefacts"] },
    ],
    colors: ["#8B5CF6", "#22D3EE"],
  },
  {
    title: "Knowledge-driven documentation",
    category: "Business & technology documentation",
    summary:
      "Generative AI for knowledge-intensive documentation, turning structured inputs and enterprise context into contextual documents.",
    contribution: "Contributed across architecture, implementation and product strategy.",
    tags: ["Generative AI", "Enterprise context", "Document workflows"],
    flow: [
      { label: "Inputs", items: ["Structured inputs", "Enterprise context"] },
      { label: "Generation", items: ["LLM-based drafting"] },
      { label: "Outputs", items: ["Business documents", "Technical documents"] },
    ],
    colors: ["#F472B6", "#FB923C"],
  },
];

export const experience = [
  {
    company: "FIS",
    fullName: "Fidelity National Information Services",
    period: "Oct 2021 – Present",
    role: "Software Architect Lead, Frontend & Generative AI (Centre of Excellence)",
    points: [
      "Provided solution architecture and technical direction for scalability, maintainability, technology consistency and enterprise architecture objectives.",
      "Contributed to multiple enterprise modernisation programmes across applications and products.",
      "Evaluated technology options with product, engineering and business stakeholders and translated requirements into end-to-end solutions.",
      "Contributed across architecture, implementation and product strategy for Generative AI initiatives in software delivery and documentation.",
      "Worked on knowledge-driven AI (RAG, LLM integration, agentic workflows) and explored LangGraph-based orchestration.",
      "Contributed to enterprise-wide CoE initiatives spanning architecture practices, engineering enablement and reusable capabilities.",
    ],
  },
  {
    company: "Primesoft IP Solutions",
    period: "Nov 2018 – Oct 2021",
    role: "UI Architect",
    points: [
      "Led large cross-functional project teams across multiple products.",
      "Defined fit-for-purpose architectures, including development processes, deployment approaches and hosting strategies.",
      "Worked with product managers and business stakeholders on solution definition, planning, scope and estimation.",
      "Supported production lifecycles with DevOps practices and contributed to non-functional requirements and quality standards.",
    ],
  },
  {
    company: "Spire Technologies",
    period: "Feb 2017 – Sep 2018",
    role: "UI Lead",
    points: [
      "Led an 8–10 member team delivering an HR technology product, owning frontend architecture from requirements through delivery.",
      "Took on Product Manager responsibilities for about two months for a US client.",
    ],
  },
  {
    company: "Mphasis",
    period: "Feb 2015 – Feb 2017",
    role: "Senior UI Developer",
    points: [
      "Built a Web SDK, portal and reusable security and branding components for energy-sector and internal applications.",
    ],
  },
  {
    company: "Tata Consultancy Services",
    period: "Dec 2011 – Feb 2015",
    role: "System Engineer",
    points: [
      "Implemented TCS BaNCS interface capabilities for more than 50 banking clients and led a four-member team.",
    ],
  },
];

export const stack = [
  { name: "AI & data", items: ["LLMs", "RAG", "LangGraph", "Agentic workflows", "Vector databases"] },
  { name: "Architecture & cloud", items: ["Azure", "Micro frontends", "Modular architecture", "DevOps", "GitOps workflows", "Helm charts", "Harness.io"] },
  { name: "Engineering", items: ["Python", "Node.js", "Spring Boot", "React", "Angular", "TypeScript"] },
  { name: "Enterprise practices", items: ["Architecture governance", "OAuth2 / OIDC", "NFRs", "Agile / SAFe"] },
];

export const marquee = [
  "Technology Strategy", "Enterprise Architecture", "AI Transformation", "Agentic Development", "Modernisation",
  "Engineering Leadership", "Mentoring", "Centre of Excellence", "Product Strategy", "FinTech & Banking",
];

export const education = {
  degree: "B.Tech / B.E.",
  school: "West Bengal University of Technology",
  year: "2011",
};

export const languages = ["English", "Hindi"];

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
  /** Optional official badge, shown unaltered. `src` is in /public; `alt` is the text printed on it. */
  badge?: { src: string; alt: string };
};

// Source: the LinkedIn profile. LinkedIn Learning certificates are intentionally left out.
// Add new ones at the top of a group once earned.
export const certifications: { group: string; items: Certification[] }[] = [
  {
    group: "FinOps",
    items: [
      {
        name: "FinOps Trained: AI Value L1",
        issuer: "The Linux Foundation",
        date: "Dec 2026",
        url: "https://www.credly.com/badges/1abf0a73-2a44-4598-a312-295cdfba66b2",
        badge: { src: "/badges/finops-ai-value-l1.webp", alt: "FinOps Trained, AI Value L1 badge" },
      },
    ],
  },
  {
    group: "DeepLearning.AI",
    items: [
      { name: "Knowledge Graphs for RAG", issuer: "DeepLearning.AI", date: "Aug 2026", url: "https://learn.deeplearning.ai/accomplishments/745d29e4-f872-447f-9f23-933e1d64b0cd" },
      { name: "MCP: Build Rich-Context AI Apps with Anthropic", issuer: "DeepLearning.AI", date: "Mar 2026", url: "https://learn.deeplearning.ai/accomplishments/b5948f8a-3e96-441e-8d2a-18eafc193f39" },
      { name: "AI Agents in LangGraph", issuer: "DeepLearning.AI", date: "Dec 2025", url: "https://learn.deeplearning.ai/accomplishments/f4d2f7cd-4020-4452-93d0-8c4254a32e25" },
      { name: "Generative AI with Large Language Models", issuer: "DeepLearning.AI", date: "Dec 2024", url: "https://www.coursera.org/account/accomplishments/verify/VG045WYKT2C7" },
    ],
  },
  {
    group: "AI & agents",
    items: [
      { name: "Fundamentals of AI Agents Using RAG and LangChain", issuer: "IBM", date: "Jun 2025", url: "https://www.coursera.org/account/accomplishments/verify/840BP1SLNZ11" },
      { name: "Learn AI Agents", issuer: "Scrimba", date: "Jun 2025", url: "https://coursera.org/share/4cd889be8862bd826bb1a6873f283601" },
      { name: "Enterprise Design Thinking: Team Essentials for AI", issuer: "IBM", date: "Feb 2024", url: "https://www.credly.com/badges/69af319c-b538-4ea8-accc-e0074e2b2a23" },
    ],
  },
  {
    group: "Strategy, design & agility",
    items: [
      { name: "Enterprise Design Thinking Practitioner", issuer: "IBM", date: "Feb 2024", url: "https://www.credly.com/badges/9eed3615-942d-4dbe-a349-58124896f147" },
      { name: "Design for the 21st Century with Don Norman", issuer: "Interaction Design Foundation", date: "Oct 2021", url: "https://www.interaction-design.org/sayan-banerjee-2/certificate/course/fb493aa9-238c-4121-a5fb-8cb2e331534a" },
      { name: "SAFe Agile (4.0)", issuer: "Scaled Agile", date: "Jul 2016" },
    ],
  },
];

// Mirrors the .claude workflow of the story-studio project.
export const agenticDevelopment = {
  summary:
    "An agentic SDLC built around Claude Code and applied to a full-stack product build: 11 role agents, 11 skills and 11 phase commands. Agents do the work; people own intent, approvals, merges and deployments.",
  phases: [
    { name: "Intake", work: "An idea becomes a well-formed feature request." },
    { name: "Requirements", work: "A product analyst agent drafts the PRD, acceptance criteria and NFRs.", gate: "PRD approval" },
    { name: "Prototype", work: "A UX agent builds a clickable prototype for UI work.", gate: "Prototype approval" },
    { name: "Design", work: "Architect and security agents produce the spec, API contract and decision records.", gate: "Design approval" },
    { name: "Build", work: "Engineering agents build test-first; test, code review and security agents check each change in parallel.", gate: "Human review and merge" },
    { name: "Verify", work: "Acceptance criteria are traced to tests, including end-to-end runs.", gate: "QA approval" },
    { name: "Release", work: "A release agent prepares notes and a readiness checklist.", gate: "Release published by a person" },
    { name: "Deploy", work: "GitHub Actions and Helm promote to Kubernetes, with GO / NO-GO checks.", gate: "Environment approval" },
    { name: "Deliver", work: "Docs are updated and lessons feed back into the agents' instructions.", gate: "Issue closed by a person" },
  ],
  guardrails: ["Agent instructions", "Scoped permissions", "Blocking hooks", "Branch protection", "Environment approvals"],
};

// Short summaries of views published on LinkedIn.
export const perspectives = [
  {
    topic: "AI economics",
    title: "AI needs ROI discipline",
    summary: "Phase investment as crawl, walk, run: validate the use case, prove value in a business process, then scale with continuous cost optimisation.",
  },
  {
    topic: "Engineering culture",
    title: "Keep technical depth alive",
    summary: "AI is a strong assistant, not a substitute for engineering judgment. Humans stay accountable for verification, architecture and security.",
  },
  {
    topic: "Design systems",
    title: "Measuring Design System ROI in the AI Era",
    summary: "An article on the value of design systems as design and development work more closely.",
    url: "https://www.linkedin.com/pulse/measuring-design-system-roi-ai-era-sayan-banerjee-hbiec",
  },
];
