export interface PersonalInfo {
  name: string;
  role: string;
  role_description: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  image: string;
  cv: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  image: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export const personalInfo: PersonalInfo = {
  name: "Yahia Mohamed",
  role: "Junior Software Engineer",
  role_description: "Software Engineer at Geidea",
  bio: "Junior Software Engineer passionate about building intelligent, AI‑driven solutions and sleek web apps — always learning, innovating, and pushing my coding skills further.",
  email: "yahia.edu500@gmail.com",
  github: "https://github.com/Yahia0mohamed",
  linkedin: "https://www.linkedin.com/in/0yr003/",
  image: "/assets/myIMG.jpg",
  cv:"/Yahia_Mohamed_resume.pdf",
};

export const projects: Project[] = [
  {
    title: "Thotron – AI-NVC (Graduation Project – Grade: A+)",
    description:
      "AI-powered video editing platform with manual and automated editing. Features timeline-based editing and AI video generation via YouTube API. Fine-tuned LLaMA 3.2 1B, integrated T5 for transcript analysis, and generated structured PDFs. Built with React, .NET, MongoDB, and Docker.",
    tech: ["React", ".NET", "MongoDB", "Docker", "LLaMA 3.2", "T5"],
    github: "https://github.com/Thotron-AI-Narrated-Video-Compilation",
    live: "https://thotron-ai-nvc.netlify.app/",
    image: "/assets/Thotron.jpg",
  },
  {
    title: "MIMO – BIM Automation Assistant",
    description:
      "Developed for Mimar Group in the engineering and architecture sector, MIMO is a desktop AI assistant for Autodesk Revit that automates element naming in BIM workflows. The application leverages LLaMA 3.2 1B with RAG (Retrieval-Augmented Generation) techniques to generate context-aware, standards-compliant names, significantly reducing manual effort for architectural teams and streamlining project documentation processes.",
    tech: ["WPF","Python", "LLaMA 3.2", "RAG", "Autodesk Revit API"],
    github: "#",
    live: "#",
    image: "/assets/MIMO.jpg",
  },
  {
    title: "Linkee – Social Media Platform",
    description:
      "Scalable social media platform with real-time interaction features. Includes authentication, posting, chat, and profile management. Built with Django and MS SQL for performance and scalability.",
    tech: ["Django", "MS SQL", "WebSockets","HTML","CSS", "JavaScript"],
    github: "https://github.com/baherjr/DEPI_SOCIAL_PROJECT",
    live: "#",
    image: "/assets/Linkee.jpg",
  },
  {
    title: "Ejaar – Car Rental Platform",
    description:
      "Car rental platform with booking management, vehicle listings, and user verification. Geolocation tracking, and secure payment gateway.",
    tech: ["Flutter", "Firebase", "FastAPI", "Stripe API"],
    github: "https://github.com/Yahia0mohamed/Ejaar_car_rental_app",
    live: "#",
    image: "/assets/ejar_animation.gif",
  },
  {
    title: "Portfolio Website",
    description:
      "Modern animated portfolio built with React, Tailwind CSS, and GSAP for smooth and dynamic user experience.",
    tech: ["React", "Tailwind CSS", "JavaScript","GSAP"],
    github: "https://github.com/Yahia0mohamed/portfolio",
    live: "#",
    image: "/assets/myPortfolio.jpg",
  },
  {
    title: "Nexus Agent CLI",
    description:
      "Command-line application with multiple agents for code review, bug fixing, code generation, documentation, and error explanation. Built with LangChain for orchestration and Gemini API as the core LLM.",
    tech: ["Python", "LangChain", "Gemini API", "CLI"],
    github: "https://github.com/Yahia0mohamed/NEXUS",
    live: "#",
    image: "/assets/NEXUS - system architure.svg",
  },

];

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Geidea",
    period: "Feb 2025 — Present",
    description:
      "Working on a multi-tenant Fin-Tech platform, shipping production-grade features across our portals. Designed and integrated scalable Angular services and route guards to enforce role-based access control and roles isolation.",
  },
  {
    role: "Frontend Engineering Intern",
    company: "Geidea",
    period: "Sep 2025 — Feb 2025",
    description:
      "Improved Angular build performance by 51% through lazy loading, removing unused modules, and reducing bundle size. Led and owned the micro-frontend to SPA migration, successfully upgrading Angular from v16 to v18, optimizing the build time to achieve a 45% faster build time, reducing over-engineering, and enhancing runtime performance and developer productivity by 30%. Built delta features and UI components to align a modern Angular SPA with a legacy system, reducing inconsistencies during consolidation. sRefactored unstructured modules, improving maintainability and feature stability.",
  },
  {
    role: "Software Engineer",
    company: "Mimar Architecture and Engineering",
    period: "Mar 2025 — Jul 2025",
    description:
      "Developed MIMO, a WPF desktop tool for KPI tracking and automated architectural model naming in Autodesk Revit using RAG. Optimized AI-driven naming system, reducing response time from 15 seconds to 1 second and improving standards compliance.",
  },
  {
    role: "Data Engineering Trainee",
    company: "DEPI",
    period: "Apr 2024 — Sep 2024",
    description:
      "Gained hands-on experience with Database and Data Warehousing concepts. Implemented ETL pipelines, performed data analysis and cleansing, and worked with Hugging Face and pretrained machine learning models.",
  },
];