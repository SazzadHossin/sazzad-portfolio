import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPhp, FaPython, FaJava, FaGitAlt, FaGithub,
  FaDatabase, FaBrain, FaChartBar, FaFileWord, FaFileExcel, FaFilePowerpoint
} from 'react-icons/fa';
import { 
  SiExpress, SiMysql, SiCplusplus, SiNumpy, SiPandas
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

export const personalDetails = {
  name: "Md. Sazzad Hossin",
  title: "Software Engineer | Full Stack Developer | AI Enthusiast",
  roles: [
    "Software Engineer",
    "Computer Science and Engineering Graduate Candidate",
    "Full Stack Web Developer",
    "AI & Machine Learning Researcher"
  ],
  location: "Dhaka, Bangladesh",
  institution: "Independent University, Bangladesh (IUB)",
  degree: "BSc in Computer Science and Engineering",
  cgpa: "3.20 / 4.00",
  email: "sazzadhossinsojib21@gmail.com",
  phone: "+880 1725-388973",
  phoneTel: "tel:+8801725388973",
  github: "https://github.com/SazzadHossin",
  linkedin: "https://linkedin.com/in/SazzadHossin",
  leetcode: "https://leetcode.com/u/Sazzad_Hossin/",
  bio: `I am a Computer Science and Engineering Graduate Candidate at Independent University, Bangladesh (IUB) with a strong interest in Software Engineering, Full Stack Web Development, Artificial Intelligence (AI), Internet of Things (IoT), and Computer Vision. I enjoy building scalable, reliable, and user-focused software solutions while applying technology to solve real-world challenges in agriculture and healthcare.`,
  stats: [
    { label: "Completed Projects", value: "10+" },
    { label: "Current CGPA", value: "3.20/4.0" },
    { label: "Tech Stack Tools", value: "15+" },
    { label: "Code Commits", value: "350+" }
  ]
};

export const skillsData = {
  Programming: [
    { name: "Python", level: 80, icon: FaPython, color: "#3776ab" },
    { name: "Java", level: 75, icon: FaJava, color: "#5382a1" },
    { name: "C / C++", level: 70, icon: SiCplusplus, color: "#00599c" },
    { name: "JavaScript", level: 80, icon: FaJs, color: "#f7df1e" },
    { name: "PHP", level: 75, icon: FaPhp, color: "#777bb4" }
  ],
  Frameworks: [
    { name: "React.js", level: 75, icon: FaReact, color: "#61dafb" },
    { name: "Node.js", level: 70, icon: FaNodeJs, color: "#339933" }
  ],
  Libraries: [
    { name: "NumPy", level: 75, icon: SiNumpy, color: "#013243" },
    { name: "Pandas", level: 75, icon: SiPandas, color: "#150458" },
    { name: "Matplotlib", level: 70, icon: FaChartBar, color: "#e34f26" }
  ],
  WebTechnologies: [
    { name: "HTML5", level: 80, icon: FaHtml5, color: "#e34f26" },
    { name: "CSS3", level: 75, icon: FaCss3Alt, color: "#1572b6" },
    { name: "JavaScript", level: 80, icon: FaJs, color: "#f7df1e" }
  ],
  Database: [
    { name: "MySQL", level: 80, icon: SiMysql, color: "#4479a1" },
    { name: "SQL", level: 75, icon: FaDatabase, color: "#f29111" }
  ],
  Tools: [
    { name: "Git & GitHub", level: 80, icon: FaGithub, color: "#ffffff" },
    { name: "VS Code", level: 80, icon: VscCode, color: "#007acc" },
    { name: "Microsoft Word", level: 75, icon: FaFileWord, color: "#2b579a" },
    { name: "Microsoft Excel", level: 75, icon: FaFileExcel, color: "#217346 text-emerald-400" },
    { name: "Microsoft PowerPoint", level: 70, icon: FaFilePowerpoint, color: "#d24726 text-rose-400" }
  ]
};

export const projectsData = [
  {
    id: "fishfresh-scanner",
    title: "FishFresh Scanner",
    category: "AI & Mobile",
    description: "An AI-driven mobile application designed to detect and evaluate fish freshness levels in real-time using deep learning models integrated on mobile devices.",
    fullDescription: "FishFresh Scanner addresses food safety and quality assurance by employing lightweight convolutional neural network models on mobile hardware. It provides instant freshness scoring, spoilage indicator detection, and species identification offline using on-device ML.",
    image: "/project-fishfresh.png",
    technologies: ["Flutter", "TensorFlow Lite", "Google ML Kit", "Python", "Computer Vision"],
    githubUrl: "https://github.com/SazzadHossin/FishFresh-Scanner",
    liveUrl: "https://github.com/SazzadHossin/FishFresh-Scanner",
    featured: true,
    highlights: [
      "Integrated TensorFlow Lite CNN model optimized for mobile edge inference.",
      "Used Google ML Kit for real-time camera stream processing and bounding box estimation.",
      "Calculated freshness metrics with high accuracy on primary datasets."
    ]
  },
  {
    id: "rfid-inventory",
    title: "RFID-Based Yarn Inventory Management System",
    category: "Full Stack & IoT",
    description: "An automated enterprise inventory tracking system leveraging RFID hardware scans and full-stack web dashboard for real-time textile stock auditing.",
    fullDescription: "Designed for textile manufacturing units, this system streams real-time RFID scanner events to a centralized Node.js/Express server. It eliminates manual inventory counting error, automates stock level alerts, and displays interactive usage trends.",
    image: "/project-rfid.png",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS", "REST API"],
    githubUrl: "https://github.com/SazzadHossin/RFID-Yarn-Inventory-System",
    liveUrl: "https://github.com/SazzadHossin/RFID-Yarn-Inventory-System",
    featured: true,
    highlights: [
      "Architected RESTful endpoints in Express to handle bulk RFID scan events.",
      "Designed normalized relational database schemas in MySQL for raw yarn batches.",
      "Built responsive React dashboard with chart visualizations for real-time telemetry."
    ]
  },
  {
    id: "blood-donation",
    title: "Blood Donation Management System",
    category: "Full Stack",
    description: "A community health portal linking urgent blood seekers with registered donors, featuring geolocation filtering and live availability status.",
    fullDescription: "A lifesaving web application created to streamline emergency blood requests. It matches patient blood group requirements with nearby donors and certified blood banks, managing requests from submission to successful donation record.",
    image: "/project-blood.png",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "JWT Auth", "CSS Modules"],
    githubUrl: "https://github.com/SazzadHossin/Blood-Donation-Management-System",
    liveUrl: "https://github.com/SazzadHossin/Blood-Donation-Management-System",
    featured: true,
    highlights: [
      "Implemented secure JWT user authentication for donors and healthcare administrators.",
      "Developed fast spatial queries in MySQL to locate nearest matching donors.",
      "Designed clean, responsive emergency notification alerts for urgent blood needs."
    ]
  },
  {
    id: "agriculture-analysis",
    title: "Agriculture Demand & Supply Analysis System",
    category: "Database & Analytics",
    description: "A database-driven analytics platform that models crop yields, regional demand forecasts, and price fluctuation dynamics across Bangladesh.",
    fullDescription: "This analytical tool processes historical agricultural production metrics, seasonal weather indices, and regional market pricing. Using advanced SQL aggregations and stored procedures, it assists planners in mitigating supply chain bottlenecks.",
    image: "/project-rfid.png",
    technologies: ["MySQL", "SQL Stored Procedures", "Database Design", "Data Visualization", "Python"],
    githubUrl: "https://github.com/SazzadHossin/Agriculture-Demand-Supply-Analysis",
    liveUrl: "https://github.com/SazzadHossin/Agriculture-Demand-Supply-Analysis",
    featured: false,
    highlights: [
      "Engineered complex SQL analytical queries with indexing for rapid report generation.",
      "Modelled multi-table relational schema for crop types, district hubs, and historical prices.",
      "Exported dynamic report summaries for market trend forecasting."
    ]
  },
  {
    id: "red-crescent-system",
    title: "Bangladesh Red Crescent Society Management System",
    category: "Software Engineering",
    description: "An Object-Oriented Desktop application built in Java for administrative management of volunteers, relief disaster events, and resource inventory.",
    fullDescription: "Constructed adhering strictly to Object-Oriented Programming (OOP) principles and design patterns. The application coordinates disaster relief logistics, volunteer dispatch schedules, and donation inventory tracking.",
    image: "/project-blood.png",
    technologies: ["Java", "OOP Principles", "JavaFX / Swing", "Software Architecture"],
    githubUrl: "https://github.com/SazzadHossin/BDRCS-Management-System",
    liveUrl: "https://github.com/SazzadHossin/BDRCS-Management-System",
    featured: false,
    highlights: [
      "Applied OOP principles (Polymorphism, Encapsulation, Inheritance) for robust module separation.",
      "Created volunteer management workflow with role-based permission control.",
      "Built clean desktop graphical user interface with event logging capabilities."
    ]
  }
];

