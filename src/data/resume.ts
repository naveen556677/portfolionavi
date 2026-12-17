export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  features: string[];
  metrics?: string[];
  liveUrl?: string;
  githubUrl?: string;
  mockupType: 'browser' | 'mobile';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  duration?: string;
  description: string;
  skills: string[];
}

export interface CoreStrength {
  id: string;
  iconName: 'Smartphone' | 'MapPin' | 'CreditCard' | 'Cpu';
  title: string;
  description: string;
}

export interface ResumeData {
  name: string;
  title: string;
  roleBadge: string;
  resumeUrl: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    linkedinUsername: string;
    github: string;
    githubUsername: string;
    whatsapp: string;
  };
  coreStrengths: CoreStrength[];
  skills: {
    frontend: string[];
    backend: string[];
    apisCloud: string[];
    tools: string[];
    coreCompetencies: string[];
  };
  marqueeSkills: string[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
}

export const resumeData: ResumeData = {
  name: "Naveenkumar S",
  title: "Software Developer",
  roleBadge: "React.js • React Native • Next.js Specialist",
  resumeUrl: "/Naveenkumar_S_Resume.pdf",
  summary:
    "Software Developer with 1.5+ years of hands-on experience in building scalable, responsive web applications and cross-platform mobile apps using React.js, React Native, and Next.js. Proven track record in developing real-time logistics and e-commerce platforms with production integrations including Google Maps API, Razorpay Payment Gateway, Delhivery Logistics API, and Firebase Push Notifications. Expert in handling complex state management using Redux and Redux-Saga, and managing collaborative workflows via GitLab and SourceTree.",
  contact: {
    email: "naveenkumar0556677@gmail.com",
    phone: "+91 7604840195",
    location: "Namakkal, Tamil Nadu, India",
    linkedin: "https://linkedin.com/in/naveenkumar-s-6734b332b",
    linkedinUsername: "naveenkumar-s-6734b332b",
    github: "https://github.com/naveen556677",
    githubUsername: "naveen556677",
    whatsapp: "https://wa.me/917604840195",
  },
  coreStrengths: [
    {
      id: "cross-platform",
      iconName: "Smartphone",
      title: "Cross-Platform Mobile & Web",
      description:
        "Building unified digital experiences with React Native for iOS/Android apps and Next.js / React.js for fast, accessible web platforms.",
    },
    {
      id: "live-tracking",
      iconName: "MapPin",
      title: "Live Tracking & WebSockets",
      description:
        "Developing real-time logistics ecosystems utilizing Google Maps API for route tracking and WebSockets for instantaneous bidirectional data flow.",
    },
    {
      id: "payment-logistics",
      iconName: "CreditCard",
      title: "Payment & Logistics Pipelines",
      description:
        "Integrating mission-critical gateways including Razorpay, Zoho Billing, Delhivery Logistics API, and Firebase Cloud Messaging push alerts.",
    },
    {
      id: "state-architecture",
      iconName: "Cpu",
      title: "Resilient State Management",
      description:
        "Architecting robust UI components and managing complex asynchronous side effects and global application state with Redux and Redux-Saga.",
    },
  ],
  skills: {
    frontend: [
      "React.js",
      "Next.js (SSR/SSG)",
      "React Native",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "SASS / SCSS",
    ],
    backend: ["Node.js", "RESTful APIs", "SQL"],
    apisCloud: [
      "Firebase Cloud Messaging (FCM)",
      "Google Maps API",
      "Razorpay API",
      "Delhivery Logistics API",
      "Zoho Billing",
      "WebSockets",
    ],
    tools: ["GitLab", "SourceTree", "Git", "GitHub", "Postman", "VS Code"],
    coreCompetencies: [
      "Cross-Platform App Development",
      "Payment Gateway Integration",
      "Live Tracking APIs",
      "State Management (Redux-Saga)",
      "Agile Collaboration",
    ],
  },
  marqueeSkills: [
    "React.js",
    "Next.js",
    "React Native",
    "TypeScript",
    "Redux",
    "Redux-Saga",
    "Google Maps API",
    "Firebase FCM",
    "Razorpay",
    "Delhivery API",
    "WebSockets",
    "Node.js",
    "SASS",
    "GitLab",
    "SourceTree",
    "SQL",
  ],
  experience: [
    {
      id: "kriha",
      role: "React.js / React Native / Next.js Developer",
      company: "Kriha IT Solutions",
      period: "2024 – Present",
      location: "India",
      highlights: [
        "Engineered and deployed production-grade web applications using React.js / Next.js and cross-platform mobile applications using React Native.",
        "Architected modular, reusable UI components and handled complex asynchronous side effects and application state using Redux and Redux-Saga.",
        "Integrated critical third-party production services including Firebase Cloud Messaging (FCM), payment gateways, and real-time logistics APIs.",
        "Managed code branching strategies and multi-developer collaborative workflows using GitLab and SourceTree in an Agile environment.",
      ],
      technologies: [
        "React.js",
        "React Native",
        "Next.js",
        "Redux-Saga",
        "Firebase",
        "GitLab",
        "SourceTree",
      ],
    },
  ],
  projects: [
    {
      id: "venba",
      title: "Venba",
      subtitle: "Transportation & Logistics Platform",
      category: "Multi-Platform Logistics Ecosystem",
      description:
        "Comprehensive end-to-end transportation and logistics management suite comprising 2 mobile applications, 2 web portals, a Super Admin management system, and a brand website.",
      tags: [
        "React Native",
        "React.js",
        "Next.js",
        "WebSocket",
        "Firebase",
        "Google Maps",
        "Zoho Billing",
      ],
      features: [
        "2 Mobile Apps (React Native) + 2 Web Portals + Super Admin Panel (React.js) + Brand Site (Next.js)",
        "Consignor & Consignee Platform: Book orders with precise pickup and drop locations via Google Maps API, plus live WebSocket chat",
        "Transporter Platform: Real-time load acceptance and live driver location tracking via Google Maps API",
        "Super Admin Website: Centralized management of subscription plans, offers, coupons, and order lifecycle",
        "Integrated Firebase Cloud Messaging (FCM) push notifications across all 6 delivery stages and Zoho Billing gateway",
      ],
      metrics: [
        "2 Mobile Apps + 3 Web Portals",
        "6 Order Notification Stages",
        "Live Driver Location Tracking",
      ],
      liveUrl: "https://venba.in", // Placeholder / domain based on project
      githubUrl: "#", // Placeholder
      mockupType: "browser",
    },
    {
      id: "em-agri",
      title: "EM Agri Goat Farm",
      subtitle: "E-Commerce Platform",
      category: "E-Commerce & Supply Chain",
      description:
        "A full-featured e-commerce platform built with Next.js for high SEO and web performance, backed by a responsive React.js administrative control center.",
      tags: [
        "Next.js",
        "React.js",
        "WebSocket",
        "Razorpay",
        "Delhivery",
        "Firebase",
      ],
      features: [
        "High-performance customer storefront built with Next.js utilizing SSR/SSG for optimized search rankings and load speeds",
        "Comprehensive administrative dashboard in React.js managing products, categories, promotional banners, and orders",
        "Secure checkout integration with Razorpay payment gateway, complete with UI state handling for success and failure flows",
        "Automated Firebase Cloud Messaging (FCM) push notifications keeping customers informed from order placement to doorstep delivery",
        "Integrated Delhivery logistics API for order fulfillment and seamless dispatch tracking",
      ],
      metrics: [
        "Fast Next.js SSR/SSG Storefront",
        "Secure Razorpay Checkout",
        "End-to-End FCM Notifications",
      ],
      liveUrl: "#", // Placeholder
      githubUrl: "#", // Placeholder
      mockupType: "browser",
    },
  ],
  education: [
    {
      id: "be",
      institution: "Paavai College of Engineering",
      degree: "Bachelor of Engineering in Computer Science",
      period: "2020 – 2024",
      location: "Namakkal, Tamil Nadu",
      score: "CGPA: 7.86",
    },
    {
      id: "hsc",
      institution: "Shinehill Academy Matric Hr. Sec. School",
      degree: "Higher Secondary Certificate (HSC)",
      period: "2019 – 2020",
      location: "Namakkal, Tamil Nadu",
      score: "Percentage: 71%",
    },
    {
      id: "sslc",
      institution: "Shinehill Academy Matric Hr. Sec. School",
      degree: "Secondary School Leaving Certificate (SSLC)",
      period: "2017 – 2018",
      location: "Namakkal, Tamil Nadu",
      score: "Percentage: 88%",
    },
  ],
  certifications: [
    {
      id: "qspiders",
      title: "Full Stack Development Certification",
      issuer: "QSpiders",
      duration: "8 Months Intensive",
      description:
        "Completed an intensive 8-month professional training program with comprehensive hands-on project experience in HTML5, CSS3, JavaScript (ES6+), React.js, Core Java, and SQL database management.",
      skills: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5 & CSS3",
        "Core Java",
        "SQL Database",
        "Full Stack Architecture",
      ],
    },
  ],
};
