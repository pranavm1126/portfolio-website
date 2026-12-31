export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  backendGithub?: string;
  live?: string;
  api?: string;
  year: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  name: "Pranav Magdum",
  role: "Software Developer",
  tagline:
    "I build thoughtful, responsive web applications across the frontend and full stack.",
  about:
    "Final-year B.Tech Computer Engineering student with hands-on experience in React.js, TypeScript, JavaScript, Python, REST APIs, and AI-assisted development. I combine engineering fundamentals with strong UI, media, and bilingual communication skills.",
  location: "Sangli, Maharashtra, India",
  availability: "Open to remote and contract opportunities",
  email: "pranavmagdum1100@gmail.com",
  phone: "+91 9850969924",
  social: {
    github: "https://github.com/pranavm1126",
    linkedin: "https://www.linkedin.com/in/pranav-magdum11/",
  },
  projects: [
    {
      title: "Stayfinder - Airbnb Clone",
      description:
        "Full-stack property booking platform with search and filtering, interactive listings, JWT authentication, and responsive booking experiences.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      github: "https://github.com/pranavm1126/airbnb-clone-prj",
      backendGithub: "https://github.com/pranavm1126/airbnb-clone-prj2",
      live: "https://airbnb-clone-prj.vercel.app",
      api: "https://airbnb-clone-prj2-1.onrender.com",
      year: "2026",
    },
    {
      title: "Estate India - Real Estate Platform",
      description:
       "Full-stack real estate platform for buying and renting properties across India, featuring advanced search filters, property listings, saved properties, viewing appointments, secure authentication, and user dashboards.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
      github: "https://github.com/pranavm1126/Real-state-Platform",
      live: "https://frontend-q3ev.vercel.app/",
      year: "2026",
    },
    {
      title: "Dr. Magdum Children's Clinic",
      description:
        "Responsive pediatric healthcare website for a Sangli clinic, featuring detailed services, doctor information, facilities, gallery, FAQs, contact channels, and a secure inquiry API.",
      tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/pranavm1126/magdumchildrensclinic.com",
      live: "https://magdumchildrensclinic.com/",
      year: "2026",
    },
    {
      title: "Saffron & Oak Digital QR Menu",
      description:
        "Mobile-first digital restaurant menu with a universal shared QR code, instant search, category navigation, dietary filters, and detailed dish preparation options.",
      tech: ["React", "Vite", "qrcode.react", "Lucide React"],
      github: "https://github.com/pranavm1126/qr-menu-ordering",
      live: "https://qr-menu-ordering-2wy2.vercel.app/",
      year: "2026",
    },
    {
      title: "Pocket Tracker",
      description:
        "Personal expense tracker with browser-local storage for transactions, currency preferences, and monthly budgets, providing a private account-free budgeting experience.",
      tech: ["React", "TypeScript", "Vite", "Lucide React", "Local Storage"],
      github: "https://github.com/pranavm1126/pocket-tracker-login",
      live: "https://pocket-tracker-login.vercel.app/",
      year: "2026",
    },
  ] as Project[],
  experience: [
    {
      role: "Full Stack Development Intern",
      company: "Sapphire IQ",
      period: "15 Dec 2026 – Present (6-month program)",
      description:
    "Gaining hands-on experience in full-stack web development through practical projects and industry mentorship.",
      highlights: [
     "Developing responsive web applications using React.js, JavaScript, HTML, and CSS.",
     "Building RESTful APIs and managing databases using Node.js, Express.js, and MongoDB.",
     "Working with Git, API integration, debugging, and modern software development practices.",
      ],
    },
    {
      role: "Media Head",
      company: "Walchand Institute of Technology, Solapur",
      period: "2024-2026",
      description:
        "Leading media and publicity for college events through social content, print and promotional design, and video editing.",
      highlights: [
        "Lead social media content, print materials, promotional designs, and video editing for college events.",
        "Produce bilingual content in English and Marathi, including Devanagari script, under tight event deadlines.",
      ],
    },
    {
      role: "Content Creator & Video Editor",
      company: "Freelance",
      period: "2023-2026",
      description:
        "Creating engaging social media content and promotional assets for digital audiences.",
      highlights: [
        "Deliver social media creatives and promotional designs using Canva.",
        "Edit short-form promotional videos using CapCut.",
        "Use Midjourney to create supporting visual concepts and campaign imagery.",
      ],
    },
  ] as ExperienceItem[],
  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Tailwind CSS", "Responsive UI Design"],
    },
    {
      category: "Backend & Cloud",
      items: ["FastAPI", "REST APIs", "Node.js", "Express", "MongoDB", "Python"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Claude", "Antigravity", "Vercel"],
    },
    {
      category: "Data & AI",
      items: ["ML Fundamentals", "NumPy", "Pandas", "Google Looker Studio"],
    },
  ] as SkillGroup[],
};