export const educationData = [
  {
    institution: "Independent University, Bangladesh (IUB)",
    degree: "Bachelor of Science in Computer Science and Engineering",
    duration: "2021 - Present (Graduate Candidate)",
    location: "Dhaka, Bangladesh",
    cgpa: "3.20 / 4.00",
    description: "Specializing in Software Engineering, Artificial Intelligence, and Database Systems. Active participant in coding competitions, research projects, and technical builds.",
    coursework: [
      "Data Structures & Algorithms",
      "Object Oriented Programming (Java)",
      "Database Management Systems (MySQL)",
      "Web Technologies & Full Stack Dev",
      "Software Engineering & Architecture",
      "Artificial Intelligence & Machine Learning",
      "Operating Systems & Computer Networks"
    ],
    achievements: [
      "Maintained consistent academic standing across core CS courses.",
      "Engineered multiple end-to-end capstone systems in IoT, AI, and Full Stack Web Dev.",
      "Completed undergraduate thesis/research projects in Smart Agriculture & AI."
    ]
  }
];

export const researchProjectsData = [
  {
    id: "res-01",
    projectNumber: "Research Project 01",
    title: "Sustainable IoT Based Agricultural Supply Chain Management with AI-Driven Forecasting System",
    year: "2025",
    description: "Designed an IoT-enabled agricultural supply chain management system integrated with AI-driven forecasting to improve production planning, logistics, inventory management, and demand prediction.",
    technologies: ["IoT Systems", "Artificial Intelligence", "Demand Forecasting", "Supply Chain Architecture", "Machine Learning"],
    domain: "AI & Supply Chain IoT"
  },
  {
    id: "res-02",
    projectNumber: "Research Project 02",
    title: "Automated Freshness Detection of Rui and Tilapia Fish Using Smartphone-Based Computer Vision on a Primary Dataset",
    year: "2026",
    description: "Developed a smartphone-based computer vision system for automatic freshness detection of Rui and Tilapia fish using a custom primary dataset and machine learning techniques.",
    technologies: ["Computer Vision", "Deep Learning", "Primary Dataset", "Mobile Edge AI", "Python / OpenCV"],
    domain: "Computer Vision & Edge AI"
  },
  {
    id: "res-03",
    projectNumber: "Research Project 03",
    title: "Miniature Weather Station for Agriculture",
    year: "2024",
    description: "Built a compact weather station capable of collecting temperature, humidity, rainfall, and wind speed data for local agricultural monitoring and smart farming applications.",
    technologies: ["IoT Hardware", "Microcontrollers", "Environmental Sensors", "Telemetry Data", "Smart Agriculture"],
    domain: "IoT & Smart Farming"
  }
];

