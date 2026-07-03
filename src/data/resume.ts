export const resume = {
  fullName: "Vedant Anil Waghunde",
  shortName: "Vedant Waghunde",
  initials: "VAW",
  title: "Full Stack Developer",
  location: "Pune, Maharashtra, India",
  email: "vedantwaghunde@gmail.com",
  phone: "+91 94203 09380",
  linkedin: "https://www.linkedin.com/in/vedant-waghunde-62b3a42a7/",
  github: "https://github.com/vedantw23",
  leetcode: "https://leetcode.com/u/u5HGLFXJyj/",
  summary:
    "Vedant Anil Waghunde is a second-year B.Tech Computer Engineering student and diploma graduate who builds responsive web apps, analytics dashboards, and practical digital products with a strong foundation in JavaScript, Python, C++, Java, Node.js, SQL, Supabase, Git, and Jupyter Notebook.",
  about:
    "I'm a Full Stack Developer with a passion for transforming ideas into impactful digital products. I enjoy designing intuitive user interfaces, developing robust backend systems, and integrating modern technologies to build fast, scalable, and user-friendly applications. Currently pursuing my Bachelor's in Computer Engineering, I actively work on real-world projects, contribute to research, and continuously improve my technical skills through hands-on learning and practical development.",
  heroCtas: [
    { label: "View Projects", href: "#projects" },
    { label: "Download Resume", href: "/Vedant_Resume_2026.pdf" },
    { label: "Contact Me", href: "#contact" },
  ],
  experience: [
    {
      role: "Web Development Intern",
      company: "Octanet Services",
      period: "Jul 2024 - Sep 2024",
      responsibilities: [
        "Worked on web development tasks during the internship period from July 1 to September 1, 2024.",
        "Contributed to frontend implementation and practical website improvements.",
        "Gained exposure to real project delivery and team-based development workflows.",
      ],
    },
    {
      role: "Web Dev Intern",
      company: "CodSoft",
      period: "Jun 2024 - Jul 2024",
      responsibilities: [
        "Built web development projects during the internship period.",
        "Practiced HTML, CSS, JavaScript, and responsive UI implementation.",
        "Strengthened problem-solving and development workflow habits.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech Computer Engineering",
      focus: "Third year, pursuing",
      school: "Ajeenkya DY Patil School of Engineering",
      year: "2025 - 2028",
    },
    {
      degree: "Diploma in Computer Engineering",
      focus: "Second rank, 88.91% aggregate",
      school: "Ajeenkya DY Patil School of Engineering",
      year: "Completed Jun 2025",
    },
    {
      degree: "High School",
      focus: "Maharashtra State Board, 10th Grade - 89.20%",
      school: "Rosary School, Viman Nagar",
      year: "Completed Mar 2022",
    },
  ],
  skillCategories: [
    {
      title: "Languages",
      skills: [
        "JavaScript",
        "Python",
        "C++",
        "Java",
      ],
    },
    {
      title: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "Responsive Design",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend / Data",
      skills: [
        "Node.js",
        "Python Flask",
        "SQL",
        "Supabase",
        "Pandas",
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "Jupyter Notebook", "VS Code"],
    },
  ],
  tools: [
    { name: "JavaScript", label: "JS" },
    { name: "Python", label: "Py" },
    { name: "Node.js", label: "N" },
    { name: "Supabase", label: "S" },
    { name: "GitHub", label: "GH" },
  ],
  projects: [
    {
      title: "GST Invoice Generator",
      href: "https://gst-invoicing.vercel.app/",
      image: "/project-previews/gst-invoice.png",
      stack: "Next.js / TypeScript / Supabase / Tailwind CSS",
      summary:
        "Responsive GST invoicing with Google login, automatic GST calculation, Indian currency formatting, PDF export, and Vercel deployment.",
    },
    {
      title: "Mutual Fund Website",
      href: "https://investwithanil.vercel.app/",
      image: "/project-previews/mutual-fund.png",
      stack: "HTML / CSS / JavaScript",
      summary:
        "Interactive mutual fund website with SIP calculator and formula-based investment calculations.",
    },
    {
      title: "Aeropods Interactive Product Landing Page",
      href: "https://aeropods.vercel.app/",
      image: "/project-previews/aeropods.png",
      stack: "Next.js / React / Framer Motion",
      summary:
        "Interactive product landing page with scroll-based animations and dynamic product color transitions.",
    },
    {
      title: "Sales Analysis and Prediction Website",
      href: "https://data-sense-beta.vercel.app/",
      image: "/project-previews/sales-analysis.png",
      stack: "HTML / CSS / JavaScript / Node.js / Python",
      summary:
        "CSV cleaning, KPI tracking, chart visualization, and interactive analysis for sales data.",
    },
  ],
  highlights: [
    {
      title: "Second Rank Diploma",
      description:
        "Graduated in Computer Engineering diploma with a second rank and 88.91% aggregate.",
    },
    {
      title: "Published Research",
      description:
        "Panchayat Pay, a digital platform for rural tax collection, published in IRJIET in April 2025.",
    },
    {
      title: "Event Leadership",
      description:
        "Worked as Event Head and coordinated inter-college events with participation from 12 colleges.",
    },
    {
      title: "Sports & Hackathon",
      description:
        "Served as Zonal Cricket Vice Captain and participated in the Smart India Hackathon 2024 internal round.",
    },
  ],
} as const;
