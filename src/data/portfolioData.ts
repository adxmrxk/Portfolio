export type ProjectDomain = 'cloud' | 'data' | 'ai-ml';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  domain: ProjectDomain;
}

export const domains: { key: ProjectDomain; label: string; icon: string }[] = [
  { key: 'cloud', label: 'Cloud', icon: '☁️' },
  { key: 'data', label: 'Data Analytics', icon: '📊' },
  { key: 'ai-ml', label: 'AI / ML / CV', icon: '🤖' },
];

export type SkillDomain = 'cloud' | 'data' | 'ai-ml' | 'soft-skills';

export interface Skill {
  name: string;
  icon: string;
  category: 'languages' | 'frameworks' | 'tools' | 'databases' | 'soft';
  domain: SkillDomain;
}

export interface Course {
  name: string;
  icon: string;
  description: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  achievements?: string[];
  gpa?: string;
  courses?: Course[];
  softSkills?: { name: string; icon: string }[];
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// Personal Information
export const personalInfo = {
  name: "Adam R",
  title: "Software Developer",
  tagline: "Building elegant solutions to complex problems",
  bio: "I'm a passionate software developer who loves building things and turning ideas into working systems. I'm proficient across multiple areas like full-stack development, data, and machine learning, and I'm currently expanding my skillset to work on my embedded systems and robotics projects. I'm always exploring new technologies and looking for hands-on problems to solve.\n\nOutside of coding, I'm a big sports fan and love playing basketball and football. I spend a lot of my time working out, whether that's lifting weights or going for a run, and I have a real appreciation for nature and animals. When I want to get creative I get into video editing, and I also enjoy cooking healthy meals to fuel everything else I do.",
  email: "adamrakcs@gmail.com",
  location: "Ontario, Canada",
  resumeUrl: "/resume.pdf",
};

// Skills Data
export const skills: Skill[] = [
  // Cloud Skills
  { name: "AWS", icon: "☁️", category: "tools", domain: "cloud" },
  { name: "Azure", icon: "🔷", category: "tools", domain: "cloud" },
  { name: "GCP", icon: "🌐", category: "tools", domain: "cloud" },
  { name: "Docker", icon: "🐳", category: "tools", domain: "cloud" },
  { name: "Kubernetes", icon: "⚙️", category: "tools", domain: "cloud" },
  { name: "Terraform", icon: "🏗️", category: "tools", domain: "cloud" },
  { name: "CI/CD", icon: "🔄", category: "tools", domain: "cloud" },
  { name: "Linux", icon: "🐧", category: "tools", domain: "cloud" },
  { name: "Serverless", icon: "⚡", category: "frameworks", domain: "cloud" },
  { name: "Nginx", icon: "🌿", category: "tools", domain: "cloud" },

  // Data Analytics Skills
  { name: "Python", icon: "🐍", category: "languages", domain: "data" },
  { name: "SQL", icon: "📊", category: "languages", domain: "data" },
  { name: "Pandas", icon: "🐼", category: "frameworks", domain: "data" },
  { name: "NumPy", icon: "🔢", category: "frameworks", domain: "data" },
  { name: "Matplotlib", icon: "📈", category: "frameworks", domain: "data" },
  { name: "Plotly", icon: "📉", category: "frameworks", domain: "data" },
  { name: "Power BI", icon: "📊", category: "tools", domain: "data" },
  { name: "Tableau", icon: "📋", category: "tools", domain: "data" },
  { name: "Apache Spark", icon: "✨", category: "frameworks", domain: "data" },
  { name: "Airflow", icon: "🌬️", category: "tools", domain: "data" },
  { name: "PostgreSQL", icon: "🐘", category: "databases", domain: "data" },
  { name: "MongoDB", icon: "🍃", category: "databases", domain: "data" },

  // AI/ML/CV Skills
  { name: "PyTorch", icon: "🔥", category: "frameworks", domain: "ai-ml" },
  { name: "TensorFlow", icon: "🧠", category: "frameworks", domain: "ai-ml" },
  { name: "Scikit-learn", icon: "🤖", category: "frameworks", domain: "ai-ml" },
  { name: "OpenCV", icon: "👁️", category: "frameworks", domain: "ai-ml" },
  { name: "YOLO", icon: "🎯", category: "frameworks", domain: "ai-ml" },
  { name: "Keras", icon: "🔶", category: "frameworks", domain: "ai-ml" },
  { name: "Hugging Face", icon: "🤗", category: "frameworks", domain: "ai-ml" },
  { name: "LangChain", icon: "🔗", category: "frameworks", domain: "ai-ml" },
  { name: "CUDA", icon: "💚", category: "tools", domain: "ai-ml" },
  { name: "Jupyter", icon: "📓", category: "tools", domain: "ai-ml" },
  { name: "MLflow", icon: "📦", category: "tools", domain: "ai-ml" },
  { name: "Git", icon: "📂", category: "tools", domain: "ai-ml" },

  // Soft Skills
  { name: "Communication", icon: "💬", category: "soft", domain: "soft-skills" },
  { name: "Problem Solving", icon: "🧩", category: "soft", domain: "soft-skills" },
  { name: "Team Collaboration", icon: "🤝", category: "soft", domain: "soft-skills" },
  { name: "Leadership", icon: "👔", category: "soft", domain: "soft-skills" },
  { name: "Time Management", icon: "⏰", category: "soft", domain: "soft-skills" },
  { name: "Adaptability", icon: "🔄", category: "soft", domain: "soft-skills" },
  { name: "Critical Thinking", icon: "💡", category: "soft", domain: "soft-skills" },
  { name: "Attention to Detail", icon: "🔍", category: "soft", domain: "soft-skills" },
];

// Projects Data
export const projects: Project[] = [
  {
    id: 1,
    title: "Wildlife ML-Ops System",
    description: "End-to-end machine learning operations pipeline for wildlife monitoring and species classification using computer vision models deployed at scale.",
    image: "",
    technologies: ["Python", "PyTorch", "Docker", "AWS", "MLflow"],
    githubUrl: "https://github.com/username/wildlife-mlops",
    featured: false,
    domain: "ai-ml",
  },
  {
    id: 2,
    title: "Vector Flow",
    description: "High-performance vector database and embedding pipeline for semantic search and retrieval-augmented generation applications.",
    image: "",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Redis", "LangChain"],
    githubUrl: "https://github.com/username/vector-flow",
    featured: false,
    domain: "ai-ml",
  },
  {
    id: 3,
    title: "Distributed-Task-Queue-Crawler",
    description: "Scalable distributed web crawler with task queue management for large-scale data collection and processing across multiple nodes.",
    image: "",
    technologies: ["Go", "RabbitMQ", "Redis", "Docker", "Kubernetes"],
    githubUrl: "https://github.com/username/distributed-task-queue-crawler",
    featured: false,
    domain: "cloud",
  },
  {
    id: 4,
    title: "NextOpus",
    description: "Next-generation cloud orchestration platform for managing microservices deployments with automated scaling and monitoring.",
    image: "",
    technologies: ["TypeScript", "Next.js", "Node.js", "AWS", "Terraform"],
    githubUrl: "https://github.com/username/nextopus",
    featured: false,
    domain: "cloud",
  },
  {
    id: 5,
    title: "Aether",
    description: "Lightweight cloud-native application framework for building resilient distributed systems with built-in observability.",
    image: "",
    technologies: ["Go", "gRPC", "Prometheus", "Grafana", "Docker"],
    githubUrl: "https://github.com/username/aether",
    featured: false,
    domain: "cloud",
  },
  {
    id: 6,
    title: "Cloud-Sentinel",
    description: "Real-time cloud security monitoring and threat detection system with automated incident response capabilities.",
    image: "",
    technologies: ["Python", "AWS Lambda", "CloudWatch", "Terraform", "SNS"],
    githubUrl: "https://github.com/username/cloud-sentinel",
    featured: false,
    domain: "cloud",
  },
  {
    id: 7,
    title: "VeloGuard",
    description: "AI-powered surveillance system for real-time anomaly detection and security monitoring using deep learning models.",
    image: "",
    technologies: ["Python", "TensorFlow", "OpenCV", "YOLO", "Flask"],
    githubUrl: "https://github.com/username/veloguard",
    featured: false,
    domain: "ai-ml",
  },
  {
    id: 8,
    title: "Iris3D",
    description: "3D computer vision pipeline for depth estimation and point cloud processing with real-time visualization capabilities.",
    image: "",
    technologies: ["Python", "PyTorch", "Open3D", "CUDA", "OpenGL"],
    githubUrl: "https://github.com/username/iris3d",
    featured: false,
    domain: "ai-ml",
  },
  {
    id: 9,
    title: "Aegis-Engine",
    description: "High-availability infrastructure engine for automated failover, load balancing, and disaster recovery in cloud environments.",
    image: "",
    technologies: ["Go", "Kubernetes", "Consul", "Vault", "Terraform"],
    githubUrl: "https://github.com/username/aegis-engine",
    featured: false,
    domain: "cloud",
  },
  {
    id: 10,
    title: "VantagePoint",
    description: "Business intelligence dashboard for visualizing complex datasets with interactive charts, drill-down analytics, and report generation.",
    image: "",
    technologies: ["Python", "Pandas", "Plotly", "Streamlit", "PostgreSQL"],
    githubUrl: "https://github.com/username/vantagepoint",
    featured: false,
    domain: "data",
  },
  {
    id: 11,
    title: "SPChain360",
    description: "Supply chain analytics platform for end-to-end visibility, demand forecasting, and inventory optimization using ML models.",
    image: "",
    technologies: ["Python", "Spark", "Airflow", "Tableau", "Snowflake"],
    githubUrl: "https://github.com/username/spchain360",
    featured: false,
    domain: "data",
  },
  {
    id: 12,
    title: "StrataCompute",
    description: "Multi-cloud compute orchestration layer for optimizing workload placement and cost management across cloud providers.",
    image: "",
    technologies: ["Python", "Terraform", "AWS", "GCP", "Azure"],
    githubUrl: "https://github.com/username/stratacompute",
    featured: false,
    domain: "cloud",
  },
  {
    id: 13,
    title: "QuantMindAI",
    description: "Quantitative trading platform powered by machine learning models for market prediction and automated strategy execution.",
    image: "",
    technologies: ["Python", "PyTorch", "Pandas", "FastAPI", "Redis"],
    githubUrl: "https://github.com/username/quantmindai",
    featured: false,
    domain: "ai-ml",
  },
];

// Education Data
export const education: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Arts - Psychology & Computer Science",
    institution: "Wilfrid Laurier University",
    location: "Kitchener, Ontario",
    period: "2021 - 2026",
    description: "",
    achievements: [],
    gpa: "3.2/4.0",
    courses: [
      { name: "CP264 – Data Structures II", icon: "🌳", description: "Trees, hashing and graph data structures in C." },
      { name: "CP312 – Algorithm Design & Analysis I", icon: "⚡", description: "Algorithm strategies, complexity analysis and graph search." },
      { name: "CP468 – Artificial Intelligence", icon: "🤖", description: "Search, reasoning and machine learning fundamentals." },
      { name: "CP386 – Operating Systems", icon: "🖥️", description: "Scheduling, memory, concurrency and file systems." },
      { name: "CP213 – Object-Oriented Programming", icon: "☕", description: "OOP fundamentals in Java." },
      { name: "CP216 – Introduction to Microprocessors", icon: "🔧", description: "Microprocessor architecture and assembly language." },
      { name: "CP220 – Digital Electronics", icon: "🔌", description: "Digital logic, Boolean algebra and circuits." },
      { name: "CP317 – Software Engineering", icon: "🛠️", description: "Software process, design, testing and project management." },
      { name: "CP363 – Database I", icon: "🗄️", description: "Data models, query languages and database design." },
      { name: "CP214 – Discrete Structures", icon: "🔢", description: "Logic, sets, combinatorics and graph theory." },
      { name: "MA103 – Calculus I", icon: "📐", description: "Limits, derivatives and integral calculus." },
      { name: "MA123 – Linear Algebra", icon: "🧮", description: "Matrices, vectors and eigenvalues." },
    ],
    softSkills: [
      { name: "Communication", icon: "💬" },
      { name: "Time Management", icon: "⏰" },
      { name: "Research", icon: "🔬" },
      { name: "Critical Thinking", icon: "💡" },
      { name: "Organization", icon: "🗂️" },
      { name: "Teamwork", icon: "🤝" },
      { name: "Empathy", icon: "❤️" },
      { name: "Adaptability", icon: "🔄" },
      { name: "Problem Solving", icon: "🧩" },
      { name: "Leadership", icon: "👔" },
    ],
  },
];

// Experience Data
export const experiences: Experience[] = [
  {
    id: 1,
    title: "Computer Vision Researcher",
    company: "",
    location: "",
    period: "Apr 2026 - Aug 2026",
    description: "",
    achievements: [],
  },
  {
    id: 2,
    title: "Full Stack Mobile Engineer Intern",
    company: "Savi Finance",
    location: "Remote",
    period: "Nov 2025 - Present",
    description: "",
    achievements: [
      "Built a full stack RAG time log tracker pipeline using React Native, Go, and Java",
      "Created Tableau and Power BI dashboards for product analytics",
      "Optimized Go microservices, reducing response times by 25%",
    ],
  },
];

// Social Links
export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/username",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/username",
    icon: "linkedin",
  },
  {
    name: "Twitter",
    url: "https://twitter.com/username",
    icon: "twitter",
  },
  {
    name: "Email",
    url: "mailto:adamrakcs@gmail.com",
    icon: "email",
  },
];

// Navigation Links
export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];
