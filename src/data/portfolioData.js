import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPhp, FaPython, FaJava, FaGithub,
  FaDatabase, FaChartBar, FaFileWord,
  FaShieldAlt, FaLock, FaUserShield, FaBrain, FaProjectDiagram, FaServer
} from 'react-icons/fa';
import {
  SiMysql, SiCplusplus, SiNumpy, SiPandas, SiFlutter, SiDart,
  SiTensorflow, SiMariadb, SiXampp, SiPhpmyadmin,
  SiTypescript, SiNextdotjs, SiTailwindcss, SiPrisma, SiPostgresql, SiJsonwebtokens
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

export const personalDetails = {
  name: "Md. Sazzad Hossin",
  title: "Software Engineer | MSc in Cyber Security (BUP) | Full Stack & AI",
  roles: [
    "Software Engineer",
    "MSc in Cyber Security @ BUP",
    "Full Stack & AppSec Developer",
    "AI & Machine Learning Researcher"
  ],
  location: "Dhaka, Bangladesh",
  institution: "Bangladesh University of Professionals (BUP)",
  bscInstitution: "Independent University, Bangladesh (IUB)",
  degree: "Masters in Cyber Security (Professional)",
  bscDegree: "BSc in Computer Science and Engineering",
  cgpa: "3.17 / 4.00",
  email: "sazzadhossinsojib21@gmail.com",
  phone: "+880 1725-388973",
  phoneTel: "tel:+8801725388973",
  github: "https://github.com/SazzadHossin",
  linkedin: "https://linkedin.com/in/SazzadHossin",
  leetcode: "https://leetcode.com/u/Sazzad_Hossin/",
  resumeUrl: "/resume/Md_Sazzad_Hossin_CV.pdf",
  bio: `Computer Science and Engineering graduate with Software Engineering internship experience at Logic Software Ltd, pursuing a Masters in Cyber Security (Professional) at BUP. Experienced in building full-stack enterprise web applications, on-device mobile AI solutions, and secure relational database systems—combining strong software engineering fundamentals with practical application security and a growing focus in cybersecurity.`,
  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
    { name: "French", level: "Beginner" }
  ],
  stats: [
    { label: "MSc Major @ BUP", value: "Cyber Sec" },
    { label: "SWE Internship", value: "Logic Soft" },
    { label: "IUB TechFest (67 Teams)", value: "4th Place" },
    { label: "Projects Built", value: "10+" }
  ]
};

export const experienceData = [
  {
    id: "logic-software-intern",
    role: "Software Engineering Intern",
    company: "Logic Software Ltd",
    location: "Dhaka, Bangladesh",
    duration: "May 2026 – Aug 2026",
    type: "3-Month Internship",
    project: "RFID-Based Yarn Inventory Management System (IMS)",
    repoUrl: "https://github.com/SazzadHossin/rfid-based-yarn-inventory-management-system",
    summary: "Engineered an enterprise-grade RFID-Based Yarn Inventory Management System (IMS) during a 3-month internship, automating procurement, warehouse receiving, stock control, production issuance, and returns.",
    highlights: [
      "Architected a 3NF MySQL database comprising 27 tables, 18 triggers, and 5 views with transactional integrity across 3 role-based portals (Administrator, Inventory Officer, Supplier).",
      "Implemented application security controls including Role-Based Access Control (RBAC), bcrypt password hashing, PDO prepared statements for SQL injection protection, session authentication, and audit trails.",
      "Collaborated with the development team under Project Leader supervision, consistently meeting deadlines and delivering production-ready code."
    ],
    metrics: [
      { label: "3NF MySQL Tables", value: "27" },
      { label: "Triggers & Views", value: "18 / 5" },
      { label: "Role-Based Portals", value: "3" }
    ],
    technologies: ["PHP (PDO)", "MySQL", "HTML5", "CSS3", "JavaScript (ES6)", "Fetch API", "RBAC & AppSec", "Git"]
  }
];

