export type ProjectCategory = "Frontend" | "Backend" | "Fullstack" | "Data Analytics";

export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  year: string;
  links: { live?: string; source?: string };
  featured?: boolean;
  status?: string;
  image?: string;
  categories?: ProjectCategory[];
  highlights?: string[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  location?: string;
  blurb: string;
  url?: string;
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
  details: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  description: string;
  skills: string[];
};

export type FreelanceProject = {
  title: string;
  category: string;
  description: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
  fullStack: string[];
};

export type Post = {
  title: string;
  summary: string;
  date: string;
  url: string;
  readingTime?: string;
};

export const site = {
  // =========================================================
  // PERSONAL INFORMATION
  // =========================================================

  name: "Sanjiv Chandra",
  firstName: "Sanjiv",
  url: "https://sanjivchandra.dev",

  quote: {
    text: "Transforming raw data into strategic intelligence, and engineering robust software that scales.",
    author: "Sanjiv Chandra",
  },

  profileImages: [
    "/sanjiv_avatar.jpg",
    "/sanjiv_photo.jpg",
  ],

  bannerImage: "/social-banner.gif",
  socialBannerImage: "/social-banner.gif",

  initials: "SC",

  role: "Software Engineer & Data Analyst",
  headline: "Software Engineer | Full Stack Developer | Data Analyst",

  location: "Jamshedpur, Jharkhand, India",
  timezone: "Asia/Kolkata",

  email: "sanjivchandra01@gmail.com",
  phone: "+91 7004596762",
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string) || "",

  greeting: "Hey, I'm Sanjiv",

  tagline:
    "I build modern full-stack web applications and transform high-volume data into actionable business intelligence.",

  // =========================================================
  // ABOUT
  // =========================================================

  about: [
    "I'm Sanjiv Chandra, a Computer Science and Engineering student at Centurion University of Technology and Management (CGPA: 8.4, Class of 2027) with a deep passion for full-stack software development and data analytics.",
    "My technical core spans building scalable backends with FastAPI and Python, responsive web user interfaces with React and modern CSS, and architecting reliable relational database schemas with MySQL.",
    "On the analytics front, I specialize in translating complex datasets into clear, decision-ready business intelligence using SQL, Python (Pandas, NumPy), and Power BI. Having trained at Tata Steel Ltd. on order sales analysis, I approach software and data engineering with an emphasis on measurable business impact.",
    "I am actively seeking software engineering and data analytics roles where I can contribute to mission-critical products and build solutions that matter.",
  ],

  // =========================================================
  // CURRENT STATUS
  // =========================================================

  status: {
    available: true,
    availableText: "Open to Software Engineering & Data Analytics Opportunities",
    nowLearning: "Distributed Systems • Advanced DAX • Cloud Architectures",
    nowBuilding: "InsightFlow & High-Throughput Analytics Pipelines",
    nowListening: "Deep focus lo-fi & instrumental tracks",
  },

  // =========================================================
  // SOCIAL LINKS
  // =========================================================

  socials: {
    github: "https://github.com/sanjiv-123-su",
    linkedin: "https://www.linkedin.com/in/sanjiv-chandra-a55953297/",
    twitter: "https://twitter.com/",
    email: "mailto:sanjivchandra01@gmail.com",
    resume: "/Sanjiv_Chandra_Resume.pdf",
    phone: "tel:+917004596762",
    medium: "",
    discord: "",
  },

  // =========================================================
  // EDUCATION
  // =========================================================

  education: [
    {
      institution: "Centurion University of Technology and Management",
      degree: "B.Tech in Computer Science and Engineering",
      period: "Aug 2023 – Expected May 2027",
      location: "Bhubaneswar, Odisha",
      score: "CGPA: 8.4 / 10",
      details:
        "Comprehensive coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Probability & Statistics, and Software Engineering.",
    },
  ] as Education[],

  // =========================================================
  // EXPERIENCE & VOCATIONAL TRAINING
  // =========================================================

  experience: [
    {
      company: "Tata Steel Ltd.",
      role: "Vocational Trainee — Learning & Development",
      period: "May 2026 – Jun 2026",
      location: "Jamshedpur, India",
      blurb:
        "• Completed an intensive 6-week vocational training program with the Learning & Development department at Tata Steel Ltd., Jamshedpur via Shavak Nanavati Technical Institute (SNTI).\n\n• Spearheaded the 'Order Sale Analysis' project, extracting and transforming enterprise order fulfillment and transactional datasets.\n\n• Designed analytical KPI reports evaluating order delivery turnaround, dispatch bottlenecks, and regional sales distribution to support data-driven decision-making.",
      url: "https://www.tatasteel.com/",
    },
  ] as Job[],

  // =========================================================
  // CERTIFICATIONS
  // =========================================================

  certifications: [
    {
      title: "Power BI Masterclass",
      issuer: "Skill Course E-Learning Platform (Satish Dhawale)",
      date: "Feb 2025",
      description:
        "Comprehensive mastery of Power BI, advanced DAX calculations, Power Query data transformation, star-schema data modeling, and executive KPI dashboard creation.",
      skills: ["Power BI", "DAX", "Power Query", "Data Modeling", "Business Intelligence"],
    },
    {
      title: "Master Data Analytics Course",
      issuer: "Skill Course E-Learning Platform",
      date: "2025",
      description:
        "Extensive specialization covering end-to-end analytics workflow: complex SQL querying, exploratory data analysis with Python, statistical modeling, and data visualization.",
      skills: ["SQL", "Python", "Data Cleaning", "EDA", "Statistical Analysis"],
    },
    {
      title: "Vocational Training Certification — Order Sale Analysis",
      issuer: "Tata Steel Ltd. / Shavak Nanavati Technical Institute (SNTI)",
      date: "Jun 2026",
      description:
        "Industrial training certification for enterprise data analytics on Tata Steel order and sales data, presenting findings and recommendations to L&D leadership.",
      skills: ["Business Analytics", "Order Analytics", "Executive Reporting", "Tata Steel L&D"],
    },
  ] as Certification[],

  // =========================================================
  // PROJECTS
  // =========================================================

  projects: [
    {
      title: "InsightFlow",
      blurb:
        "A full-stack workflow and analytics platform featuring a high-performance FastAPI backend, React frontend, database persistence, and clean RESTful API architecture.",
      story:
        "InsightFlow is a full-stack web application designed to streamline data processing workflows and business operations. It combines an intuitive React frontend with a high-throughput FastAPI backend written in Python.\n\nThe system implements automated request validation, secure authentication, structured error handling, and robust database operations. Developed as a major engineering project at Centurion University, InsightFlow bridges responsive user interfaces with asynchronous backend services.",
      stack: [
        "React",
        "FastAPI",
        "Python",
        "REST APIs",
        "MySQL",
        "Tailwind CSS",
        "Docker",
      ],
      year: "2026",
      links: {
        source: "https://github.com/sanjiv-123-su",
      },
      featured: true,
      image: "/project-images/insightflow.png",
      categories: ["Fullstack", "Backend", "Frontend"],
      highlights: [
        "Built modular REST API endpoints using FastAPI with Pydantic validation",
        "Engineered responsive UI components with React and modern CSS",
        "Configured relational schema design and connection pooling with MySQL",
      ],
    },

    {
      title: "Credit Risk Analytics",
      blurb:
        "Comprehensive credit risk and loan default analysis across 32,000+ financial records using Python, SQL, and an interactive Power BI risk monitoring dashboard.",
      story:
        "Credit Risk Analytics evaluates creditworthiness and default probabilities across a dataset of 32,000+ consumer loan applications. The analytical pipeline encompasses data sanitization, outlier treatment, missing value imputation, and feature engineering across credit history, debt-to-income ratios, and employment stability.\n\nUsing advanced SQL queries and Python (Pandas/NumPy), borrowers were segmented into granular risk tiers. The findings were translated into a multi-page interactive Power BI dashboard featuring dynamic drill-downs, risk concentration metrics, and default hazard warnings for credit underwriting teams.",
      stack: [
        "Python",
        "SQL",
        "Power BI",
        "Pandas",
        "NumPy",
        "Excel",
        "DAX",
      ],
      year: "2026",
      links: {
        source: "https://github.com/sanjiv-123-su",
      },
      featured: true,
      image: "/project-images/hero-dashboard.png",
      categories: ["Data Analytics", "Backend"],
      highlights: [
        "Analyzed 32,000+ loan records to pinpoint primary default drivers and exposure thresholds",
        "Engineered SQL transformations and DAX measures for real-time risk scoring",
        "Designed executive Power BI dashboard with interactive slicers and KPI heatmaps",
      ],
    },

    {
      title: "Student Accommodation Analytics",
      blurb:
        "Marketing performance, lead conversion, and booking intelligence system analyzing occupancy rates, revenue yield, and city-level demand patterns.",
      story:
        "This project provides actionable marketing and commercial intelligence for student housing operators. By modeling lead generation, inquiries, and booking transactions across multiple university cities, the analysis reveals key conversion drop-offs and seasonal demand spikes.\n\nData was preprocessed with Python, structured in MySQL tables, and modeled into Power BI dashboards to track Customer Acquisition Cost (CAC), lead-to-lease conversion velocity, room category yields, and regional profitability.",
      stack: [
        "Python",
        "SQL",
        "MySQL",
        "Power BI",
        "Pandas",
        "Business Intelligence",
      ],
      year: "2026",
      links: {
        source: "https://github.com/sanjiv-123-su",
      },
      featured: true,
      categories: ["Data Analytics"],
      highlights: [
        "Integrated multi-channel marketing inquiry data with physical booking records",
        "Mapped lead conversion funnels to identify friction points in the booking pipeline",
        "Built interactive visual reports highlighting city-wise revenue distribution and occupancy trends",
      ],
    },

    {
      title: "Tata Steel Order Sales Analysis",
      blurb:
        "Enterprise sales fulfillment analysis developed during vocational training at Tata Steel Ltd., evaluating order lifecycles and dispatch efficiency.",
      story:
        "Conducted as part of the vocational training program in Learning & Development at Tata Steel Ltd. (via SNTI Jamshedpur), this project examines order sales dynamics, fulfillment lead times, and regional dispatch efficiency.\n\nUtilizing enterprise order records, the analysis identified key variance drivers between scheduled versus actual dispatch dates, highlighted top-performing commercial sectors, and delivered decision-ready executive reporting to improve supply chain transparency.",
      stack: [
        "Python",
        "SQL",
        "Power BI",
        "Excel",
        "Business Intelligence",
      ],
      year: "2026",
      links: {
        source: "https://github.com/sanjiv-123-su",
      },
      featured: true,
      categories: ["Data Analytics"],
      highlights: [
        "Evaluated enterprise order and dispatch datasets for operational pattern discovery",
        "Identified fulfillment lead-time variances across regional distribution centers",
        "Presented comprehensive sales performance KPI findings to departmental mentors",
      ],
    },

    {
      title: "Healthcare Readmission Risk Analytics",
      blurb:
        "Predictive modeling on 101,000+ patient records to evaluate 30-day hospital readmission risks and identify critical clinical variables.",
      story:
        "Built Logistic Regression and Random Forest models on 101,000+ patient records to predict 30-day readmission risk for diabetic patients, reaching 75% accuracy. Engineered high-risk clinical features and designed a 3-page interactive Power BI dashboard highlighting elderly patient risk factors, medication burden, and hospital resource utilization.",
      stack: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "Power BI",
        "Machine Learning",
      ],
      year: "2025",
      links: {
        source: "https://github.com/sanjiv-123-su",
      },
      featured: false,
      categories: ["Data Analytics", "Backend"],
      highlights: [
        "Evaluated clinical variables on 101K+ records to predict readmissions with 75% accuracy",
        "Built 3-page interactive Power BI dashboard tracking patient risk tiers",
      ],
    },
  ] as Project[],

  // =========================================================
  // SKILLS (Grouped by requested categories)
  // =========================================================

  skillsCategories: {
    Programming: ["Python", "SQL", "JavaScript"],
    Frontend: ["HTML", "CSS", "React"],
    Backend: ["FastAPI", "REST APIs"],
    Database: ["MySQL"],
    "Data Analytics": ["Power BI", "Excel", "Pandas", "NumPy"],
    Tools: ["Git", "GitHub", "Docker"],
  },

  skills: [
    "Python",
    "SQL",
    "JavaScript",
    "React",
    "HTML",
    "CSS",
    "FastAPI",
    "REST APIs",
    "MySQL",
    "Power BI",
    "Excel",
    "Pandas",
    "NumPy",
    "Git",
    "GitHub",
    "Docker",
  ],

  freelanceProjects: [] as FreelanceProject[],
  writing: [] as Post[],
  openSourceContributions: [] as any[],

  github: {
    username: "sanjiv-123-su",
    contributionsLastYear: "350+",
  },

  footerNote: "Built by Sanjiv Chandra",
} as const;

export type Site = typeof site;
