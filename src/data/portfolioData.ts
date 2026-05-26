export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  icon: string;
  category: 'languages' | 'frameworks' | 'tools' | 'databases';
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
  bio: "I'm a passionate software developer with expertise in full-stack development. I love creating intuitive user experiences and writing clean, maintainable code. When I'm not coding, you can find me exploring new technologies and contributing to open-source projects.",
  email: "adam@example.com",
  location: "United States",
  resumeUrl: "/resume.pdf",
};

// Skills Data
export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", icon: "🟨", category: "languages" },
  { name: "TypeScript", icon: "🔷", category: "languages" },
  { name: "Python", icon: "🐍", category: "languages" },
  { name: "Java", icon: "☕", category: "languages" },
  { name: "C++", icon: "⚡", category: "languages" },
  { name: "HTML/CSS", icon: "🎨", category: "languages" },

  // Frameworks
  { name: "React", icon: "⚛️", category: "frameworks" },
  { name: "Node.js", icon: "🟩", category: "frameworks" },
  { name: "Next.js", icon: "▲", category: "frameworks" },
  { name: "Express", icon: "🚂", category: "frameworks" },
  { name: "Django", icon: "🎸", category: "frameworks" },
  { name: "Tailwind CSS", icon: "💨", category: "frameworks" },

  // Tools
  { name: "Git", icon: "📊", category: "tools" },
  { name: "Docker", icon: "🐳", category: "tools" },
  { name: "VS Code", icon: "💻", category: "tools" },
  { name: "Linux", icon: "🐧", category: "tools" },
  { name: "AWS", icon: "☁️", category: "tools" },
  { name: "Figma", icon: "🎯", category: "tools" },

  // Databases
  { name: "PostgreSQL", icon: "🐘", category: "databases" },
  { name: "MongoDB", icon: "🍃", category: "databases" },
  { name: "Redis", icon: "🔴", category: "databases" },
  { name: "MySQL", icon: "🐬", category: "databases" },
];

// Projects Data
export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with user authentication, product management, shopping cart, and payment integration. Built with React and Node.js.",
    image: "/projects/ecommerce.png",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    githubUrl: "https://github.com/username/ecommerce",
    liveUrl: "https://ecommerce-demo.com",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team workspaces.",
    image: "/projects/taskmanager.png",
    technologies: ["React", "TypeScript", "Firebase", "Tailwind"],
    githubUrl: "https://github.com/username/taskmanager",
    liveUrl: "https://taskmanager-demo.com",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A weather application that displays current conditions and forecasts using external APIs with beautiful data visualizations.",
    image: "/projects/weather.png",
    technologies: ["React", "Chart.js", "OpenWeather API"],
    githubUrl: "https://github.com/username/weather",
    liveUrl: "https://weather-demo.com",
    featured: false,
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "This very portfolio website built with React and TypeScript, featuring a dark theme and smooth animations.",
    image: "/projects/portfolio.png",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
    githubUrl: "https://github.com/username/portfolio",
    featured: false,
  },
  {
    id: 5,
    title: "Chat Application",
    description: "Real-time chat application with private messaging, group chats, and file sharing capabilities.",
    image: "/projects/chat.png",
    technologies: ["React", "Socket.io", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/username/chat-app",
    liveUrl: "https://chat-demo.com",
    featured: true,
  },
  {
    id: 6,
    title: "Machine Learning API",
    description: "REST API for image classification using TensorFlow, deployed on AWS with Docker containers.",
    image: "/projects/ml-api.png",
    technologies: ["Python", "TensorFlow", "Flask", "Docker"],
    githubUrl: "https://github.com/username/ml-api",
    featured: false,
  },
];

// Education Data
export const education: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    location: "City, State",
    period: "2020 - 2024",
    description: "Focused on software engineering, algorithms, and data structures. Participated in various coding competitions and hackathons.",
    achievements: [
      "Dean's List - All semesters",
      "1st Place - University Hackathon 2023",
      "Teaching Assistant for Data Structures course",
    ],
    gpa: "3.8/4.0",
  },
  {
    id: 2,
    degree: "High School Diploma",
    institution: "Central High School",
    location: "City, State",
    period: "2016 - 2020",
    description: "Advanced coursework in mathematics and computer science. Founded the school's programming club.",
    achievements: [
      "Valedictorian",
      "AP Scholar with Distinction",
      "National Honor Society",
    ],
  },
];

// Experience Data
export const experiences: Experience[] = [
  {
    id: 1,
    title: "Software Developer Intern",
    company: "Tech Company Inc.",
    location: "Remote",
    period: "Jun 2023 - Aug 2023",
    description: "Worked on the frontend team developing new features for the company's main product.",
    achievements: [
      "Developed 5 new UI components used across the application",
      "Improved page load performance by 30%",
      "Collaborated with design team on UX improvements",
      "Participated in code reviews and agile ceremonies",
    ],
  },
  {
    id: 2,
    title: "Freelance Web Developer",
    company: "Self-Employed",
    location: "Remote",
    period: "2022 - Present",
    description: "Building custom websites and web applications for small businesses and startups.",
    achievements: [
      "Completed 10+ client projects successfully",
      "Built responsive, SEO-optimized websites",
      "Managed full project lifecycle from design to deployment",
    ],
  },
  {
    id: 3,
    title: "Research Assistant",
    company: "University Lab",
    location: "City, State",
    period: "Sep 2022 - May 2023",
    description: "Assisted in research projects focused on machine learning applications.",
    achievements: [
      "Developed data processing pipelines in Python",
      "Co-authored a paper submitted to conference",
      "Presented findings at undergraduate research symposium",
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
    url: "mailto:adam@example.com",
    icon: "email",
  },
];

// Navigation Links
export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