export const skillsData = {
  Programming: [
    { name: "Python", level: 80, icon: FaPython, color: "#3776ab" },
    { name: "Java", level: 75, icon: FaJava, color: "#ea580c" },
    { name: "C / C++", level: 70, icon: SiCplusplus, color: "#00599c" },
    { name: "TypeScript", level: 80, icon: SiTypescript, color: "#3178c6" },
    { name: "JavaScript (ES6)", level: 85, icon: FaJs, color: "#eab308" },
    { name: "PHP (PDO)", level: 80, icon: FaPhp, color: "#6366f1" },
    { name: "Dart", level: 70, icon: SiDart, color: "#0284c7" },
    { name: "SQL", level: 85, icon: FaDatabase, color: "#f59e0b" }
  ],
  Frameworks: [
    { name: "Next.js", level: 80, icon: SiNextdotjs, color: "#0f172a", darkColor: "#f8fafc" },
    { name: "React.js", level: 80, icon: FaReact, color: "#0ea5e9" },
    { name: "Node.js", level: 75, icon: FaNodeJs, color: "#16a34a" },
    { name: "Tailwind CSS", level: 80, icon: SiTailwindcss, color: "#06b6d4" },
    { name: "Prisma ORM", level: 80, icon: SiPrisma, color: "#2d3748", darkColor: "#f8fafc" },
    { name: "Flutter", level: 75, icon: SiFlutter, color: "#0284c7" },
    { name: "JavaFX", level: 70, icon: FaJava, color: "#ea580c" }
  ],
  Cybersecurity: [
    { name: "Application Security", level: 80, icon: FaShieldAlt, color: "#10b981" },
    { name: "RBAC & Access Control", level: 85, icon: FaUserShield, color: "#6366f1" },
    { name: "Row-Level Security (RLS)", level: 80, icon: FaShieldAlt, color: "#06b6d4" },
    { name: "JWT Authentication", level: 80, icon: SiJsonwebtokens, color: "#ec4899" },
    { name: "SQLi Prevention (PDO)", level: 80, icon: FaLock, color: "#0ea5e9" },
    { name: "bcrypt & Session Auth", level: 80, icon: FaLock, color: "#a855f7" },
    { name: "Database Design (3NF)", level: 85, icon: FaProjectDiagram, color: "#f59e0b" }
  ],
  Libraries: [
    { name: "TensorFlow Lite", level: 75, icon: SiTensorflow, color: "#f97316" },
    { name: "Google ML Kit", level: 75, icon: FaBrain, color: "#3b82f6" },
    { name: "NumPy", level: 75, icon: SiNumpy, color: "#0284c7" },
    { name: "Pandas", level: 75, icon: SiPandas, color: "#6366f1" },
    { name: "Matplotlib", level: 70, icon: FaChartBar, color: "#e11d48" }
  ],
  WebDatabases: [
    { name: "HTML5", level: 80, icon: FaHtml5, color: "#e34f26" },
    { name: "CSS3", level: 75, icon: FaCss3Alt, color: "#2563eb" },
    { name: "Fetch API", level: 80, icon: FaServer, color: "#0ea5e9" },
    { name: "PostgreSQL", level: 80, icon: SiPostgresql, color: "#336791" },
    { name: "MySQL", level: 80, icon: SiMysql, color: "#0369a1" },
    { name: "MariaDB", level: 75, icon: SiMariadb, color: "#0284c7" }
  ],
  Tools: [
    { name: "Git & GitHub", level: 80, icon: FaGithub, color: "#334155", darkColor: "#f8fafc" },
    { name: "VS Code", level: 80, icon: VscCode, color: "#007acc" },
    { name: "XAMPP", level: 80, icon: SiXampp, color: "#ea580c" },
    { name: "phpMyAdmin", level: 80, icon: SiPhpmyadmin, color: "#4f46e5" },
    { name: "MS Office", level: 75, icon: FaFileWord, color: "#2563eb" }
  ]
};

