export const config = {
  NAME: "Sewmini Chanchala",
  TAGLINE: "Aspiring Business Analyst | Data Analyst | Data Engineer",
  ROLE: "B.Sc. (Hons) Information Systems Undergraduate",
  INTRO: "Third-year Information Systems undergraduate at the University of Colombo School of Computing with a strong interest in Data Engineering, Data Science, Data Analytics, and Information Systems. Experienced in developing academic, personal, and freelance projects involving web applications, databases, data analysis, and artificial intelligence. Strong foundation in Python, SQL, programming, data visualization, and system development, supported by analytical thinking, problem-solving, teamwork, and a willingness to learn.",
  EMAIL: "sewmini.contact@gmail.com",
  PHONE: "+94 75 478 7230",
  PHONE_HREF: "+94754787230",
  LINKEDIN_URL: "https://www.linkedin.com/in/sewmini-chanchala-066387336",
  GITHUB_URL: "https://github.com/sew0627",
  CV_URL: "/Sewmini.pdf",
  
  PROJECTS: [
    {
      id: "intellistream",
      name: "IntelliStream — YouTube Data Analysis Platform",
      subtitle: "Personal Project",
      technologies: "Python, Pandas, YouTube API, Matplotlib, Streamlit",
      image: "/intellistream.jpg",
      github: "https://github.com/sew0627/intellistream-analytics",
      demo: "https://intellistream.streamlit.app/",
      points: [
        "Developing a data analysis platform for collecting, processing, and analyzing YouTube channel and video data.",
        "Performing data cleaning, exploratory data analysis, and visualization to identify trends and meaningful insights.",
        "Analyzing video performance, audience engagement, and channel-level metrics using data-driven approaches."
      ],
    },
    {
      id: "lifeconnect",
      name: "LifeConnect — Organ Donation Management Platform",
      subtitle: "Academic Project",
      technologies: "HTML, CSS, PHP, MySQL, JavaScript",
      image: "/lifeconnect.png",
      github: "https://github.com/sew0627/life-connect",
      demo: "demo",
      points: [
        "Developed a web-based organ donation platform connecting donors, recipients, hospitals, and healthcare stakeholders.",
        "Implemented donor registration, organ availability, recipient requests, and donation management functionality.",
        "Designed the system to improve coordination, accessibility, and management of organ donation information."
      ],
    },
    {
      id: "jswebstore",
      name: "JSWebStore — E-Commerce Web Application",
      subtitle: "Freelance Project — Ongoing",
      technologies: "React.js, JavaScript, PHP, MySQL, HTML, CSS, Laragon",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
      github: null,
      demo: "demo",
      points: [
        "Developing a full-stack e-commerce web application using React.js, PHP, MySQL, HTML, and CSS.",
        "Building functionality for product browsing, shopping cart management, customer accounts, and order processing.",
        "Designing and integrating a MySQL database for managing users, products, orders, and transaction data."
      ],
    },
    {
      id: "resume_analyzer",
      name: "AI Resume Analyzer",
      subtitle: "Personal Project",
      technologies: "Python, NLP, Google Gemini API, Vercel",
      image: "/resume_analyzer.jpg",
      github: "https://github.com/sew0627/ai-resume-analyzer",
      demo: "https://cvanalyzerai.vercel.app/",
      points: [
        "Developing an AI-powered application that analyzes resumes against specific job requirements.",
        "Implementing resume parsing to identify relevant skills, qualifications, and potential areas for improvement.",
        "Exploring Natural Language Processing and AI techniques for automated resume evaluation and job-role matching."
      ],
    },
    {
      id: "sl_it_job_market",
      name: "Sri Lankan IT Job Market Analytics Dashboard",
      subtitle: "Data Analytics Project",
      technologies: "Power BI, Power Query, DAX, ETL, Data Modeling",
      image: "/project-images/001(1).png",
      github: null,
      demo: [
        "/project-images/001(1).png",
        "/project-images/001(2).png",
        "/project-images/001(3).png",
        "/project-images/001(4).png",
        "/project-images/001(5).png"
      ],
      points: [
        "Integrated and transformed IT job vacancy data from ITPro.lk and ikman.lk using a Power Query ETL pipeline.",
        "Performed data cleaning, schema standardization, deduplication, and feature engineering to classify jobs.",
        "Developed DAX measures and a DateTable for KPI and time-series analysis.",
        "Designed a 3-page interactive Power BI dashboard analyzing IT job demand, career opportunities, and market trends."
      ],
    }
  ],

  SKILLS: {
    "Programming Languages": ["Python", "SQL", "C", "C++", "PHP", "JavaScript"],
    "Data Modelling Tools": ["Draw.io", "MySQL Workbench", "PlantUML"],
    "Data Analysis & Visualization": ["Pandas", "Matplotlib", "Power BI", "Tableau", "Jupyter Notebook"],
    "Data Engineering": ["Data Pipelines", "ETL", "Data Wrangling", "Data Processing"],
    "Databases": ["MySQL"],
    "Cloud Data Platform": ["Snowflake"],
    "Developer Tools": ["Git", "GitHub", "Docker", "Laragon", "XAMPP"]
  },

  ADDITIONAL_SKILLS: {
    "Soft Skills": [
      "Problem Solving", "Analytical Thinking", "Communication", "Teamwork",
      "Time Management", "Leadership", "Adaptability", "Quick Learning", "Critical Thinking"
    ],
    "Languages": ["English", "Sinhala"]
  },

  EDUCATION: [
    {
      institution: "University of Colombo School of Computing (UCSC)",
      period: "2024 — Present",
      degree: "B.Sc. in Information Systems",
      details: "Current GPA: 3.47"
    },
    {
      institution: "Rathnavali Balika Vidyalaya — Gampaha",
      period: "2022",
      degree: "G.C.E. Advanced Level",
      details: "Combined Mathematics: B | Physics: C | ICT: A"
    },
    {
      institution: "Viharamahadevi Balika Vidyalaya — Gampaha",
      period: "2019",
      degree: "G.C.E. Ordinary Level",
      details: "9 A Passes"
    }
  ],

  CERTIFICATIONS: [
    {
      organization: "Snowflake",
      name: "Intro to Snowflake for Developers, Data Scientists, Data Engineers",
      issued: "Jun 2026",
      focus: "Snowflake Cloud Data Platform, Data Warehousing"
    },
    {
      organization: "IBM",
      name: "Python Project for Data Engineering",
      issued: "Jul 2026",
      focus: "Data Engineering Pipeline, ETL Systems, Python"
    },
    {
      organization: "IBM",
      name: "Python for Data Science, AI & Development",
      issued: "Jun 2026",
      focus: null
    },
    {
      organization: "IIT Professional Development Unit",
      name: "Data Visualization with Microsoft Power BI",
      issued: "Feb 2026",
      focus: "Business Intelligence, Power BI Dashboarding, Analytics"
    },
    {
      organization: "IBM",
      name: "Introduction to Data Engineering",
      issued: "Feb 2026",
      focus: "Data Warehousing, Data Engineering Pipeline, ETL"
    }
  ],

  ACTIVITIES: [
    {
      organization: "Exploration Club of UCSC",
      role: "Former Membership Lead | 2024",
      points: [
        "Served as Membership Lead, supporting club membership coordination and engagement activities.",
        "Participated in an educational outreach initiative for G.C.E. Ordinary Level students at Deepangoda Sri Medananda College.",
        "Participated in an educational outreach initiative for G.C.E. Ordinary Level students at Magammana Maha Vidyalaya, Homagama.",
        "Organized an Academic Support Session for first-year undergraduates."
      ]
    }
  ]
};