export const certificationsData = [
  {
    id: "cert-sd",
    title: "Software Development",
    issuer: "Microsoft & LinkedIn Learning",
    description: "Mastery in core software engineering principles, full-stack software development lifecycle, OOP design patterns, and enterprise system architecture.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/abf6143b54e98280a99b65861edd8f1b686c36ad8fddf080c26040e43a9249cc",
    skills: ["Software Engineering", "Full Stack Dev", "OOP Architecture", "System Design"],
    provider: "Microsoft & LinkedIn"
  },
  {
    id: "cert-genai",
    title: "Generative AI",
    issuer: "Microsoft & LinkedIn Learning",
    description: "Comprehensive understanding of Large Language Models (LLMs), Generative AI fundamentals, prompt engineering, and ethical AI integration.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/0b61c70e13d288653501d66c169606d5f0646e7652178abf575d923916b5b759",
    skills: ["Generative AI", "LLM Integration", "Prompt Engineering", "Applied AI"],
    provider: "Microsoft & LinkedIn"
  },
  {
    id: "cert-data",
    title: "Data Analysis",
    issuer: "Microsoft & LinkedIn Learning",
    description: "Data modeling, statistical aggregations, SQL query optimization, data cleaning, and business intelligence reporting workflows.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/22596ad6c782fd5bcb5e18eef0191cf725f619bea8672d7432675c67647f5024",
    skills: ["Data Analysis", "SQL", "Statistical Analytics", "Data Visualization"],
    provider: "Microsoft & LinkedIn"
  },
  {
    id: "cert-pm",
    title: "Project Management",
    issuer: "Microsoft & LinkedIn Learning",
    description: "Agile methodologies, Scrum sprint planning, risk management, software release cycles, and cross-functional team coordination.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/b112a327e4a7d867f9cf8fdef3d40cc2d6c24c48de6278ab924914b0919cfce7",
    skills: ["Agile/Scrum", "Project Planning", "SDLC Management", "Sprint Execution"],
    provider: "Microsoft & LinkedIn"
  },
  {
    id: "cert-git",
    title: "GitHub & Version Control",
    issuer: "Microsoft & LinkedIn Learning",
    description: "Professional Git version control, GitHub team collaboration, branching strategies, code review practices, and CI/CD automation.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/827cc65f0d730ba84f01fd6419b59313f07693e6d15a126741133b61b82fdff2",
    skills: ["Git Workflow", "GitHub Actions", "Version Control", "DevOps Basics"],
    provider: "Microsoft & LinkedIn"
  }
];

export const fallbackGithubStats = {
  username: "SazzadHossin",
  publicRepos: 18,
  totalCommits: 384,
  starsEarned: 42,
  followers: 28,
  following: 32,
  contributionsThisYear: 310,
  contributionStreak: "14 Days",
  topLanguages: [
    { name: "JavaScript / React", percentage: 42, color: "#f7df1e" },
    { name: "Python / AI", percentage: 28, color: "#3572A5" },
    { name: "Java", percentage: 18, color: "#b07219" },
    { name: "HTML/CSS/PHP", percentage: 12, color: "#e34c26" }
  ]
};

export const fallbackLeetcodeStats = {
  username: "Sazzad_Hossin",
  totalSolved: 145,
  easySolved: 72,
  mediumSolved: 61,
  hardSolved: 12,
  ranking: "Top 18%",
  globalRanking: "124,512",
  contestRating: "1,540",
  acceptanceRate: "68.4%"
};
