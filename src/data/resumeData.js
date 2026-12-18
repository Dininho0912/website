export const SEASONS = [
  {
    id: "auto",
    label: "Auto",
    isDefault: true,
    hasCustomPalette: true,
    swatches: [],
  },
  {
    id: "spring",
    label: "Spring",
    hasCustomPalette: true,
    swatches: ["#cde9fb", "#1d7a46", "#d64b7a"],
  },
  {
    id: "summer",
    label: "Summer",
    hasCustomPalette: true,
    swatches: ["#b4e1fc", "#d99b1e", "#0d9488"],
  },
  {
    id: "autumn",
    label: "Autumn",
    hasCustomPalette: true,
    swatches: ["#f6f1e7", "#c2410c", "#d97706"],
  },
  {
    id: "winter",
    label: "Winter",
    hasCustomPalette: true,
    swatches: ["#dff0fc", "#c41e3a", "#ffffff"],
  },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "languages", label: "Languages" },
  { id: "contacts", label: "Contacts" },
];

export const PROFILE_METRICS = [
  { label: "Institution", value: "FEUP · Universidade do Porto" },
  { label: "Degree", value: "B.Sc. Informatics & Computing Eng. (L.EIC)" },
  {
    label: "Programming",
    tags: ["C++", "Java", "Python", "C", "Haskell", "Prolog", "SQL"],
  },
  { label: "Location", value: "Amarante · Porto, Portugal" },
  {
    label: "Web & Data",
    tags: ["HTML", "CSS", "JS", "AJAX", "Laravel", "Flutter", "Pandas"],
  },
  {
    label: "Systems & Sec",
    tags: ["VMs", "Docker", "Linux", "Git", "Networks", "Cybersecurity"],
  },
  { label: "Languages", value: "Portuguese (Native) · English (C1)" },
];

export const FEUP_COURSEWORK = [
  {
    title: "Algorithms & Data Structures",
    description:
      "Complexity analysis, trees, graphs, and efficient problem solving in C and C++.",
  },
  {
    title: "Functional, Logic & Database Programming",
    description:
      "Declarative problem solving and relational querying using Haskell, Prolog, and SQL.",
  },
  {
    title: "Web & App Development",
    description:
      "Java OOP, semantic HTML, CSS, JavaScript, AJAX, Laravel, and cross-platform apps with Flutter.",
  },
  {
    title: "Data Analysis, Systems & Security",
    description:
      "Data analysis with Python & Pandas, Linux, VirtualBox, Docker, Networks, and cybersecurity.",
  },
];

export const SKILL_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "programming", label: "Programming" },
  { id: "web", label: "Web Development" },
  { id: "data", label: "Data Analysis" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "cybersecurity", label: "Cybersecurity" },
];