export const projectsData = [
  {
    id: "chamberly-doctor",
    title: "Chamberly Doctor — Medical Chamber & Queue SaaS",
    category: "Full Stack & AppSec",
    badge: "5-Role Healthcare SaaS",
    description: "Bilingual (EN/BN) medical chamber SaaS supporting 5 role-based portals, SSE real-time queue tracking & waiting-room TV display, digital prescriptions, billing, and PostgreSQL RLS security.",
    fullDescription: "Engineered a production-grade, bilingual (English & Bangla) healthcare SaaS platform for private medical chambers in Bangladesh. Supports 5 role-based portals (Doctor, Chamber Assistant, Patient, Super Admin, Support Staff) with BMDC/NID verification, real-time queue tracking via Server-Sent Events (SSE), customizable digital prescriptions, billing analytics, and database-enforced security.",
    image: "/project-chamberly.png",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Prisma ORM", "PostgreSQL (RLS)", "JWT", "SSE", "Zod"],
    githubUrl: "https://github.com/SazzadHossin/chamberly-doctor",
    liveUrl: null,
    featured: true,
    highlights: [
      "Architected a 35-model PostgreSQL database via Prisma ORM hardened with 58 Row-Level Security (RLS) policies, 26 state-machine triggers, and 51 SQL functions.",
      "Implemented application security controls including HTTP-only JWT cookies, bcrypt hashing, Zod input validation, rate limiting, private KYC document streaming, and a 15-minute OTP patient record consent engine.",
      "Built SSE real-time live queue tracking with a waiting-room TV display board, customizable A4 digital prescription builder, chamber/leave conflict handling, and fee billing analytics."
    ]
  },
  {
    id: "rfid-inventory",
    title: "RFID-Based Yarn Inventory Management System",
    category: "Full Stack & AppSec",
    badge: "Internship @ Logic Software Ltd",
    description: "Enterprise-grade yarn inventory platform engineered during internship at Logic Software Ltd, automating procurement, warehouse receiving, stock control, production issuance, and returns.",
    fullDescription: "Engineered an enterprise-grade RFID-Based Yarn Inventory Management System (IMS) during a 3-month Software Engineering internship at Logic Software Ltd. Built around a normalized 3NF MySQL schema with transactional triggers, views, and multi-portal role-based security.",
    image: "/project-rfid.png",
    technologies: ["PHP (PDO)", "MySQL", "HTML5", "CSS3", "JavaScript (ES6)", "Fetch API", "Git"],
    githubUrl: "https://github.com/SazzadHossin/rfid-based-yarn-inventory-management-system",
    liveUrl: null,
    featured: true,
    highlights: [
      "Architected a 3NF MySQL database comprising 27 tables, 18 triggers, and 5 views with transactional integrity across 3 role-based portals (Administrator, Inventory Officer, Supplier).",
      "Implemented application security controls including Role-Based Access Control (RBAC), bcrypt password hashing, PDO prepared statements for SQL injection protection, session authentication, and audit trails.",
      "Automated end-to-end yarn workflows covering procurement, warehouse receiving, stock control, production issuance, and returns."
    ]
  },
  {
    id: "fishfresh-scanner",
    title: "FishFresh Scanner",
    category: "AI & Mobile",
    badge: "On-Device Edge AI",
    description: "Offline-first Flutter (Material 3) mobile app classifying 4 fish freshness classes (Fresh/Stale Rui and Tilapia) via on-device TensorFlow Lite inference and EfficientNetB0.",
    fullDescription: "Collaborated in a 3-member team to develop an offline-first Flutter (Material 3) mobile application for real-time fish freshness classification across 4 classes (Fresh/Stale Rui and Tilapia) using on-device deep learning and out-of-distribution filtering.",
    image: "/project-fishfresh.png",
    technologies: ["Flutter", "Dart", "TensorFlow Lite", "EfficientNetB0", "MobileNetV2", "Google ML Kit", "CNN"],
    githubUrl: "https://github.com/SazzadHossin/fishfresh-scanner",
    liveUrl: null,
    featured: true,
    highlights: [
      "Benchmarked EfficientNetB0 against MobileNetV2 (99% accuracy, 0.99 F1-score) and deployed EfficientNetB0 achieving 100% validation accuracy and a 1.00 F1-score.",
      "Integrated Google ML Kit on-device object detection for out-of-distribution (OOD) image filtering prior to 224x224 CNN classification.",
      "Built an offline-first Material 3 interface in Flutter for instant field evaluation without internet dependency."
    ]
  },
  {
    id: "blood-donation",
    title: "Blood Donation Management System",
    category: "Full Stack",
    badge: "3-Role Health Portal",
    description: "A 3-role web platform (Admin, Donor, Patient) managing blood inventory, donation scheduling, request tracking, and reporting with authentication and password recovery.",
    fullDescription: "Built a complete 3-role community health web platform connecting Administrators, Donors, and Patients. Supports live blood inventory tracking, donation scheduling, emergency request workflows, reporting, user authentication, and password recovery.",
    image: "/project-blood.png",
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/SazzadHossin/Blood-Donation-Management-System",
    liveUrl: null,
    featured: true,
    highlights: [
      "Designed role-separated workflows across Admin, Donor, and Patient portals.",
      "Implemented blood inventory management, donation scheduling, request tracking, and reporting.",
      "Built complete user authentication and password recovery flows."
    ]
  },
  {
    id: "agriculture-analysis",
    title: "Agriculture Demand & Supply Analysis System",
    category: "Database & Analytics",
    badge: "22-Table Relational DB",
    description: "PHP/MySQL web platform backed by a 22-table relational database for analyzing crop demand, price elasticity, warehouse stock, and regional market trends.",
    fullDescription: "Collaborated in a group project to architect and build a PHP/MySQL analytical web platform supported by a 22-table relational database schema to model crop demand, price elasticity, warehouse inventory, and market trends.",
    image: "/project-rfid.png",
    technologies: ["PHP", "MySQL", "SQL", "HTML5", "CSS3", "Data Modeling"],
    githubUrl: "https://github.com/Fairooz29/Dbms_Group_11_",
    liveUrl: null,
    featured: false,
    highlights: [
      "Modeled a normalized 22-table relational database in MySQL for agricultural production and distribution.",
      "Built analytical SQL queries for crop demand, price elasticity, warehouse stock, and market trend insights.",
      "Delivered a structured PHP web interface for exploring regional market metrics."
    ]
  },
  {
    id: "red-crescent-system",
    title: "Bangladesh Red Crescent Society Management System",
    category: "Software Engineering",
    badge: "4th Place / 67 Teams @ IUB TechFest",
    description: "JavaFX desktop application built with OOP and UML modeling; developed Treasurer and Member Management modules and secured 4th place among 67 teams at IUB TechFest.",
    fullDescription: "Collaborated in a team to engineer a JavaFX desktop application adhering to Object-Oriented Programming (OOP) principles and UML system modeling. Secured 4th place among 67 competing teams at the IUB TechFest.",
    image: "/project-blood.png",
    technologies: ["Java", "JavaFX", "OOP Principles", "UML"],
    githubUrl: "https://github.com/SazzadHossin/OOP_Bangladesh_Red_Crescent_Society-main",
    liveUrl: null,
    featured: false,
    highlights: [
      "Developed 2 core application modules: Treasurer Management and Member Management.",
      "Applied strict OOP principles (Encapsulation, Inheritance, Polymorphism) and UML architecture modeling.",
      "Secured 4th place among 67 teams at the IUB TechFest."
    ]
  }
];

