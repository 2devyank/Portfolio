export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  challengeSolved: string;
  architecturalHighlights: string[];
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  backendGithubUrl?: string;
  featured: boolean;
  metricBadge?: string;
  hostingBadge?: string;
  category: 'Full-Stack' | 'Frontend / AI' | 'Cloud & Systems';
}

export interface Experience {
  company: string;
  title: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  impactTags: string[];
  bullets: string[];
  techStack: string[];
  architecturalBreakdown: {
    systemDesign: string;
    scalingMetric: string;
    keyDeliverable: string;
  };
}

export interface SkillCategory {
  category: string;
  iconName: string;
  description: string;
  skills: { name: string; level?: 'Expert' | 'Advanced' | 'Proficient'; highlight?: boolean }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Devyank Nagpal",
    title: "Full Stack Software Engineer",
    subheadline: "Frontend Architecture Specialist & Distributed Systems Builder",
    location: "Delhi, India (Remote Available)",
    statusBadge: "Open to Full-Stack / Frontend roles",
    email: "devyanknagpal2002@gmail.com",
    github: "https://github.com/2devyank",
    linkedin: "https://www.linkedin.com/in/devyank-nagpal-58564a204/",
    resumeUrl: "/Devyank_Nagpal_Resume.pdf",
    bio: "Full Stack Software Engineer specializing in high-performance frontend architectures and resilient distributed systems. Experienced in scaling React/Next.js platforms, building fault-tolerant APIs, and architecting complex visual & AI-driven workflows (Fabric.js, Canvas, Node.js, Redis). Proven track record of delivering enterprise-grade integrations (Walmart, Amazon, Shopify) and driving 2x rendering speedups for high-growth products.",
    stats: [
      { label: "Core Web Vitals Boost", value: "2x", sub: "LCP, FCP & TBT speedup" },
      { label: "Crash Reduction", value: "90%", sub: "Via Cypress E2E automation" },
      { label: "API Latency Drop", value: "45%", sub: "Node.js & Redis caching pipelines" },
      { label: "Production Experience", value: "2+ Yrs", sub: "Enterprise & startup scale" },
    ]
  },

  skills: [
    {
      category: "Frontend & Visual Architecture",
      iconName: "Layout",
      description: "Pixel-perfect, 60fps responsive interfaces and complex browser canvases",
      skills: [
        { name: "React", level: "Expert", highlight: true },
        { name: "Next.js", level: "Expert", highlight: true },
        { name: "TypeScript", level: "Expert", highlight: true },
        { name: "Fabric.js & Canvas", level: "Advanced", highlight: true },
        { name: "Redux-Toolkit", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert", highlight: true },
        { name: "Framer Motion", level: "Advanced" },
        { name: "Vue.js", level: "Proficient" },
      ]
    },
    {
      category: "Backend & Distributed Systems",
      iconName: "Server",
      description: "Fault-tolerant services, asynchronous job pipelines & API optimization",
      skills: [
        { name: "Node.js", level: "Expert", highlight: true },
        { name: "Express", level: "Expert", highlight: true },
        { name: "RESTful APIs", level: "Expert", highlight: true },
        { name: "Microservices & RBAC", level: "Advanced" },
        { name: "Worker Threads & Queues", level: "Advanced", highlight: true },
        { name: "Java", level: "Proficient" },
      ]
    },
    {
      category: "Databases & Caching",
      iconName: "Database",
      description: "High-throughput data storage, indexing & in-memory caching",
      skills: [
        { name: "PostgreSQL", level: "Advanced", highlight: true },
        { name: "Redis", level: "Advanced", highlight: true },
        { name: "MongoDB", level: "Advanced" },
        { name: "Firebase", level: "Proficient" },
        { name: "SQL Data Modeling", level: "Advanced" },
      ]
    },
    {
      category: "DevOps & Engineering Tooling",
      iconName: "Wrench",
      description: "Reliable CI/CD pipelines, containerization & test automation",
      skills: [
        { name: "Docker", level: "Advanced", highlight: true },
        { name: "Git & GitHub Actions", level: "Advanced" },
        { name: "Cypress (E2E Testing)", level: "Advanced", highlight: true },
        { name: "Postman", level: "Expert" },
        { name: "Figma (Handoff & Design)", level: "Expert" },
      ]
    }
  ] as SkillCategory[],

  experiences: [
    {
      company: "Phot.ai",
      title: "SDE-1 (Full Stack Engineer)",
      period: "May 2024 – Present",
      location: "Gurugram / Remote, India",
      type: "Full-Time Role",
      summary: "Spearheaded enterprise catalog syndication across Amazon, Shopify, and Walmart, while engineering real-time Fabric.js canvas workflows and resilient distributed background pipelines.",
      impactTags: [
        "Walmart Architectural Approval",
        "Amazon & Shopify Multi-Channel Engine",
        "Multi-Tenant RBAC & Workspaces",
        "Fabric.js 60FPS Canvas Editor",
        "sdworx.phot.ai Custom Enterprise Portal",
        "2x Core Web Vitals (FCP/LCP)"
      ],
      bullets: [
        "Spearheaded development of a major e-commerce merchant listing and catalog optimization module spanning Amazon, Shopify, and Walmart ecosystems, directly enabling the onboarding of premier enterprise brand Chumbak.",
        "Led cross-functional frontend development, securing formal technical architectural approval from Walmart core integration teams by designing robust, compliant data validation schemas.",
        "Architected end-to-end multi-tenant workspace management and subscription pricing flows across core platform and studio products, enabling dynamic team creation and role-based access control (RBAC).",
        "Promoted to full-stack ownership: engineered fault-tolerant asynchronous background job pipelines (Node.js, Redis, Worker Queues) and reduced latency across heavy AI generation workflows.",
        "Owned end-to-end frontend deployment for an interactive graphic design platform, optimizing HTML5 Canvas and Fabric.js for complex visual workflows.",
        "Collaborated with SD Worx to develop a dedicated application portal (sdworx.phot.ai), enabling their enterprise workforce to process images using AI background removal tools.",
        "Optimized Core Web Vitals (FCP, LCP, TBT), driving a 2x performance enhancement in application rendering speeds."
      ],
      techStack: ["Next.js", "React", "TypeScript", "Fabric.js", "Node.js", "Express", "Redis", "PostgreSQL", "Tailwind CSS"],
      architecturalBreakdown: {
        systemDesign: "Multi-tenant workspace isolation with RBAC, decoupled async event-driven execution using Node.js microservices & Redis caching.",
        scalingMetric: "2x Core Web Vitals speedup; enterprise-level Walmart compliance schemas; 100k+ daily image processing pipeline.",
        keyDeliverable: "Amazon/Walmart/Shopify catalog optimizer, sdworx.phot.ai custom enterprise portal, and high-performance Fabric.js canvas editor."
      }
    },
    {
      company: "HappilyEver",
      title: "Full Stack Intern",
      period: "Aug 2023 – Dec 2023",
      location: "Hyderabad, India",
      type: "Internship",
      summary: "Shipped core user-facing SaaS workflows from Figma design systems and eliminated production flakiness through automated Cypress test architecture.",
      impactTags: [
        "+50% Monthly Active Users",
        "90% Crash Reduction",
        "Cypress E2E Testing Suite",
        "Design System Implementation"
      ],
      bullets: [
        "Architected and shipped core SaaS features, building responsive interfaces in React directly from Figma designs.",
        "Resolved critical application bottlenecks, driving a 50% increase in monthly users and a 30% lift in user retention.",
        "Authored comprehensive end-to-end automated tests with Cypress, reducing production app crashes by 90%."
      ],
      techStack: ["React", "JavaScript", "Node.js", "Cypress", "Redux-Toolkit", "CSS3/Tailwind"],
      architecturalBreakdown: {
        systemDesign: "Client-side state orchestration with Redux-Toolkit, automated CI regression testing with Cypress.",
        scalingMetric: "+50% monthly active user growth, 90% crash reduction in production.",
        keyDeliverable: "Mission-critical onboarding and checkout flows with responsive micro-interactions."
      }
    },
    {
      company: "itmtb Technologies",
      title: "Full Stack Intern",
      period: "June 2022 – July 2022",
      location: "Maharashtra, India",
      type: "Internship",
      summary: "Engineered scalable, reusable UI component libraries from high-fidelity Figma specifications with cross-browser compatibility benchmarks.",
      impactTags: [
        "Modular Component Library",
        "Pixel-Perfect Figma Translation",
        "Cross-Browser Compatibility"
      ],
      bullets: [
        "Developed modular, reusable UI components using React to support highly scalable workflows.",
        "Translated pixel-perfect Figma designs into responsive, clean web layouts with rigorous cross-browser compatibility."
      ],
      techStack: ["React", "JavaScript", "CSS3", "Bootstrap", "Git"],
      architecturalBreakdown: {
        systemDesign: "Atomic component library structure with strict prop-types and reusability benchmarks.",
        scalingMetric: "Standardized UI tokens across multiple internal dashboards.",
        keyDeliverable: "Cross-platform design-system components."
      }
    }
  ] as Experience[],

  projects: [
    {
      id: "diagramcraft",
      title: "DiagramCraft: AI-Powered Vector Diagramming Studio",
      tagline: "Interactive 60FPS vector diagramming application with Google Gemini AI graph generation & edge deployment",
      description: "A production-grade web-based diagramming suite built on React 18, TypeScript, and Fabric.js v6. Features natural language AI diagram generation powered by Google Gemini, multi-page canvas workspaces, offline-first IndexedDB persistence, cycle-safe graph layout algorithms, and export pipelines for SVG, PNG, and JSON.",
      challengeSolved: "Engineered a cycle-safe hierarchical graph layout engine (DFS back-edge detection + BFS longest-path ranking) to eliminate infinite loops when rendering flowcharts with retry loops. Overcame the browser 5MB localStorage quota limit by designing an offline-first IndexedDB storage service with debounced auto-saves, and implemented prototype-pollution-safe JSON and SVG sanitization.",
      architecturalHighlights: [
        "Interactive 2D vector canvas engine built on Fabric.js v6 with ActiveSelection transforms and multi-page tabs",
        "End-to-end Gemini AI pipeline with JSON schema enforcement, model fallback routing, and 20s AbortController timeouts",
        "Cycle-safe DAG layout algorithm computing coordinate placements with automatic back-edge detection for retry loops",
        "Offline-first client persistence via window.indexedDB (diagramcraft_db) with 600ms debounced auto-saves",
        "Prototype-pollution-safe JSON validation service and SVG sanitization pipeline stripping unsafe script vectors",
        "Edge serverless deployment on Cloudflare Workers with Vite and Tailwind CSS"
      ],
      techStack: [
        "React 18",
        "TypeScript",
        "Fabric.js v6",
        "Google Gemini API",
        "Cloudflare Workers",
        "IndexedDB",
        "Tailwind CSS",
        "Vite"
      ],
      demoUrl: "https://drawingcraft.devyanknagpal2002.workers.dev/",
      githubUrl: "https://github.com/2devyank/drawingcraft",
      featured: true,
      metricBadge: "Live Production App",
      hostingBadge: "Cloudflare Workers Edge",
      category: "Frontend / AI"
    },
    {
      id: "sd-worx-photo-editor",
      title: "SD Worx Enterprise Photo Editor (sdworx.phot.ai)",
      tagline: "Dedicated client-side AI image editing & smart background replacement suite built for SD Worx workforce",
      description: "A specialized enterprise web application built for SD Worx enabling corporate workforce teams to rapidly process, clean, and restyle corporate headshots and brand imagery directly in the browser without leaving their portal.",
      challengeSolved: "Delivering deterministic, zero-lag client-side image editing for large corporate assets while integrating automated AI background removal and real-time Smart Background Replacement (SBG) compositing inside HTML5 Canvas.",
      architecturalHighlights: [
        "Dedicated enterprise application portal (sdworx.phot.ai) built for SD Worx workforce workflows",
        "Seamless AI background removal pipeline integrated directly into Fabric.js canvas layers",
        "Dynamic Smart Background Replacement (SBG) engine with preset corporate backdrops and custom uploads",
        "High-performance HTML5 Canvas viewport controls tailored for rapid corporate image editing and export"
      ],
      techStack: [
        "React",
        "Fabric.js",
        "HTML5 Canvas API",
        "Tailwind CSS",
        "AI Background Removal"
      ],
      featured: true,
      metricBadge: "Enterprise Client Portal",
      hostingBadge: "Private Client Deployment",
      category: "Frontend / AI"
    },
    {
      id: "chai-pe-charcha",
      title: "Chai Pe Charcha: Real-Time Messaging & Group Chat",
      tagline: "Full-stack WebSocket chat application with media sharing & group management — \"Conversations brewed fresh\"",
      description: "A full-stack real-time messaging platform supporting 1-on-1 direct conversations, multi-participant group chats, and instant media/file attachments. Built with a React 18 + TypeScript + Material UI frontend and a decoupled Express + MongoDB + Socket.IO backend.",
      challengeSolved: "Synchronizing live bidirectional chat streams, participant updates, and file attachment uploads across active WebSocket connections while maintaining authenticated JWT sessions and clean group state.",
      architecturalHighlights: [
        "Bidirectional real-time messaging powered by Socket.IO client & server event rooms",
        "JWT + bcrypt authentication and registration flows with express-validator request validation",
        "Dynamic group chat orchestration: search users, create groups, add/remove participants, and delete rooms",
        "Multipart media & file attachment uploads handled via Multer and Cloudinary auto-upload API",
        "Normalized MongoDB schemas via Mongoose for user profiles, conversations, and message history"
      ],
      techStack: [
        "React 18",
        "TypeScript",
        "Material UI",
        "Socket.IO",
        "Node.js",
        "Express",
        "MongoDB",
        "Cloudinary"
      ],
      demoUrl: "https://coffeeparbatey.netlify.app/login",
      githubUrl: "https://github.com/2devyank/baate-chat_app",
      backendGithubUrl: "https://github.com/2devyank/chat_server_api",
      featured: true,
      metricBadge: "Real-Time Socket.IO",
      hostingBadge: "Netlify + Render",
      category: "Full-Stack"
    }
  ] as Project[],

  education: {
    institution: "Dr Akhilesh Das Gupta Institute of Professional Studies",
    degree: "Bachelor of Technology – Computer Science & Engineering",
    period: "Dec 2020 – July 2024",
    location: "Delhi, India",
    honor: "First Class with Distinction",
    highlights: [
      "Specialized in Distributed Algorithms, Web Systems Architecture, and Database Engineering",
      "Active participant in technical hackathons and competitive programming challenges",
      "Mentored junior developers on React ecosystem and modern full-stack workflows"
    ]
  }
};