export const TECHNICAL_SKILLS = [
  {
    name: "C++",
    category: "programming",
    domain: "Programming",
    icon: "code",
    brief:
      "STL, memory management, algorithms, and high-performance object-oriented programming.",
    detail:
      "Used for algorithmic problem solving, graph & tree structures, and performance-critical university coursework.",
  },
  {
    name: "Java",
    category: "programming",
    domain: "Programming",
    icon: "monitor",
    brief:
      "Object-oriented design, interfaces, collections, and structured application architecture.",
    detail:
      "Applied to modular software projects, SOLID design principles, exception handling, and unit-tested systems.",
  },
  {
    name: "Python",
    category: "programming",
    domain: "Programming",
    icon: "layers",
    brief:
      "Scripting, automation, rapid prototyping, and scientific/data workflows.",
    detail:
      "Utilized for data processing pipelines, CLI utilities, automation scripts, and rapid computational experiments.",
  },
  {
    name: "C",
    category: "programming",
    domain: "Programming",
    icon: "cpu",
    brief:
      "Pointers, manual memory allocation, low-level systems programming, and POSIX interfaces.",
    detail:
      "Built solid fundamentals in memory layout, structs, file I/O, process handling, and debugging low-level code.",
  },
  {
    name: "Haskell",
    category: "programming",
    domain: "Programming",
    icon: "terminal",
    brief:
      "Pure functional programming, strong static typing, recursion, and higher-order abstractions.",
    detail:
      "Applied to algebraic data types, lazy evaluation, list comprehensions, and declarative problem solving.",
  },
  {
    name: "Prolog",
    category: "programming",
    domain: "Programming",
    icon: "tree",
    brief:
      "Logic programming, facts and rules, unification, backtracking, and search algorithms.",
    detail:
      "Used for declarative reasoning, constraint satisfaction, state-space search, and symbolic AI exercises.",
  },
  {
    name: "SQL",
    category: "programming",
    domain: "Programming",
    icon: "database",
    brief:
      "Relational database design, complex queries, joins, indexing, and data integrity.",
    detail:
      "Experienced in schema normalization, aggregations, views, transactions, and querying structured datasets.",
  },
  {
    name: "HTML",
    category: "web",
    domain: "Web Development",
    icon: "globe",
    brief:
      "Semantic markup, accessible document structure, forms, and SEO-friendly layouts.",
    detail:
      "Focused on clean HTML5 landmarks, ARIA accessibility attributes, and maintainable page structure.",
  },
  {
    name: "CSS",
    category: "web",
    domain: "Web Development",
    icon: "grid",
    brief:
      "Responsive Grid & Flexbox, custom properties, theming, and fluid UI transitions.",
    detail:
      "Experienced in mobile-first responsive layouts, design tokens, dark/light themes, and print stylesheets.",
  },
  {
    name: "JavaScript",
    category: "web",
    domain: "Web Development",
    icon: "zap",
    brief:
      "DOM manipulation, event-driven UI logic, ES6+ syntax, and client-side state.",
    detail:
      "Implements interactive web interfaces, asynchronous data handling, form validation, and modular frontend code.",
  },
  {
    name: "AJAX",
    category: "web",
    domain: "Web Development",
    icon: "repeat",
    brief:
      "Asynchronous HTTP requests, JSON API integration, and seamless partial UI updates.",
    detail:
      "Builds responsive client-server interactions without full page reloads using asynchronous fetch and XHR patterns.",
  },
  {
    name: "Laravel",
    category: "web",
    domain: "Web Development",
    icon: "box",
    brief:
      "PHP MVC web framework, routing, Blade templates, Eloquent ORM, and backend APIs.",
    detail:
      "Develops structured full-stack web applications with migrations, authentication, validation, and database models.",
  },
  {
    name: "Flutter",
    category: "web",
    domain: "App Development",
    icon: "smartphone",
    brief:
      "Cross-platform mobile and web app development with reactive widget trees in Dart.",
    detail:
      "Builds responsive user interfaces, navigation flows, and state-managed applications for university projects.",
  },
  {
    name: "Pandas",
    category: "data",
    domain: "Data Analysis",
    icon: "barChart",
    brief:
      "Data cleaning, DataFrame transformation, aggregation, and exploratory analysis in Python.",
    detail:
      "Processes structured CSV/JSON datasets, handles missing values, performs grouping/merging, and extracts insights.",
  },
  {
    name: "Virtual Machines",
    category: "infrastructure",
    domain: "Infrastructure",
    icon: "server",
    brief:
      "VM provisioning with VirtualBox, guest OS configuration, virtual networking, and isolated test labs.",
    detail:
      "Configures Linux/Windows virtualized environments in VirtualBox for development sandboxing, snapshots, and network testing.",
  },
  {
    name: "Docker",
    category: "infrastructure",
    domain: "Infrastructure",
    icon: "container",
    brief:
      "Containerization, Dockerfiles, reproducible builds, and isolated service workflows.",
    detail:
      "Packages applications with consistent dependencies using containers, volumes, and multi-service local setups.",
  },
  {
    name: "Networks",
    category: "infrastructure",
    domain: "Infrastructure",
    icon: "network",
    brief:
      "TCP/IP stack, DNS, HTTP/HTTPS, subnetting, routing, and network diagnostics.",
    detail:
      "Understands client-server communication, socket fundamentals, firewalls, and packet-level troubleshooting.",
  },
  {
    name: "Linux",
    category: "infrastructure",
    domain: "Infrastructure",
    icon: "terminal",
    brief:
      "Shell scripting, process management, permissions, package tooling, and CLI workflows.",
    detail:
      "Uses Linux daily for software development, server/container tooling, system configuration, and debugging.",
  },
  {
    name: "Git",
    category: "infrastructure",
    domain: "Infrastructure",
    icon: "git",
    brief:
      "Distributed version control, branching strategies, pull requests, and team collaboration.",
    detail:
      "Manages clean commit histories, merges, conflict resolution, and GitHub-based project workflows.",
  },
  {
    name: "Cybersecurity",
    category: "cybersecurity",
    domain: "Cybersecurity",
    icon: "shield",
    brief:
      "Security fundamentals, threat awareness, secure coding habits, and network defense concepts.",
    detail:
      "Applies least-privilege practices, input validation awareness, system hardening basics, and safe lab analysis.",
  },
];

export const SOFT_SKILLS = [
  "Communication Skills",
  "Willingness to Learn",
  "Active Listening",
  "Creative Thinking",
  "Relationship-Building",
  "Positive Attitude",
];

export const CERTIFICATES = [
  {
    slot: "Certificate 01",
    status: "Certified",
    title: "Cambridge Certificate for C1 Advanced English",
    issuer: "Cambridge Assessment English",
    dateLabel: "Level / Date",
    date: "CEFR Level C1",
  },
  {
    slot: "Certificate 02",
    status: "Awarded",
    title: 'Honorable Mention — "Honor Roll" Student',
    issuer: "Escola Secundária de Amarante",
    dateLabel: "Duration / Date",
    date: "2020 – 2023",
  },
  {
    slot: "Certificate 03",
    status: "Certified",
    title: "Level 2 Music Certificate",
    issuer: "CCA — Centro Cultural de Amarante",
    dateLabel: "Level / Date",
    date: "Level 2",
  },
];

export const LANGUAGES = [
  {
    name: "Portuguese",
    subtitle:
      "Full native fluency in speaking, reading, and technical writing.",
    badge: "Native",
    badgeClass: "badge-native",
    level: 100,
    percentLabel: "100%",
    ariaLabel: "Portuguese proficiency: Native",
  },
  {
    name: "English",
    subtitle:
      "Advanced CEFR C1 proficiency for engineering documentation, collaboration, and research.",
    badge: "Advanced · C1",
    badgeClass: "badge-accent",
    level: 90,
    percentLabel: "C1",
    ariaLabel: "English proficiency: Advanced C1",
  },
];

export const CONTACTS = [
  {
    label: "Email",
    value: "tomaspilva3605@gmail.com",
    href: "mailto:tomaspilva3605@gmail.com",
    icon: "mail",
  },
  {
    label: "Phone",
    value: "+351 910 802 246",
    href: "tel:+351910802246",
    icon: "phone",
  },
  {
    label: "Location",
    value: "Amarante, Porto, Portugal",
    icon: "mapPin",
  },
  {
    label: "LinkedIn",
    value: "Tomás Pereira da Silva",
    href: "https://www.linkedin.com/in/tom%C3%A1s-pereira-da-silva-33a439353",
    external: true,
    icon: "linkedin",
  },
  {
    label: "GitHub",
    value: "github.com/Dininho0912",
    href: "https://github.com/Dininho0912",
    external: true,
    icon: "github",
  },
];
