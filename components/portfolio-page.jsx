"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const navItems = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Coding Stack", id: "coding-stack" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

const projects = [
  {
    title: "Green Gambit",
    description:
      "Environmental data platform with AQI, weather, and carbon footprint views for actionable insights.",
    stack: "React • APIs • Data Visualization",
    category: "Data",
    year: "2025",
    impact: "Transforms fragmented climate signals into clear daily decisions for users.",
    live: "#",
    code: "#",
    image: "/project-covers/green-gambit.svg",
    prompt:
      "Design a futuristic web dashboard hero image for an environmental analytics product named Green Gambit, teal and blue palette, glassmorphism cards, maps, line charts, 16:9, no text.",
  },
  {
    title: "CareConnect",
    description:
      "Healthcare system concept with teleconsultation, centralized records, and AI-assisted workflows.",
    stack: "Web Platform • AI Integration",
    category: "AI",
    year: "2025",
    impact: "Improves care coordination by unifying consults, history, and assistive AI workflows.",
    live: "#",
    code: "#",
    image: "/project-covers/careconnect.svg",
    prompt:
      "Create a clean AI-healthcare platform hero visual with secure patient records, telemedicine motifs, purple and blue lighting, modern UI panels, 16:9, no text.",
  },
  {
    title: "Energy Optimization App",
    description:
      "Smart energy analysis app with optimization recommendations and gamified behavior tracking.",
    stack: "React • ML Models • UX Design",
    category: "AI",
    year: "2025",
    impact: "Helps households reduce consumption with model-backed optimization insights.",
    live: "#",
    code: "#",
    image: "/project-covers/energy-optimizer.svg",
    prompt:
      "Generate a smart energy optimization dashboard artwork with upward trend lines, glowing green accents, analytics cards, modern product shot style, 16:9, no text.",
  },
  {
    title: "Real-Time Energy Dashboard",
    description:
      "Live monitoring dashboard for energy trends, spikes, and comparative usage signals.",
    stack: "Dashboards • Streaming Data",
    category: "Data",
    year: "2024",
    impact: "Brings live operational visibility with anomaly-first trend monitoring.",
    live: "#",
    code: "#",
    image: "/project-covers/energy-dashboard.svg",
    prompt:
      "Create a real-time operations dashboard visual for energy monitoring, dark cyan and electric blue palette, modular widgets, data visualization focus, 16:9, no text.",
  },
  {
    title: "Placement Portal",
    description:
      "Placement management workflow for students, recruiters, and administrators.",
    stack: "Flask • Python • Relational DB",
    category: "Web",
    year: "2024",
    impact: "Simplifies student placement workflow across applicants, recruiters, and admins.",
    live: "#",
    code: "#",
    image: "/project-covers/placement-portal.svg",
    prompt:
      "Design a professional education recruitment portal hero graphic, candidate and recruiter workflow UI cards, indigo palette, polished SaaS look, 16:9, no text.",
  },
  {
    title: "Task Management App",
    description:
      "Productivity-focused app with efficient state management and clean workflow UX.",
    stack: "React • Redux • UI Engineering",
    category: "Web",
    year: "2024",
    impact: "Improves team execution speed through clear prioritization and board workflows.",
    live: "#",
    code: "#",
    image: "/project-covers/task-manager.svg",
    prompt:
      "Generate a sleek productivity app board interface visual with kanban columns, calm blue tones, modern shadows, high detail UI composition, 16:9, no text.",
  },
];

const skills = [
  "Python",
  "C",
  "JavaScript",
  "React",
  "Flask",
  "Machine Learning",
  "Data Analysis",
  "Arduino",
  "Figma",
  "Git",
];

const stackGroups = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    items: ["Python", "Flask", "REST APIs", "SQL"],
  },
  {
    title: "Data & AI",
    items: ["Machine Learning", "Data Analysis", "Pandas", "Visualization"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Figma", "Arduino"],
  },
];

