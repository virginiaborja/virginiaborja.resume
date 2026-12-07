/*
 * Résumé data — the single source of truth for every visualization on the page.
 * Edit this file to update the site; no visualization code needs to change.
 *
 * Sources: virginiaborja.github.io/virginiaborja.resume (résumé site) and
 * virginiaborja.github.io/webdeveloper (portfolio), both checked December 2026.
 * Dates are "YYYY-MM". An `end` of null means the item is ongoing.
 */
window.RESUME = {
  person: {
    name: "Virginia Borja",
    headline: "AI & Software Engineering",
    intro:
      "M.S. Computer Science (AI) student, Summa Cum Laude CS graduate and NCAA Division II tennis captain, originally from Brazil and based in West Palm Beach, Florida.",
    availability: "Open to full-time Software Engineering, AI/ML & Data roles from July 2027",
    email: "viihborja@hotmail.com",
    phones: [
      { label: "+1 (954) 552-6762", href: "tel:+19545526762" },
      { label: "+55 (31) 98493-1809", href: "tel:+5531984931809" }
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/virginia-borja-6930982a6/",
      github: "https://github.com/virginiaborja",
      portfolio: "https://virginiaborja.github.io/webdeveloper/",
      resumeSite: "https://virginiaborja.github.io/virginiaborja.resume/",
      resumePdf: "files/Virginia-Borja-Resume.pdf"
    }
  },

  /* Hero counters. `decimals` controls the count-up formatting. */
  heroMetrics: [
    { value: 3.98, decimals: 2, label: "Undergraduate GPA", note: "B.S. Computer Science · Summa Cum Laude" },
    { value: 4.0, decimals: 1, label: "Graduate GPA", note: "M.S. Computer Science (AI) · in progress" },
    { value: 8, decimals: 0, label: "Professional roles", note: "across 7 organizations since 2020" },
    { value: 3, decimals: 0, label: "Languages", note: "Portuguese · English · Spanish" },
    { value: 300, decimals: 0, suffix: "+", label: "Webpages", note: "created, redesigned or updated on PBA's web team" }
  ],

  /* Category colours are defined once in css/styles.css (--c-software, …). */
  categories: {
    software: { label: "AI & Software" },
    web: { label: "Web" },
    business: { label: "Business & Communication" },
    sport: { label: "Sport & Coaching" }
  },

  locations: {
    bh: { name: "Belo Horizonte", region: "Minas Gerais, Brazil", hub: "brazil", coords: [-43.9378, -19.9208] },
    ls: { name: "Lagoa Santa", region: "Minas Gerais, Brazil", hub: "brazil", coords: [-43.89, -19.6272] },
    wpb: { name: "West Palm Beach", region: "Florida, USA", hub: "florida", coords: [-80.0534, 26.7153] },
    lw: { name: "Lake Worth", region: "Florida, USA", hub: "florida", coords: [-80.057, 26.6168] },
    mia: { name: "Miami", region: "Florida, USA", hub: "florida", coords: [-80.185, 25.768] },
    dal: {
      name: "Dallas · Las Colinas",
      region: "Texas, USA",
      hub: "texas",
      coords: [-96.94, 32.87],
      remote: true,
      note: "Worked remotely — the marker shows where the organization is based."
    }
  },

  hubs: {
    brazil: { label: "Brazil", center: [-43.9, -19.8], zoom: 3.4 },
    florida: { label: "South Florida", center: [-80.4, 26.3], zoom: 5.5 },
    texas: { label: "Texas", center: [-96.94, 32.87], zoom: 3.4 }
  },

  experience: [
    {
      id: "pv",
      title: "Business Administrator",
      org: "Pátio Virginia",
      url: "https://patiovirginia.com.br/",
      type: "Part-time",
      mode: "Hybrid",
      location: "bh",
      start: "2020-01",
      end: null,
      category: "business",
      summary: "Runs operations for a rental-property business in Brazil.",
      highlights: [
        "Manage operations for 40+ rental properties",
        "Increased rental occupancy by 19.5% through financial analysis, marketing improvements and contract management",
        "Prepare financial reports, draft contracts and handle banking matters",
        "Design marketing websites and communicate directly with tenants and clients"
      ],
      tags: ["Financial Analysis", "Marketing", "Contract Management", "Financial Reporting", "Web Design"]
    },
    {
      id: "cga",
      title: "Pickleball Instructor",
      org: "Cräzzy Goat Arena",
      url: "https://virginiaborja.github.io/crazzygoatarena/",
      type: "",
      mode: "On-site",
      location: "ls",
      start: "2023-04",
      end: "2023-07",
      category: "sport",
      summary: "Coached players of every level and built the arena's website.",
      highlights: [
        "Taught lessons to players of all skill levels",
        "Organized tournaments for adults and children",
        "Designed and developed the arena's website, giving the business its online presence"
      ],
      tags: ["Coaching", "Event Planning", "Web Development"]
    },
    {
      id: "ritz",
      title: "Business Intern",
      org: "The Ritz-Carlton Dallas, Las Colinas",
      url: "https://www.ritzcarlton.com/",
      type: "Internship",
      mode: "Remote",
      location: "dal",
      start: "2025-06",
      end: "2025-08",
      category: "business",
      summary: "Supported the business administration for Chris Como.",
      highlights: [
        "Contributed to brand design, including logo creation",
        "Improved the website and managed social media accounts",
        "Edited videos into multiple languages to increase audience reach and engagement"
      ],
      tags: ["Brand Design", "Logo Design", "Web Design", "Social Media Management", "Video Editing"]
    },
    {
      id: "engajer",
      title: "Computer Science Intern",
      org: "Engajer AI",
      url: "https://engajer.com/",
      type: "Internship",
      mode: "On-site",
      location: "wpb",
      start: "2025-07",
      end: "2025-09",
      category: "software",
      summary: "Built and supported AI-powered features for the company's website and app.",
      highlights: [
        "Helped build and support AI-powered features for the website and app",
        "Debugged and deployed Python code",
        "Managed infrastructure on AWS, GitHub and Render to improve functionality and performance"
      ],
      tags: ["Python", "AWS", "GitHub", "Render", "Debugging"],
      skills: ["Python", "AWS", "Git/GitHub", "Render"]
    },
    {
      id: "wcoc",
      title: "Web Developer & Event Manager",
      org: "WCOC Charity",
      orgFull: "World Championships Organizing Committee Inc. (WCOC Charity)",
      url: "https://wcoc.charity/",
      type: "Seasonal",
      mode: "Hybrid",
      location: "lw",
      start: "2025-08",
      end: "2025-12",
      follows: "ritz", // began after the Ritz-Carlton internship ended, within the same month: never held together
      category: "web",
      summary: "Designed the Beautyman Cup website and ran the tournament's logistics.",
      highlights: [
        "Designed the official Beautyman Cup website",
        "Managed event logistics, registrations and coordination",
        "Helped deliver a tennis tournament that promotes health and longevity"
      ],
      tags: ["Web Design", "Event Management", "Event Planning"]
    },
    {
      id: "pba-web",
      title: "Web Designer & Developer",
      org: "Palm Beach Atlantic University",
      url: "https://www.pba.edu/",
      type: "Part-time",
      mode: "On-site",
      location: "wpb",
      start: "2025-08",
      end: null,
      category: "web",
      summary: "Builds and maintains university websites on PBA's web team.",
      highlights: [
        "Created, redesigned or updated 300+ university webpages on WordPress using HTML and CSS",
        "Built a Python/Flask tool that guides staff through web change requests, checks edits against the live page, validates deadlines and routes requests to the web team",
        "Collaborate with departments across campus to improve the user experience",
        "Write news articles for PBA's website"
      ],
      tags: ["WordPress", "HTML", "CSS", "Python", "Flask"],
      skills: ["WordPress", "HTML", "CSS", "Python", "Flask", "OpenAI API", "Heroku"]
    },
    {
      id: "inter",
      title: "AI & Software Engineering Intern",
      org: "Inter & Co",
      url: "https://inter.co/",
      type: "Internship",
      mode: "On-site",
      location: "mia",
      start: "2026-05",
      end: "2026-08",
      category: "software",
      summary: "Summer Experience Program with the Product Engineering International team in Brickell Key.",
      highlights: [
        "Developed an internal AI agent that lets teams query operational and product metrics in natural language",
        "Built it with Python/FastAPI, Trino, Data Lake and New Relic, with a React/Streamlit interface",
        "Deployed on AWS with GitLab CI/CD",
        "Built LLM-based applications and improved web applications with cross-functional teams"
      ],
      tags: ["Python", "FastAPI", "Trino", "Data Lake", "New Relic", "React", "Streamlit", "AWS", "GitLab CI/CD"],
      skills: ["Python", "FastAPI", "Trino", "New Relic", "React", "Streamlit", "AWS", "GitLab CI/CD", "Generative AI / LLMs", "PyTorch"]
    },
    {
      id: "pba-social",
      title: "Social Media Student Worker",
      org: "Palm Beach Atlantic University",
      orgFull: "Palm Beach Atlantic University · School of Liberal Arts and Sciences",
      url: "https://www.pba.edu/",
      type: "Part-time",
      mode: "On-site",
      location: "wpb",
      start: "2026-11",
      end: null,
      category: "business",
      summary: "Tells the School of Liberal Arts and Sciences' stories on social media.",
      highlights: [
        "Create and schedule content highlighting the School's students, faculty and events",
        "Share the School's stories across its social channels to increase engagement with the PBA community"
      ],
      tags: ["Social Media Marketing", "Content Writing", "Canva", "SEO"]
    }
  ],

  /* Context lanes drawn above the roles in the career timeline. */
  tracks: [
    { id: "bs", lane: "Education", label: "B.S. Computer Science", start: "2023-08", end: "2026-05" },
    { id: "ms", lane: "Education", label: "M.S. Computer Science (AI)", start: "2026-05", end: "2027-05", expected: true },
    { id: "tennis", lane: "NCAA D2 Tennis", label: "PBA women's tennis", start: "2023-08", end: null }
  ],

  education: {
    campus: "wpb", // location id of Palm Beach Atlantic University
    degrees: [
      {
        id: "bs",
        title: "B.S. in Computer Science",
        detail: "Minor in Business Administration",
        school: "Palm Beach Atlantic University",
        dates: "Aug 2023 – May 2026",
        gpa: 3.98,
        badges: ["Summa Cum Laude", "Completed in 3 years"]
      },
      {
        id: "ms",
        title: "M.S. in Computer Science",
        detail: "Artificial Intelligence",
        school: "Palm Beach Atlantic University",
        dates: "May 2026 – May 2027 (expected)",
        gpa: 4.0,
        badges: ["In progress"]
      }
    ],
    /* Discipline is derived from the course-code prefix. */
    disciplines: {
      cs: { label: "Computer Science", prefixes: ["CSC"] },
      business: { label: "Business", prefixes: ["BUS", "ACG", "BUM", "ECO", "BUR", "BUI"] },
      stem: { label: "Math & Science", prefixes: ["MAT", "PHY", "BIO"] },
      humanities: { label: "Humanities & Communication", prefixes: ["ENG", "COM", "HUM", "FRN", "PLS"] },
      core: { label: "Faith, Service & Wellness", prefixes: ["BIB", "THL", "CPL", "WOR", "FYE", "HHP", "DAN"] }
    },
    /* Term start/end are approximate and only used to label a term completed, current or planned. */
    terms: [
      { id: "f23", name: "Fall 2023", short: "F23", degree: "bs", start: "2023-08-20", end: "2023-12-15", courses: [
        ["CSC 1003", "Introduction to Computer Science"], ["CSC 2603", "Database Systems (Access, SQL)"], ["MAT 1853", "College Algebra"],
        ["COM 1113", "Public Speaking"], ["FRN 1113", "Elementary French I"], ["FYE 1001", "First Year Experience"],
        ["CPL 1000", "Chapel Contemporary"], ["WOR 2023", "Workship 2023"]] },
      { id: "s24", name: "Spring 2024", short: "S24", degree: "bs", start: "2024-01-08", end: "2024-05-08", courses: [
        ["CSC 2133", "Introduction to Information Systems"], ["CSC 2203", "Programming I (Python)"], ["MAT 2003", "Elementary Statistics"],
        ["ENG 1113", "English Composition I"], ["HUM 1013", "Humanities I"], ["HHP 1061", "Lifetime Fitness"],
        ["CPL 1000", "Chapel Contemporary"], ["WOR 2023", "Workship 2023"]] },
      { id: "f24", name: "Fall 2024", short: "F24", degree: "bs", start: "2024-08-20", end: "2024-12-15", courses: [
        ["CSC 2253", "Discrete Structures"], ["CSC 2303", "Programming II (C, C++)"], ["PHY 2013", "General Physics I"],
        ["PHY 2111", "Physics I Lab"], ["ENG 1123", "English Composition II"], ["HUM 1023", "Humanities II"],
        ["CPL 1000", "Chapel Contemporary"], ["WOR 2024", "Workship 2024"]] },
      { id: "s25", name: "Spring 2025", short: "S25", degree: "bs", start: "2025-01-08", end: "2025-05-08", courses: [
        ["CSC 2403", "Algorithm Design & Analysis"], ["CSC 2333", "Website Development (HTML, CSS)"], ["BUS 1001", "Business Fundamentals"],
        ["HUM 1033", "Humanities III"], ["PLS 3003", "Freedom in American Society"], ["BIB 1003", "Exploring the Bible"],
        ["DAN 3002", "Dance Wellness"], ["CPL 1000", "Chapel Contemporary"], ["WOR 2024", "Workship 2024"]] },
      { id: "u25", name: "Summer 2025", short: "Su25", degree: "bs", start: "2025-05-12", end: "2025-08-08", courses: [
        ["BUS 4713", "Internship in Business"], ["ACG 2013", "Financial Accounting"], ["BUM 2183", "Principles of Management"],
        ["ECO 2343", "Principles of Macroeconomics"], ["BUS 3613", "Data Analysis"], ["THL 4153", "Christian Values and Biblical Faith"]] },
      { id: "f25", name: "Fall 2025", short: "F25", degree: "bs", start: "2025-08-20", end: "2025-12-15", courses: [
        ["CSC 4804", "Senior Internship"], ["CSC 3003", "Programming III (Java, JavaScript)"], ["CSC 3103", "Computer Organization"],
        ["CSC 3703", "Artificial Intelligence"], ["CSC 4303", "Mobile Applications Development"], ["BUS 2001", "Why Business?"],
        ["BIO 1023", "Intro to Life in the Sea"], ["BIO 1021", "Intro to Life in the Sea Lab"],
        ["CPL 1000", "Chapel Contemporary"], ["WOR 2025", "Workship 2025"]] },
      { id: "s26", name: "Spring 2026", short: "S26", degree: "bs", start: "2026-01-08", end: "2026-05-08", courses: [
        ["CSC 3213", "Software Engineering"], ["CSC 3503", "Graphics Programming"], ["CSC 4413", "Computer Networking Security"],
        ["BUR 2153", "Principles of Marketing"], ["BUS 3001", "Business Professionalism"], ["BUI 3633", "Global Business"],
        ["CPL 1000", "Chapel Contemporary"], ["WOR 2025", "Workship 2025"]] },
      { id: "u26", name: "Summer 2026", short: "Su26", degree: "ms", start: "2026-05-12", end: "2026-08-08", courses: [
        ["CSC 5073", "Advanced Computer Networks"], ["CSC 6023", "Advanced Software Engineering"]] },
      { id: "f26", name: "Fall 2026", short: "F26", degree: "ms", start: "2026-08-20", end: "2026-12-15", courses: [
        ["CSC 5003", "Advanced Programming Languages"], ["CSC 5023", "Advanced Database Systems"],
        ["CSC 5053", "Principles of Information Security"], ["CSC 5093", "Data Visualization"]] },
      { id: "s27", name: "Spring 2027", short: "S27", degree: "ms", start: "2027-01-08", end: "2027-05-08", courses: [
        ["CSC 5013", "Data Mining Methods and Application"], ["CSC 5033", "Introduction to Theory of Algorithm"],
        ["CSC 5083", "Human Centered Computing"], ["CSC 6013", "Advanced Artificial Intelligence"]] }
    ]
  },

  /* `term` ties an honor to the semester it recognizes; `kind` drives the honor-roll summary. */
  awards: [
    { title: "IVLA Alumni (4.0 GPA)", term: null, kind: "other" },
    { title: "President's List", term: "f23", kind: "list", url: "https://pbasailfish.com/news/2024/1/9/general-athletics-pba-athletics-releases-fall-2023-academic-achievements.aspx" },
    { title: "President's List", term: "s24", kind: "list", url: "https://pbasailfish.com/news/2024/5/30/baseball-pba-athletics-release-spring-2024-academic-achievements.aspx" },
    { title: "SSC Commissioner's Honor Roll 2024", term: "s24", kind: "athletic", url: "https://pbasailfish.com/news/2024/6/26/baseball-107-sailfish-student-athletes-named-to-ssc-honor-roll.aspx" },
    { title: "President's List", term: "f24", kind: "list", url: "https://pbasailfish.com/news/2025/1/14/baseball-pba-athletics-release-fall-2024-academic-achievements.aspx" },
    { title: "Provost's List", term: "s25", kind: "list", url: "https://pbasailfish.com/news/2025/6/13/baseball-pba-athletics-releases-spring-2025-academic-achievements.aspx" },
    { title: "CSC Academic All-District 2025", term: "s25", kind: "athletic", url: "https://pbasailfish.com/news/2025/5/13/womens-tennis-tennis-earns-csc-academic-all-district-awards.aspx" },
    { title: "SSC Commissioner's Honor Roll 2025", term: "s25", kind: "athletic", url: "https://pbasailfish.com/news/2025/6/20/baseball-132-sailfish-student-athletes-named-to-ssc-spring-honor-roll.aspx" },
    { title: "ADA Academic Achievement Award 2025", term: "s25", kind: "athletic", url: "https://www.pba.edu/news/88-student-athletes-earn-d2-ada-academic-achievement-award/" },
    { title: "Provost's List", term: "f25", kind: "list", url: "https://www.pba.edu/news/pba-athletics-releases-fall-2025-academic-achievements/" },
    { title: "Provost's List", term: "s26", kind: "list", url: "https://pbasailfish.com/news/2026/5/28/general-athletics-pba-athletics-releases-spring-2026-academic-achievements.aspx" },
    { title: "CSC Academic All-District 2026", term: "s26", kind: "athletic", url: "https://pbasailfish.com/news/2026/5/18/womens-tennis-tennis-earns-csc-academic-all-district-honors.aspx" }
  ],

  /* Ordinal scale, lowest to highest. No percentages: levels are as stated on the résumé. */
  languageScale: ["Basic", "Intermediate", "Fluent", "Native"],
  languages: [
    { name: "Portuguese", level: "Native", note: "Native language — originally from Brazil" },
    { name: "English", level: "Fluent", note: "Language of both degrees and every U.S. role" },
    { name: "Spanish", level: "Intermediate", note: "Third language" }
  ],

  /* The skills exactly as grouped on the résumé. */
  skills: [
    { group: "Languages", items: ["Python", "C++", "C", "C#", "Java", "JavaScript", "SQL"] },
    { group: "Frameworks & Libraries", items: ["FastAPI", "Flask", "React", "Vite", "Node.js", "Express.js", "Streamlit", "REST APIs", "pandas", "PyTorch"] },
    { group: "AI & Data", items: ["Generative AI / LLMs", "OpenAI API", "Tableau", "Data Visualization", "ETL", "Trino", "New Relic"] },
    { group: "Cloud & DevOps", items: ["AWS", "GitLab CI/CD", "Git/GitHub", "Render", "Heroku"] },
    { group: "Databases", items: ["MySQL", "PostgreSQL", "Microsoft Access"] },
    { group: "Web & Graphics", items: ["HTML", "CSS", "WordPress", "OpenGL/GLSL", "Apache Cordova", "Leaflet"] }
  ],

  /* Courses whose title names a technology; they act as evidence in the skills network. */
  skillCourses: [
    { id: "c-prog1", title: "Programming I", code: "CSC 2203", skills: ["Python"] },
    { id: "c-prog2", title: "Programming II", code: "CSC 2303", skills: ["C", "C++", "C#"] },
    { id: "c-prog3", title: "Programming III", code: "CSC 3003", skills: ["Java", "JavaScript"] },
    { id: "c-db", title: "Database Systems", code: "CSC 2603", skills: ["SQL", "Microsoft Access"] },
    { id: "c-web", title: "Website Development", code: "CSC 2333", skills: ["HTML", "CSS"] },
    { id: "c-viz", title: "Data Visualization", code: "CSC 5093", skills: ["Tableau", "Data Visualization"] }
  ],

  projects: [
    {
      id: "sheetsight",
      title: "SheetSight",
      dates: "2026 – Present",
      kind: "Software",
      image: "images/work/sheetsight.webp",
      blurb: "Spreadsheets and bank statements in, interactive financial dashboards out.",
      description:
        "Full-stack web app that turns spreadsheets and bank statements into interactive financial dashboards: nine templates, per-institution bank and broker parsers, PDF/PowerPoint export, and English/Portuguese support. The AI never computes a number; all math is done in pandas. Source code is private; the public showcase uses fabricated demo data.",
      facts: ["9 dashboard templates", "2 languages"],
      tags: ["Python", "FastAPI", "pandas", "React", "Vite"],
      skills: ["Python", "FastAPI", "pandas", "React", "Vite"],
      links: [{ label: "View showcase on GitHub", url: "https://github.com/virginiaborja/sheetsight-showcase" }]
    },
    {
      id: "tennis",
      title: "Professional Tennis Analytics Database",
      dates: "Aug – Dec 2026",
      kind: "Data",
      image: "images/work/tennis.webp",
      blurb: "Ten years of ATP tennis in one 3NF schema, identical on two database platforms.",
      description:
        "Final project for CSC 5023 Advanced Database Systems: a relational database for ATP tennis analytics (2015–2024). One 3NF schema (13 tables, 16 relationships) implemented in both MySQL 8.0 and Microsoft Access, loaded with 191,411 rows by a Python ETL, with 16 analytical queries that return identical results on both platforms.",
      facts: ["191,411 rows", "13 tables", "16 queries"],
      tags: ["SQL", "MySQL", "Microsoft Access", "Python"],
      skills: ["SQL", "MySQL", "Microsoft Access", "Python", "ETL"],
      links: [{ label: "View on GitHub", url: "https://github.com/virginiaborja/tennis-analytics-database" }]
    },
    {
      id: "pba-assistant",
      title: "PBA Website Request Assistant",
      dates: "Aug 2025 – May 2026",
      kind: "Software",
      image: null,
      glyph: "flow",
      blurb: "A guided intake tool that checks web change requests against the live page.",
      description:
        "Python/Flask web app that streamlines website change requests for PBA's web team. It guides staff through each request, checks the requested edit against the live page (BeautifulSoup), validates deadlines and emails, stores conversations in PostgreSQL, and routes finished requests to the team's Asana board.",
      facts: ["Internal tool"],
      tags: ["Python", "Flask", "BeautifulSoup", "PostgreSQL", "Asana"],
      skills: ["Python", "Flask", "PostgreSQL"],
      links: []
    },
    {
      id: "solar",
      title: "Solar System Simulation",
      dates: "Jan – May 2026",
      kind: "Graphics",
      image: "images/work/solar.webp",
      blurb: "A real-time 3D solar system with NASA-based elliptical orbits.",
      description:
        "Real-time 3D solar system simulation in C++ and OpenGL, built for CSC 3503 Graphics Programming. Features GLSL shaders, Phong lighting, texture-mapped planets, a procedural starfield skybox, elliptical orbits based on NASA data, Saturn's rings, and free-fly and focus camera controls.",
      facts: ["Real-time 3D"],
      tags: ["C++", "OpenGL", "GLSL"],
      skills: ["C++", "OpenGL/GLSL"],
      links: [{ label: "View on GitHub", url: "https://github.com/virginiaborja/solar-system-opengl" }]
    },
    {
      id: "codeathon",
      title: "PBA's Code-a-thon",
      dates: "Mar 2026",
      kind: "Web",
      image: null,
      glyph: "team",
      blurb: "Thirteen students, two days, one live website redesigned for a local church.",
      description:
        "Collaborated with a team of 13 students to redesign a live website used by 600+ users for a local outreach event, focusing on UI/UX, mobile responsiveness and user experience.",
      facts: ["Team of 13", "600+ users"],
      tags: ["UI/UX", "Responsive design"],
      skills: [],
      links: [{ label: "Read the article", url: "https://www.pba.edu/news/pba-students-harness-the-power-of-technology-to-help-local-church/" }]
    },
    {
      id: "loc",
      title: "Line of Credit Manager",
      dates: "Aug – Dec 2025",
      kind: "Software",
      image: "images/work/loc.webp",
      blurb: "A revolving-credit tracker that runs in the browser and as an Android app.",
      description:
        "Full-stack app for managing a revolving line of credit, built for CSC 4303 Mobile Applications Development. JavaScript single-page app with daily interest accrual, a balance chart drawn on HTML Canvas, utilization recommendations and a Leaflet map. Node.js/Express + MySQL REST API with bcrypt password hashing and server-side login. Packaged as an Android app with Apache Cordova.",
      facts: ["Web + Android"],
      tags: ["JavaScript", "Node.js", "Express", "MySQL", "Leaflet", "Apache Cordova"],
      skills: ["JavaScript", "Node.js", "Express.js", "MySQL", "REST APIs", "Leaflet", "Apache Cordova"],
      links: [{ label: "View on GitHub", url: "https://github.com/virginiaborja/line-of-credit-manager" }]
    },
    {
      id: "site-wcoc",
      title: "WCOC Charity Beautyman Cup",
      dates: "Aug – Dec 2025",
      kind: "Web",
      image: "images/work/wcoc.webp",
      blurb: "The website for a charity tennis tournament.",
      description:
        "As Web Developer & Event Manager, designed and maintained the tournament's website and managed event logistics and registrations. The live site has since been updated; this work was on a previous version.",
      facts: ["Charity event"],
      tags: ["Web Design"],
      skills: [],
      links: [{ label: "Visit site", url: "https://wcoc.charity/events/" }]
    },
    {
      id: "site-crazzy",
      title: "Cräzzy Goat Arena",
      dates: "2023",
      kind: "Web",
      image: "images/work/crazzy.webp",
      blurb: "Responsive site for a pickleball academy in Lagoa Santa, Brazil.",
      description:
        "Responsive site for a pickleball academy in Lagoa Santa, with programs, court information, hours and events — the business's first online presence.",
      facts: ["Brazil"],
      tags: ["Web Development"],
      skills: [],
      links: [{ label: "Visit site", url: "https://virginiaborja.github.io/crazzygoatarena/" }]
    },
    {
      id: "site-patio",
      title: "Pátio Virginia",
      dates: "Ongoing",
      kind: "Web",
      image: "images/work/patio.webp",
      blurb: "Website for a street mall and its rental opportunities.",
      description: "Website for a street mall in Brazil, showcasing its current stores and its property rental opportunities.",
      facts: ["Brazil"],
      tags: ["Web Design"],
      skills: [],
      links: [{ label: "Visit site", url: "https://patiovirginia.com.br/" }]
    },
    {
      id: "site-mbas",
      title: "MBAS Engenharia",
      dates: "Client site",
      kind: "Web",
      image: "images/work/mbas.webp",
      blurb: "Business website for a civil engineering company.",
      description:
        "Business website for a civil engineering company in Brazil, presenting its services and its industrial, commercial and residential projects.",
      facts: ["Brazil"],
      tags: ["Web Design"],
      skills: [],
      links: [{ label: "Visit site", url: "https://virginiaborja.github.io/mbasengenharia/" }]
    },
    {
      id: "site-entourage",
      title: "Entourage Complementos",
      dates: "Client site",
      kind: "Web",
      image: "images/work/entourage.webp",
      blurb: "Catalog website for a jewelry store.",
      description: "Catalog website for a jewelry store in Brazil, organized by earrings, necklaces, bracelets and rings.",
      facts: ["Brazil"],
      tags: ["Web Design"],
      skills: [],
      links: [{ label: "Visit site", url: "https://virginiaborja.github.io/entouragecomplementos/" }]
    }
  ],

  /* Measured outcomes. Every figure comes from the résumé site or the portfolio. */
  impact: {
    pbaPages: {
      total: 301,
      checked: "December 2026",
      source: "https://virginiaborja.github.io/webdeveloper/",
      collections: [
        { label: "Student Stories", count: 59 },
        { label: "B.S. program pages", count: 52 },
        { label: "Minor pages", count: 47 },
        { label: "Rinker College of Business faculty", count: 44 },
        { label: "B.A. program pages", count: 28 },
        { label: "Financial Aid", count: 24 },
        { label: "Additional pages", count: 21 },
        { label: "Housing", count: 14 },
        { label: "Arts performances & events", count: 12 }
      ]
    },
    seo: {
      before: 4591,
      after: 19415,
      groups: [
        { label: "B.S. pages", sessions: 322.9, views: 329.3 },
        { label: "B.A. pages", sessions: 286.8, views: 291.5 },
        { label: "Minor pages", sessions: 296.5, views: 309.7 }
      ],
      caveat:
        "Team outcome: these pages were improved by PBA's web team, and the figures do not isolate one person's effect. Source: PBA's program SEO report, year over year."
    },
    properties: { count: 40, occupancyGain: 19.5 },
    tennisDb: { rows: 191411, tables: 13, relationships: 16, queries: 16, platforms: 2, platformNames: ["Microsoft Access", "MySQL"] },
    codeathon: { team: 13, users: 600 },
    degree: { years: 3, typical: 4 },
    writing: { articles: 7, sites: 6 }
  }
};
