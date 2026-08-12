export const personalInfo = {
  name: "Priyanshu Ghosh",
  firstName: "Priyanshu",
  lastName: "Ghosh",
  title: "Software Development Engineer",
  location: "Jamshedpur, Jharkhand",
  phone: "+91 7549141757",
  email: "priyanshughosh3580@gmail.com",
  linkedin: "https://linkedin.com/in/priyanshu-ghosh-111586242",
  github: "https://github.com/Priyanshughost",
  summary:
    "Computer Science undergraduate with a strong foundation in data structures, algorithms, object-oriented design, and complexity analysis, alongside hands-on experience building full-stack and AI-powered applications with React.js, Node.js, MongoDB, and LangGraph/LangChain.",
  shortSummary:
    "I build full-stack & AI-powered applications that solve complex engineering problems end to end.",
  availability: "Open to Opportunities",
};

export const skills = [
  {
    category: "Languages",
    items: ["C++", "JavaScript (ES6+)"],
  },
  {
    category: "CS Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Design",
      "Problem Solving",
      "Complexity Analysis",
    ],
  },
  {
    category: "Frameworks & Tools",
    items: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "LangGraph",
      "LangChain",
      "REST APIs",
      "Git",
    ],
  },
];

export const projects = [
  {
    id: 1,
    number: "01",
    title: "AI Agent Orchestration Platform",
    status: "In Progress",
    description:
      "Full-stack AI platform with secure JWT authentication, OTP-based email verification, persistent conversations, and real-time streaming responses. Features a dynamic multi-agent orchestration engine that decomposes user requests into subtasks, generates specialized agents at runtime, and builds adaptive execution workflows.",
    shortDescription:
      "A full-stack AI platform with multi-agent orchestration, real-time streaming, and adaptive execution workflows.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "LangGraph",
      "LangChain",
      "Groq API",
      "Zustand",
      "JWT",
    ],
    features: [
      "JWT Authentication & OTP Email Verification",
      "Real-time Streaming Responses",
      "Dynamic Multi-Agent Orchestration",
      "Modular LangGraph Workflows",
    ],
    github: "https://github.com/Priyanshughost/Agentic_system",
    githubBackend: "https://github.com/Priyanshughost/Agentic_system_backend",
    live: null,
    imageKey: "aiAgent",
  },
  {
    id: 2,
    number: "02",
    title: "Agentic AI IPL Akinator",
    status: "Completed",
    description:
      "AI-powered IPL player guessing game using LLM-driven reasoning in place of predefined decision trees. Implements Retrieval-Augmented Generation (RAG) with Pinecone vector search and metadata filtering for intelligent player retrieval. Features multi-step LangGraph workflows integrating tool-based reasoning, memory, and LLM orchestration.",
    shortDescription:
      "An AI-powered IPL player guessing game using RAG, Pinecone vector search, and multi-step LangGraph workflows.",
    technologies: [
      "LangGraph",
      "LangChain",
      "Node.js",
      "Express.js",
      "React.js",
      "Groq API",
      "Pinecone",
    ],
    features: [
      "LLM-Driven Reasoning Engine",
      "RAG with Pinecone Vector Search",
      "Multi-step LangGraph Workflows",
      "Tool-Based Reasoning & Memory",
    ],
    github: "https://github.com/Priyanshughost/Agentic_backend",
    githubBackend: null,
    live: null,
    imageKey: "akinator",
  },
  {
    id: 3,
    number: "03",
    title: "Online Bakery Store",
    status: "Completed",
    description:
      "Full-stack MERN e-commerce application with authentication, authorization, and protected routes. Features an admin dashboard for product management, inventory updates, and order processing, plus RESTful APIs for cart and order management. Integrated Cloudinary for media storage.",
    shortDescription:
      "A full-stack MERN e-commerce platform with admin dashboard, Cloudinary integration, and RESTful APIs.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "JWT",
    ],
    features: [
      "Auth & Protected Routes",
      "Admin Dashboard",
      "Cart & Order Management",
      "Cloudinary Media Storage",
    ],
    github: null,
    githubBackend: null,
    live: "https://sweetbitesin.vercel.app",
    imageKey: "bakery",
  },
];

export const education = [
  {
    degree: "Bachelor of Science",
    field: "Computer Science & Engineering",
    institution: "RVS College of Engineering & Technology",
    location: "Jamshedpur",
  },
  {
    degree: "Diploma",
    field: "Computer Science & Engineering",
    institution: "Government Polytechnic",
    location: "Ranchi",
  },
];

export const achievements = [
  {
    title: "Ranchi Hacks Finalist",
    description:
      "Finalist at Ranchi Hacks organized by GDG Ranchi — two consecutive editions.",
    organizer: "GDG Ranchi",
    editions: 2,
  },
];

export const stats = [
  { value: 3, suffix: "", label: "Projects Built" },
  { value: 7, suffix: "+", label: "Technologies" },
  { value: 2, suffix: "×", label: "Hackathon Finalist" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
