// Portfolio Content Data
// All content lives here and is imported by components.

export const personalInfo = {
  name: "Chanchal Malviya",
  brandName: "CHANCHAL",
  role: "Data Analyst",
  title: "Data Analyst",
  tagline: "Transforming complex datasets into actionable business intelligence and high-impact dashboards.",
  location: "India",
  email: "malviyachanchal12@gmail.com",
  phone: "",
  status: "Available for new opportunities",
  socialLinks: [
    { label: "GitHub", url: "https://github.com/chanchal-2" },
    { label: "LinkedIn", url: "https://linkedin.com/in/chanchal-malviya" },
    { label: "Email", url: "mailto:malviyachanchal12@gmail.com" }
  ]
};

export const heroContent = {
  finalWord: "PORTFOLIO",
  ctaLabel: "Contact",
  contactHref: "#contact"
};

export const aboutContent = {
  heading: "Intro",
  greeting: "Hey, I'm Chanchal.",
  paragraph: "I am a data analyst and business intelligence enthusiast passionate about transforming raw, complex datasets into actionable insights and intuitive dashboards. Trained at TAP Academy in modern data analytics, Python, and SQL, I bridge the gap between rigorous statistical analysis and clear, visual storytelling. I focus on clean queries, thoughtful data visualization, and impactful metrics that drive smart business decisions.",
  highlights: [
    "data",
    "analyst",
    "business",
    "intelligence",
    "insights",
    "dashboards",
    "TAP",
    "Academy",
    "Python",
    "SQL",
    "statistical",
    "analysis",
    "visualization",
    "metrics",
    "decisions"
  ]
};

export const servicesContent = {
  headingLines: ["WHAT I", "CAN DO"],
  items: [
    {
      number: "01",
      title: "DATA CLEANING & EDA",
      capabilities: [
        "Handling Missing Values & Outliers",
        "Pandas Data Wrangling & Preprocessing",
        "Exploratory Data Analysis (EDA)",
        "Statistical Distribution & Anomaly Checks"
      ],
      description: "Cleaning, structuring, and exploring large real-world datasets with Python and Pandas to uncover content trends, distributions, and core statistical insights.",
      cta: {
        label: "VIEW NETFLIX ANALYSIS",
        href: "#project-1"
      }
    },
    {
      number: "02",
      title: "INTERACTIVE BI DASHBOARDS",
      capabilities: [
        "Executive Power BI Dashboards",
        "Interactive Filtering, Drill-Downs & Slicers",
        "KPI & Category Metric Formulations",
        "Cross-Platform Decision Support Systems"
      ],
      description: "Transforming complex multi-attribute data into interactive dashboards with Power BI, highlighting critical ratios, genre breakdowns, and volume trends.",
      cta: {
        label: "VIEW BI DASHBOARD",
        href: "#project-1"
      }
    },
    {
      number: "03",
      title: "DATA VISUALIZATION & STORYTELLING",
      capabilities: [
        "Data Storytelling & Visual Narrative Design",
        "Python Charts (Matplotlib & Seaborn)",
        "Audience-Centric Executive Summaries",
        "Trend, Heatmap & Ratio Visualizations"
      ],
      description: "Translating quantitative metrics into clear, intuitive visual narratives, charts, and actionable summaries tailored for smart decision makers.",
      cta: {
        label: "VIEW DATA STORY",
        href: "#project-1"
      }
    },
    {
      number: "04",
      title: "WEB APP & TOOL DEVELOPMENT",
      capabilities: [
        "Milestone & Progress Tracking Systems",
        "Task Status & Workflow Management",
        "Clean Component Architecture (Vite, React)",
        "Production Cloud Deployment (Vercel)"
      ],
      description: "Designing and building modern web tools and task trackers that streamline project workflows, track milestones, and organize execution.",
      cta: {
        label: "VIEW PROJECT TRACKER",
        href: "#project-2"
      }
    }
  ]
};

export const projectsContent = {
  headingMain: "Selected",
  headingAccent: "work",
  description: "A curated selection of real-world data analytics pipelines, interactive Power BI business intelligence, and full-stack web applications.",
  readMore: {
    label: "Read More ↗",
    href: "#contact"
  },
  items: [
    {
      id: "project-1",
      number: "01",
      title: ["NETFLIX CONTENT", "*analysis*"],
      fullTitle: "Netflix Content Analysis",
      technologies: ["Python", "Pandas", "Power BI"],
      description: "Cleaned and transformed the Netflix Movies and TV Shows dataset using Python (Pandas). Handled missing values and duplicates, standardized data formats, and performed exploratory data analysis. Developed an interactive Power BI dashboard to visualize Netflix content trends and patterns.",
      primaryCta: {
        label: "VIEW NOTEBOOK ↗",
        url: "https://github.com/chanchal-2/Netflix-Content-Analysis/blob/main/Netflix_project.ipynb"
      },
      secondaryCta: {
        label: "GITHUB",
        url: "https://github.com/chanchal-2/Netflix-Content-Analysis"
      }
    },
    {
      id: "project-2",
      number: "02",
      title: ["PROJECTTRACKER", "*lifecycle hub*"],
      fullTitle: "ProjectTracker – Capstone Project Lifecycle Hub",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
      description: "Developed a web-based project management platform to streamline the capstone project lifecycle. The application provides dedicated access for Students, Guides, and HODs to manage projects, monitor progress, and improve collaboration throughout project development.",
      primaryCta: {
        label: "LIVE DEMO ↗",
        url: "https://final-tracker-ten.vercel.app/"
      },
      secondaryCta: null
    }
  ]
};