export const educationData = [
  {
    institution: "Bangladesh University of Professionals (BUP)",
    degree: "Masters in Cyber Security (Professional)",
    duration: "2027 – Present",
    location: "Dhaka, Bangladesh",
    badgeLabel: "Program",
    badgeValue: "Weekend",
    isCurrent: true,
    description: "Pursuing graduate specialization in Cyber Security, building on Software Engineering and Application Security foundations to focus on secure systems, threat defense, and cyber resilience.",
    coursework: [
      "Cyber Security Foundations",
      "Application & Software Security",
      "Network & Systems Security",
      "Access Control & Risk Management"
    ],
    achievements: [
      "Admitted to the Masters in Cyber Security (Professional) program at BUP.",
      "Expanding practical AppSec skills (RBAC, secure coding, authentication) into graduate-level cybersecurity."
    ]
  },
  {
    institution: "Independent University, Bangladesh (IUB)",
    degree: "BSc in Computer Science and Engineering (CSE)",
    duration: "Graduated: 2026",
    location: "Dhaka, Bangladesh",
    badgeLabel: "CGPA",
    badgeValue: "3.17 / 4.00",
    isCurrent: false,
    description: "Completed undergraduate studies in Computer Science and Engineering with strong hands-on experience in Full Stack Web Development, Database Design, AI/Computer Vision, and Software Engineering.",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java)",
      "Database Management Systems (MySQL)",
      "Web Technologies & Full Stack Dev",
      "Software Engineering & Architecture",
      "Artificial Intelligence & Machine Learning",
      "Operating Systems & Computer Networks"
    ],
    achievements: [
      "Secured 4th place among 67 teams at IUB TechFest with the BDRCS JavaFX Management System.",
      "Completed a 3-month Software Engineering internship at Logic Software Ltd.",
      "Authored and submitted an undergraduate research paper in applied AI & Computer Vision."
    ]
  }
];

export const schoolEducationData = [
  {
    level: "Higher Secondary Certificate (HSC)",
    institution: "Govt. Azizul Haque College, Bogura",
    year: "2020",
    result: "GPA: 5.00 / 5.00"
  },
  {
    level: "Secondary School Certificate (SSC)",
    institution: "BIAM Model School and College, Bogura",
    year: "2018",
    result: "GPA: 5.00 / 5.00"
  }
];

