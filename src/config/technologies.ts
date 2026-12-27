// Capability-based toolkit: core stacks, production delivery, engineering and AI.
export const technologyGroups = [
  {
    id: 'backend', title: 'Backend', color: '#b5a1ff', subtitle: 'Core stack: .NET & C#',
    technologies: [
      {
        name: '.NET & C#', mark: '.NET',
        description: 'Building and maintaining .NET services that power customer onboarding, activation workflows, and internal product capabilities.',
        traits: ['C#', 'ASP.NET Core', 'Modern .NET', 'Dependency injection'],
      },
      {
        name: 'API & service design', mark: 'API',
        description: 'Designing maintainable REST contracts and service boundaries for product workflows that integrate with distributed backend systems.',
        traits: ['REST APIs', 'Microservices', 'Service integration', 'System design'],
      },
      {
        name: 'Background processing', mark: 'JOB',
        description: 'Consolidating and operating asynchronous workloads in shared Hangfire infrastructure, with centralized execution and monitoring.',
        traits: ['Hangfire', 'Background jobs', 'Job scheduling', 'Shared monitoring'],
      },
    ],
  },
  {
    id: 'frontend', title: 'Frontend', color: '#70d6ff', subtitle: 'Core stack: React & TypeScript',
    technologies: [
      {
        name: 'React & TypeScript', mark: 'REACT',
        description: 'Building customer-facing React and TypeScript applications, including multi-step onboarding, registration, and channel activation experiences.',
        traits: ['React', 'TypeScript', 'JavaScript (ESNext)', 'Reusable components'],
      },
      {
        name: 'Frontend architecture', mark: 'UI',
        description: 'Managing application state and shared components for complex workflows, with a focus on predictable behavior and maintainable interfaces.',
        traits: ['Zustand', 'Redux', 'Component architecture', 'HTML & CSS'],
      },
      {
        name: 'JavaScript ecosystem', mark: 'JS',
        description: 'Working across Angular, browser APIs, and modern JavaScript tooling where existing applications or product requirements call for them.',
        traits: ['Angular', 'WXT', 'Browser extension APIs', 'Vite'],
      },
    ],
  },
  {
    id: 'data', title: 'Data & persistence', color: '#f5bc7b', subtitle: 'Relational systems',
    technologies: [
      {
        name: 'PostgreSQL', mark: 'PG',
        description: 'Developing relational persistence layers and database logic that support application workflows and consistent data access.',
        traits: ['PostgreSQL', 'PL/pgSQL', 'SQL', 'Relational modeling'],
      },
      {
        name: 'Microsoft SQL Server', mark: 'MSSQL',
        description: 'Working with enterprise relational databases, T-SQL, and application queries across .NET-backed systems.',
        traits: ['Microsoft SQL Server', 'T-SQL', 'Stored procedures', 'Query development'],
      },
      {
        name: '.NET data access', mark: 'DLA',
        description: 'Choosing appropriate data-access abstractions for maintainability, explicit query control, and application requirements.',
        traits: ['Dapper', 'Entity Framework Core', 'SQL queries', 'Data access patterns'],
      },
    ],
  },
  {
    id: 'infrastructure', title: 'Infrastructure & operations', color: '#80e7ba', subtitle: 'Production systems',
    technologies: [
      {
        name: 'Linux & server infrastructure', mark: 'SRV',
        description: 'Working with server infrastructure and Linux environments, complemented by hands-on self-hosted infrastructure and virtualization.',
        traits: ['Linux', 'Servers', 'Proxmox', 'Self-hosting & networking'],
      },
      {
        name: 'Docker & environments', mark: 'DKR',
        description: 'Containerizing application dependencies and building repeatable development and runtime environments.',
        traits: ['Docker', 'Docker Compose', 'Containerized applications', 'Environment configuration'],
      },
      {
        name: 'Observability & support', mark: 'OBS',
        description: 'Monitoring application health, investigating production issues, and participating in a recurring support rotation to maintain service reliability.',
        traits: ['Observability', 'Monitoring & logging', 'Incident triage', 'Biweekly on-call rotation'],
      },
    ],
  },
  {
    id: 'delivery', title: 'Delivery & security', color: '#82a8ff', subtitle: 'Safe releases at scale',
    technologies: [
      {
        name: 'CI/CD & version control', mark: 'CI/CD',
        description: 'Working with automated build and deployment pipelines, ensuring changes move through repeatable review and delivery workflows.',
        traits: ['Jenkins', 'Bitbucket & Git', 'GitHub Actions', 'Build and release pipelines'],
      },
      {
        name: 'Multi-data-center deployments', mark: '10+ DC',
        description: 'Coordinating application delivery across 10+ data centers, evaluating release readiness, verifying deployments, and responding to production issues.',
        traits: ['10+ data centers', 'Safe application rollout', 'Deployment verification', 'Release coordination'],
      },
      {
        name: 'Code quality & security', mark: 'SEC',
        description: 'Integrating automated quality and security checks into engineering workflows to identify maintainability problems and dependency risks before release.',
        traits: ['SonarQube', 'Snyk', 'Static code analysis', 'Dependency vulnerability checks'],
      },
    ],
  },
  {
    id: 'engineering', title: 'Engineering practices', color: '#eea6c8', subtitle: 'Ownership, quality & teamwork',
    technologies: [
      {
        name: 'Technical design & ownership', mark: 'DES',
        description: 'Taking features from requirements and technical design through implementation, release, and operational support; documenting architecture and trade-offs.',
        traits: ['End-to-end ownership', 'System design', 'C4 diagrams', 'Technical documentation'],
      },
      {
        name: 'Testing & code review', mark: 'QA',
        description: 'Building confidence in changes through maintainable tests, constructive review, and collaborative technical walkthroughs.',
        traits: ['xUnit', 'Playwright', 'Unit & integration testing', 'Pull-request reviews'],
      },
      {
        name: 'Agile delivery & collaboration', mark: 'TEAM',
        description: 'Aligning scope, priorities, and delivery forecasts with cross-functional teams, participating in agile ceremonies, and mentoring teammates.',
        traits: ['Sprint planning', 'Sprint reviews', 'Retrospectives', 'Developer syncs & mentoring'],
      },
    ],
  },
  {
    id: 'ai', title: 'AI-assisted engineering', color: '#c4e68b', subtitle: 'Agentic workflows & local models',
    technologies: [
      {
        name: 'AI development tools', mark: 'AI',
        description: 'Using AI coding assistants for technical exploration, implementation, refactoring, and review while independently validating their output.',
        traits: ['OpenAI Codex', 'Claude', 'AI-assisted debugging', 'Code verification'],
      },
      {
        name: 'Agent workflows & skills', mark: 'AGENT',
        description: 'Building repeatable AI-assisted engineering workflows using project context, structured instructions, and reusable skills.',
        traits: ['Agent skills', 'Repository context', 'Structured prompting', 'Human-in-the-loop review'],
      },
      {
        name: 'Local LLM experimentation', mark: 'LLM',
        description: 'Exploring local model execution and model adaptation on an RTX 5080 workstation, including self-hosted AI tooling and efficient training workflows.',
        traits: ['NVIDIA RTX 5080', 'Unsloth', 'Ollama', 'Local model experimentation'],
      },
    ],
  },
] as const;