export const skillRows = [
  {
    label: "ANALYTICS",
    items: ["SQL", "Python", "Pandas", "NumPy", "Statistical Analysis", "Data Cleaning", "Exploratory Data Analysis"]
  },
  {
    label: "VISUALIZATION",
    items: ["Power BI", "Tableau", "Excel & Dashboards", "Data Storytelling", "Seaborn", "Matplotlib", "KPI Metrics"]
  },
  {
    label: "DATABASES",
    items: ["PostgreSQL", "MySQL", "Data Modeling", "ETL Pipelines", "Data Warehousing", "Query Optimization"]
  },
  {
    label: "BUSINESS",
    items: ["Business Intelligence", "Predictive Analytics", "A/B Testing", "Problem Solving", "Metric Formulation"]
  }
];

export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
  program: "Data Analytics, Python, SQL & Augmented Reality Training",
  creditText: "Trained at TAP Academy"
};

export const heroData = {
  surtitle: "Data Analyst & Business Intelligence Specialist",
  headingMain: "DIGITAL",
  headingAccent: "Insights",
  headingSub: "ENGINEERED",
  description: "Specialized in transforming complex datasets into intuitive dashboards, predictive models, and high-impact business decisions.",
  primaryCta: {
    label: "Explore Work",
    href: "#projects"
  },
  secondaryCta: {
    label: "Get in Touch",
    href: "#contact"
  },
  statusBadge: "Open to Full-Time & Freelance Roles"
};

export const tickerSkills = [
  "Data Analytics",
  "SQL & PostgreSQL",
  "Python & Pandas",
  "Power BI",
  "Tableau",
  "Business Intelligence",
  "Statistical Analysis",
  "ETL Pipelines",
  "Data Storytelling",
  "Predictive Modeling",
  "Git & GitHub",
  "Dashboard Architecture"
];

export const aboutData = {
  sectionTitle: "ABOUT",
  sectionSubtitle: "The Journey",
  bioParagraphs: [
    "I am a passionate data analyst with hands-on experience in modern analytics architectures, SQL modeling, and intuitive dashboards.",
    "Trained extensively at TAP Academy in data analytics, Python, and SQL, I bridge the gap between rigorous statistical analysis and impactful business decisions."
  ],
  stats: [
    { value: "Analytics", label: "Specialization" },
    { value: "Python & SQL", label: "Core Stack" },
    { value: "Power BI", label: "Visualization" },
    { value: "100%", label: "Dedication" }
  ]
};

export const servicesData = [
  {
    number: "01",
    title: "Data Analytics & SQL",
    description: "Deep exploratory data analysis, data cleaning, and high-performance SQL queries across structured datasets."
  },
  {
    number: "02",
    title: "BI Dashboards & Visualization",
    description: "Interactive Power BI and Tableau dashboards that convert complex metrics into executive storytelling."
  },
  {
    number: "03",
    title: "Predictive Insights & Modeling",
    description: "Statistical modeling, KPI forecasting, and actionable intelligence to steer operational and business growth."
  }
];

export const projectsData = [
  {
    id: "project-1",
    title: "Netflix Content Analytics",
    category: "Data Analytics & Power BI",
    year: "2026",
    description: "Cleaned and transformed the Netflix dataset using Python (Pandas) with an interactive Power BI dashboard.",
    technologies: ["Python", "Pandas", "Power BI"],
    githubUrl: "https://github.com/chanchal-2/Netflix-Content-Analysis",
    liveUrl: "https://github.com/chanchal-2/Netflix-Content-Analysis/blob/main/Netflix_project.ipynb"
  },
  {
    id: "project-2",
    title: "ProjectTracker – Capstone Lifecycle Hub",
    category: "Full Stack Web Application",
    year: "2026",
    description: "Web-based platform streamlining capstone project workflows for Students, Guides, and HODs.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    githubUrl: "",
    liveUrl: "https://final-tracker-ten.vercel.app/"
  }
];

export const contactData = {
  sectionTitle: "GET IN TOUCH",
  sectionSubtitle: "Let's collaborate",
  heading: "LET'S BUILD SOMETHING EXTRAORDINARY",
  description: "Have a data challenge, an open analytics role, or want to discuss insights? My inbox is always open.",
  email: "malviyachanchal12@gmail.com"
};

export const socialLinks = {
  instagram: "",
  youtube: "",
  linkedin: "https://linkedin.com/in/chanchal-malviya",
  github: "https://github.com/chanchal-2"
};

export const contactContent = {
  heading: "Get in touch",
  followLabel: "Follow us",
  emailLabel: "Email:",
  phoneLabel: "Phone:",
  description: "Have a data challenge, an open analytics role, or want to discuss insights? My inbox is always open."
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY"
};

export const footerContent = {
  connectLabel: "Connect with me",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" }
  ],
  ctaHeading: "Let's build something",
  ctaText: "Have a project in mind, an open data analytics role, or need an interactive BI dashboard? Let's connect and make it happen.",
  ctaLabel: "Get in touch",
  privacyLabel: "Privacy policy",
  privacyHref: "#home",
  termsLabel: "Terms and conditions",
  termsHref: "#home"
};