const experiences = [
  {
    role: "Independent Project Developer",
    period: "2024 - Present",
    details:
      "Built portfolio-grade products across sustainability, healthcare, and productivity with focus on end-to-end implementation.",
  },
  {
    role: "Hackathon and Build Sprint Participant",
    period: "2024 - Present",
    details:
      "Worked in rapid prototyping teams to ship functional MVPs, pitch ideas, and iterate based on feedback.",
  },
  {
    role: "Student Engineer",
    period: "Jadavpur University + IIT Madras",
    details:
      "Balancing Electrical Engineering and Data Science with practical software projects in web, data, and AI domains.",
  },
];

const profileHighlights = [
  {
    title: "Product Thinking",
    detail: "I build with users in mind, balancing visual polish with measurable outcomes.",
  },
  {
    title: "Engineering Range",
    detail: "Comfortable across frontend, backend, analytics, and hardware-oriented prototypes.",
  },
  {
    title: "Fast Execution",
    detail: "Ship MVPs quickly, validate feedback loops, and iterate toward production quality.",
  },
];

const rise = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay },
  }),
};

export default function PortfolioPage() {
  const [theme, setTheme] = useState("dark");
  const [active, setActive] = useState("about");
  const [projectFilter, setProjectFilter] = useState("All");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const resolved = stored === "light" ? "light" : "dark";
    setTheme(resolved);
    document.documentElement.classList.toggle("light", resolved === "light");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "about";

      sections.forEach((section) => {
        if (section && marker >= section.offsetTop) {
          current = section.id;
        }
      });

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("light", next === "light");
  };

  const year = useMemo(() => new Date().getFullYear(), []);
  const projectCategories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    []
  );
  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return projects;
    return projects.filter((project) => project.category === projectFilter);
  }, [projectFilter]);

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header" id="top">
        <a className="logo" href="#top">
          Ranindram<span>.dev</span>
        </a>
        <nav className="main-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""}>
              {item.label}
            </a>
          ))}
        </nav>
        <button className="theme-toggle" type="button" onClick={toggleTheme}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </header>

      <main>
        <motion.section
          className="section hero"
          id="hero"
          initial="hidden"
          animate="visible"
          variants={rise}
          custom={0.05}
        >
          <p className="eyebrow">EE @ Jadavpur University | BS Data Science @ IIT Madras</p>
          <h1>Building practical products at the intersection of design, data, and engineering.</h1>
          <p className="intro">
            I am Ranindram Dutta, a first-year Electrical Engineering student focused on web development,
            AI/ML systems, and sustainable technology products.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn btn-ghost" href="/resume.pdf" download>
              Download Resume
            </a>
            <a className="btn btn-ghost" href="#contact">
              Hire Me
            </a>
          </div>
          <ul className="hero-tags" aria-label="Core focus areas">
            <li>Full-Stack Development</li>
            <li>Data Science</li>
            <li>AI/ML Prototyping</li>
            <li>Embedded Systems</li>
          </ul>
        </motion.section>

        <motion.section
          className="section"
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          custom={0.1}
        >
          <div className="section-head">
            <p className="eyebrow">About</p>
            <h2>Profile</h2>
          </div>
          <div className="profile-layout">
            <article className="profile-story">
              <p>
                I enjoy building complete products from interface design to data pipelines and deployment.
                My work spans web apps, dashboards, and intelligent systems with a focus on clarity, speed,
                and real-world utility.
              </p>
              <div className="profile-pills">
                <span>Open to internships</span>
                <span>Building in public</span>
                <span>AI + Energy systems</span>
              </div>
            </article>
            <div className="profile-highlights">
              {profileHighlights.map((item) => (
                <motion.article
                  key={item.title}
                  className="highlight-card"
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </motion.article>
              ))}
            </div>
          </div>
          <div className="stats-grid">
            <motion.article whileHover={{ y: -2 }}>
              <h3>2+</h3>
              <p>Academic tracks in parallel</p>
            </motion.article>
            <motion.article whileHover={{ y: -2 }}>
              <h3>6+</h3>
              <p>Portfolio-grade projects</p>
            </motion.article>
            <motion.article whileHover={{ y: -2 }}>
              <h3>4</h3>
              <p>Core domains: Web, AI, Data, Robotics</p>
            </motion.article>
          </div>
        </motion.section>

        <motion.section
          className="section"
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          custom={0.12}
        >
          <div className="section-head">
            <p className="eyebrow">Selected Work</p>
            <h2>Projects</h2>
          </div>
          <div className="project-filters" role="tablist" aria-label="Project categories">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={projectFilter === category ? "active" : ""}
                onClick={() => setProjectFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                className="project-card"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <div className="project-image-wrap">
                  <Image
                    src={project.image}
                    alt={`${project.title} concept visual`}
                    width={1200}
                    height={720}
                    className="project-image"
                  />
                </div>
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span>{project.year}</span>
                </div>
                <p>{project.description}</p>
                <p className="impact">{project.impact}</p>
                <p className="stack">{project.stack}</p>
                <div className="project-actions">
                  <a href={project.live}>Live Demo</a>
                  <a href={project.code}>Code</a>
                  <span className="category-tag">{project.category}</span>
                </div>
                <details className="prompt-box">
                  <summary>Generate in ChatGPT</summary>
                  <p>{project.prompt}</p>
                </details>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="section"
          id="coding-stack"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          custom={0.14}
        >
          <div className="section-head">
            <p className="eyebrow">Toolkit</p>
            <h2>Coding Stack</h2>
          </div>
          <div className="stack-grid">
            {stackGroups.map((group) => (
              <article className="panel" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skills-wrap">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="stack-note">
            Also comfortable with: {skills.join(" • ")}
          </p>
        </motion.section>

        <motion.section
          className="section"
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          custom={0.15}
        >
          <div className="section-head">
            <p className="eyebrow">Journey</p>
            <h2>Experience</h2>
          </div>
          <div className="experience-list">
            {experiences.map((item) => (
              <article className="experience-item" key={item.role}>
                <div className="experience-meta">
                  <h3>{item.role}</h3>
                  <span>{item.period}</span>
                </div>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
          <article className="panel education-panel">
            <h3>Education</h3>
            <ul>
              <li>B.E. Electrical Engineering - Jadavpur University</li>
              <li>BS Data Science - IIT Madras</li>
            </ul>
          </article>
        </motion.section>

        <motion.section
          className="section"
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          custom={0.16}
        >
          <div className="section-head">
            <p className="eyebrow">Contact</p>
            <h2>Let us build something useful.</h2>
          </div>
          <p>
            Open to internships, collaborative projects, and full-time opportunities in software, data, and
            AI.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href="mailto:your-email@example.com">
              Email Me
            </a>
            <a className="btn btn-ghost" href="#" aria-label="LinkedIn profile">
              LinkedIn
            </a>
            <a className="btn btn-ghost" href="#" aria-label="GitHub profile">
              GitHub
            </a>
          </div>
        </motion.section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href="#top">
              Ranindram<span>.dev</span>
            </a>
            <p>
              Building modern products across web, AI, and data systems with a strong engineering and
              design mindset.
            </p>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#coding-stack">Coding Stack</a>
            <a href="#experience">Experience</a>
            <a href="/resume.pdf" download>
              Resume
            </a>
          </div>
          <div className="footer-col">
            <h3>Connect</h3>
            <a href="mailto:your-email@example.com">your-email@example.com</a>
            <a href="#" aria-label="LinkedIn profile">
              LinkedIn
            </a>
            <a href="#" aria-label="GitHub profile">
              GitHub
            </a>
            <a href="#top">Back to top</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {year} Ranindram Dutta. All rights reserved.</p>
          <p>Designed and developed with Next.js, Tailwind CSS, and Framer Motion.</p>
        </div>
      </footer>
    </>
  );
}