export const researchProjectsData = [
  {
    id: "res-02",
    projectNumber: "Research Project 01",
    title: "Automated Freshness Detection of Rui and Tilapia Fish Using Smartphone-Based Computer Vision on a Primary Dataset",
    year: "2026",
    status: "Manuscript Submitted & Refined",
    description: "Authored and submitted a research paper developing a smartphone-based computer vision system for automatic freshness detection of Rui and Tilapia fish on a custom primary dataset; analyzed peer-reviewer feedback to refine methodology and manuscript quality.",
    technologies: ["Computer Vision", "EfficientNetB0", "Primary Dataset", "Mobile Edge AI", "TensorFlow Lite"],
    domain: "Computer Vision & Edge AI"
  },
  {
    id: "res-01",
    projectNumber: "Research Project 02",
    title: "Sustainable IoT Based Agricultural Supply Chain Management with AI-Driven Forecasting System",
    year: "2025",
    status: "Ongoing AI/ML Research",
    description: "Designed an IoT-enabled agricultural supply chain management system integrated with AI-driven forecasting to improve production planning, logistics, inventory management, and demand prediction.",
    technologies: ["IoT Systems", "Artificial Intelligence", "Demand Forecasting", "Supply Chain Architecture", "Machine Learning"],
    domain: "AI & Supply Chain IoT"
  },
  {
    id: "res-03",
    projectNumber: "Research Project 03",
    title: "Miniature Weather Station for Agriculture",
    year: "2024",
    status: "Applied IoT Prototype",
    description: "Built a compact weather station capable of collecting temperature, humidity, rainfall, and wind speed data for local agricultural monitoring and smart farming applications.",
    technologies: ["IoT Hardware", "Microcontrollers", "Environmental Sensors", "Telemetry Data", "Smart Agriculture"],
    domain: "IoT & Smart Farming"
  }
];

export const certificationsData = [
  {
    id: "cert-git",
    title: "Career Essentials in GitHub Professional Certificate",
    issuer: "GitHub & LinkedIn",
    date: "Feb 2025",
    description: "Professional Git version control, GitHub team collaboration, branching workflows, pull requests, and CI/CD automation practices.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/827cc65f0d730ba84f01fd6419b59313f07693e6d15a126741133b61b82fdff2",
    skills: ["Git Workflow", "GitHub", "Version Control", "Collaboration"],
    provider: "GitHub"
  },
  {
    id: "cert-pm",
    title: "Career Essentials in Project Management",
    issuer: "Microsoft & LinkedIn",
    date: "Jan 2025",
    description: "Agile methodologies, Scrum sprint planning, risk management, software release cycles, and cross-functional team coordination.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/b112a327e4a7d867f9cf8fdef3d40cc2d6c24c48de6278ab924914b0919cfce7",
    skills: ["Agile/Scrum", "Project Planning", "SDLC Management", "Risk Control"],
    provider: "Microsoft"
  },
  {
    id: "cert-genai",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn",
    date: "Dec 2024",
    description: "Comprehensive understanding of Large Language Models (LLMs), Generative AI fundamentals, prompt engineering, and ethical AI integration.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/0b61c70e13d288653501d66c169606d5f0646e7652178abf575d923916b5b759",
    skills: ["Generative AI", "LLM Integration", "Prompt Engineering", "Responsible AI"],
    provider: "Microsoft"
  },
  {
    id: "cert-sd",
    title: "Career Essentials in Software Development",
    issuer: "Microsoft & LinkedIn",
    date: "Dec 2024",
    description: "Core software engineering principles, full-stack software development lifecycle, OOP design patterns, and maintainable system architecture.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/abf6143b54e98280a99b65861edd8f1b686c36ad8fddf080c26040e43a9249cc",
    skills: ["Software Engineering", "Full Stack Dev", "OOP Architecture", "SDLC"],
    provider: "Microsoft"
  },
  {
    id: "cert-data",
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft & LinkedIn",
    date: "Dec 2024",
    description: "Data modeling, statistical aggregations, SQL query optimization, data cleaning, and business intelligence reporting workflows.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/22596ad6c782fd5bcb5e18eef0191cf725f619bea8672d7432675c67647f5024",
    skills: ["Data Analysis", "SQL", "Data Modeling", "Visualization"],
    provider: "Microsoft"
  }
];

export const fallbackGithubStats = {
  username: "SazzadHossin",
  publicRepos: null,
  starsEarned: null,
  followers: null,
  following: null,
  topLanguages: []
};

export const fallbackLeetcodeStats = {
  username: "Sazzad_Hossin",
  totalSolved: null,
  easySolved: null,
  mediumSolved: null,
  hardSolved: null,
  ranking: null,
  acceptanceRate: null
};
