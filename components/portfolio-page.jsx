"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
    image: "/project-covers/green-gambit.svg"
  },
  {
    title: "CareConnect",
    description:
      "Healthcare system concept with teleconsultation, centralized records, and AI-assisted workflows.",
    stack: "Web Platform • AI Integration",
    category: "AI",
    year: "2025",
    impact: "Improves care coordination by unifying consults, history, and assistive AI workflows.",
    featured: true,
    live: "#",
    code: "#",
    image: "/project-covers/careconnect.svg"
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
    image: "/project-covers/energy-optimizer.svg"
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
    image: "/project-covers/energy-dashboard.svg"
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
    image: "/project-covers/placement-portal.svg"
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
    image: "/project-covers/task-manager.svg"
  },
  {
    title: "Self-Balancing Robot",
    description:
      "IMU + PID-based control robot tuned for stable balancing with real-time embedded feedback loops.",
    stack: "Arduino • MPU6050 • PID Control",
    category: "Hardware",
    year: "2025",
    impact: "Delivered stable balance within ±5° tilt using calibrated closed-loop control.",
    live: "#",
    code: "#",
    image: "/project-covers/self-balancing-robot.svg"
  },
  {
    title: "Maze Solver Robot",
    description:
      "Autonomous maze traversal robot using sensor-driven control and embedded path-decision logic.",
    stack: "Embedded C • Sensors • Motors",
    category: "Hardware",
    year: "2025",
    impact: "Enabled real-time navigation decisions with robust sensor-feedback control loops.",
    live: "#",
    code: "#",
    image: "/project-covers/maze-solver.svg"
  },
  {
    title: "Rover - SPROS'26",
    description:
      "Rover subsystem work focused on arm simulation and command/telemetry communication reliability.",
    stack: "Communication Systems • Arm Simulation",
    category: "Systems",
    year: "2026",
    impact: "Improved subsystem coordination through clearer inter-module command and telemetry design.",
    live: "#",
    code: "#",
    image: "/project-covers/rover-spros.svg"
  },
  {
    title: "Kernel & Systems Lab",
    description:
      "Linux systems exploration project focused on kernel structure, system call behavior, and low-level workflows.",
    stack: "Linux • System Calls • Debugging",
    category: "Systems",
    year: "2025",
    impact: "Built practical systems intuition connecting user-space behavior with kernel internals.",
    live: "#",
    code: "#",
    image: "/project-covers/kernel-systems.svg"
  },
  {
    title: "Microplastic Detection and Classification",
    description:
      "Raspberry Pi based optical detection pipeline with ML-driven count estimation and classification workflow.",
    stack: "Raspberry Pi • Computer Vision • ML",
    category: "Research",
    year: "2026",
    impact: "Built a production-ready research app connecting hardware capture, analysis, and real-time visualization.",
    live: "#",
    code: "#",
    image: "/project-covers/microplastic-research.svg"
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
    classKey: "frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    classKey: "backend",
    items: ["Python", "Flask", "REST APIs", "SQL"],
  },
  {
    title: "Data & AI",
    classKey: "data-ai",
    items: ["Machine Learning", "Data Analysis", "Pandas", "Visualization"],
  },
  {
    title: "Tools",
    classKey: "tools",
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

const heroTitleLines = [
  "Building practical products",
  "at the intersection of design,",
  "data, and engineering.",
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
  const CONTACT_EMAIL = "ranindramduttadev.123@gmail.com";
  const CONTACT_LINKEDIN = "#";
  const CONTACT_GITHUB = "#";
  const [active, setActive] = useState("about");
  const [projectFilter, setProjectFilter] = useState("All");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [activeExperience, setActiveExperience] = useState(0);
  const [copied, setCopied] = useState(false);
  const experienceRef = useRef(null);
  const experienceItemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = Number(visible.target.getAttribute("data-exp-idx"));
          if (!Number.isNaN(idx)) setActiveExperience(idx);
        }
      },
      { threshold: [0.25, 0.45, 0.7] }
    );

    experienceItemsRef.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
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
      setIsScrolled(window.scrollY > 20);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      setScrollProgress(Math.min(Math.max(progress, 0), 1));

      if (experienceRef.current) {
        const rect = experienceRef.current.getBoundingClientRect();
        const sectionHeight = rect.height;
        const traveled = window.innerHeight * 0.65 - rect.top;
        const ratio = Math.min(Math.max(traveled / sectionHeight, 0), 1);
        setTimelineProgress(ratio);

        const cards = [...experienceRef.current.querySelectorAll(".experience-item")];
        const nearest = cards.findIndex((card) => {
          const cardRect = card.getBoundingClientRect();
          return cardRect.top <= window.innerHeight * 0.58 && cardRect.bottom >= window.innerHeight * 0.35;
        });
        setActiveExperience(nearest >= 0 ? nearest : 0);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      setCursor({ x: event.clientX, y: event.clientY, visible: true });
    };
    const onLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);
  const projectCategories = useMemo(
    () => ["All", "Web", "AI", "Data", "Systems", "Hardware", "Research"],
    []
  );
  const projectCategoryCounts = useMemo(() => {
    const counts = projects.reduce((acc, project) => {
      acc[project.category] = (acc[project.category] || 0) + 1;
      return acc;
    }, {});
    counts.All = projects.length;
    return counts;
  }, []);
  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return projects;
    return projects.filter((project) => project.category === projectFilter);
  }, [projectFilter]);

  const handleProjectMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width - 0.5) * 8).toFixed(2);
    const rotateX = ((0.5 - y / rect.height) * 8).toFixed(2);
    card.style.setProperty("--rx", `${rotateX}deg`);
    card.style.setProperty("--ry", `${rotateY}deg`);
  };

  const resetProjectTilt = (event) => {
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  const handleMagneticMove = (event) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    node.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  };

  const resetMagnetic = (event) => {
    event.currentTarget.style.transform = "translate(0px, 0px)";
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch (_error) {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div
        className={`cursor-spotlight${cursor.visible ? " visible" : ""}`}
        aria-hidden="true"
        style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
      />
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />

      <header className={`site-header${isScrolled ? " scrolled" : ""}`} id="top">
        <a className="logo" href="#top">
          Ranindram<span>.dev</span>
        </a>
        <nav className="main-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""}>
              {item.label}
              {active === item.id && <motion.span layoutId="navDot" className="nav-indicator" />}
            </a>
          ))}
        </nav>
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
          <p className="hero-status">Available for internships • Open to research opportunities</p>
          <p className="eyebrow">EE @ Jadavpur University | BS Data Science @ IIT Madras</p>
          <div className="hero-shell">
            <div className="hero-main">
              <h1>
                {heroTitleLines.map((line, idx) => (
                  <motion.span
                    key={line}
                    className="hero-line"
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.46, delay: 0.18 + idx * 0.09 }}
                  >
                    {idx === 1 ? (
                      <>
                        at the intersection of <span className="accent-word">design</span>,
                      </>
                    ) : idx === 2 ? (
                      <>
                        <span className="accent-word">data</span>, and <span className="accent-word">engineering</span>.
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                ))}
              </h1>
              <div className="hero-divider" />
              <p className="intro">
                I am Ranindram Dutta, a first-year Electrical Engineering student focused on web development,
                AI/ML systems, and sustainable technology products.
              </p>
            </div>
            <motion.aside
              className="hero-presence"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.46 }}
            >
              <p className="presence-label">Now Building</p>
              <h3>AI + Engineering Systems</h3>
              <ul>
                <li>Smart healthcare triage</li>
                <li>Energy and environment analytics</li>
                <li>Robotics + control prototypes</li>
              </ul>
              <div className="presence-metrics">
                <span>10+ Projects</span>
                <span>2 Academic Tracks</span>
              </div>
              <div className="presence-stack">
                <span>React</span>
                <span>Python</span>
                <span>ML</span>
                <span>Embedded</span>
              </div>
            </motion.aside>
          </div>
          <div className="hero-actions">
            <a
              className="btn btn-primary magnetic"
              href="#projects"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              View Projects
            </a>
            <a
              className="btn btn-ghost magnetic"
              href="/resume.pdf"
              download
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              Download Resume
            </a>
            <a
              className="btn btn-ghost magnetic"
              href="#contact"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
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
              <h3>6+</h3>
              <p>Portfolio-grade projects shipped</p>
            </motion.article>
            <motion.article whileHover={{ y: -2 }}>
              <h3>AI + Data + Web</h3>
              <p>Cross-domain software systems</p>
            </motion.article>
            <motion.article whileHover={{ y: -2 }}>
              <h3>Full-stack + Hardware</h3>
              <p>Robotics, control, and product engineering</p>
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
                <span>{category}</span>
                <small>{projectCategoryCounts[category] || 0}</small>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                className="project-card"
                data-featured={project.featured ? "true" : "false"}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
                onMouseMove={handleProjectMove}
                onMouseLeave={resetProjectTilt}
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
                {project.featured && <p className="featured-badge">Featured Project</p>}
                <p>{project.description}</p>
                <p className="impact">{project.impact}</p>
                <p className="stack">{project.stack}</p>
                <div className="project-actions">
                  <a href={project.live} onMouseMove={handleMagneticMove} onMouseLeave={resetMagnetic}>
                    Live Demo
                  </a>
                  <a href={project.code} onMouseMove={handleMagneticMove} onMouseLeave={resetMagnetic}>
                    GitHub
                  </a>
                  <a href={project.live} onMouseMove={handleMagneticMove} onMouseLeave={resetMagnetic}>
                    Case Study
                  </a>
                </div>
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
              <article className={`panel stack-panel ${group.classKey}`} key={group.title}>
                <h3>
                  {group.title}
                </h3>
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
          <div
            className="experience-list"
            ref={experienceRef}
            style={{ "--timeline-progress": `${timelineProgress}` }}
          >
            {experiences.map((item, idx) => (
              <article
                className={`experience-item${activeExperience === idx ? " active" : ""}`}
                key={item.role}
                data-exp-idx={idx}
                ref={(el) => {
                  experienceItemsRef.current[idx] = el;
                }}
              >
                <div className="experience-card">
                  <div className="experience-meta">
                    <h3>{item.role}</h3>
                    <span>
                      {item.period}
                      {item.period.includes("Present") && <em className="present-badge">Present</em>}
                    </span>
                  </div>
                  <p>{item.details}</p>
                </div>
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
          className="section contact-section"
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
          <p className="contact-note">
            Available for internships, research collaborations, and impactful engineering projects.
          </p>
          <div className="contact-actions">
            <a
              className="btn btn-primary magnetic"
              href={`mailto:${CONTACT_EMAIL}`}
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              Email Me
            </a>
            <button
              className="btn btn-ghost magnetic"
              type="button"
              onClick={copyEmail}
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              {copied ? "Copied ✓" : "Copy Email"}
            </button>
            <a
              className="btn btn-ghost magnetic"
              href={CONTACT_LINKEDIN}
              aria-label="LinkedIn profile"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              LinkedIn
            </a>
            <a
              className="btn btn-ghost magnetic"
              href={CONTACT_GITHUB}
              aria-label="GitHub profile"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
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
            <p className="footer-tagline">Kolkata, India • AI + Systems Engineer</p>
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
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <a href={CONTACT_LINKEDIN} aria-label="LinkedIn profile">
              LinkedIn
            </a>
            <a href={CONTACT_GITHUB} aria-label="GitHub profile">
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
