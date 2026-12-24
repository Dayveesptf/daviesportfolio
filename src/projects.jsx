import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import "./index.css";

import blogWebsite from "./assets/blog.png";
import healthAI from "./assets/health-ai.png";
import contractly from "./assets/contractly.png";
import retailRadar from "./assets/retail.png";
import landingPage from "./assets/landing-page.png";
import multiStepForm from "./assets/multi-step.png";
import ticTacToe from "./assets/tic-tac-toe.png";
import skillforge from "./assets/skill-forge.png";
import weatherApp from "./assets/weather-app.png";
import dTech from "./assets/d-tech.png";
import stopwatch from "./assets/stopwatch.png";
import todoList from "./assets/list.png";
import trustid from "./assets/trust-id.png";

const projects = [
  { title: "Automated Class Attendance System", category: "Full-stack", description: "A web-based attendance platform using rotating, short-lived QR codes, role-based access, live attendance records, eligibility calculations and CSV reporting. Its documented test suite passed all nine included unit tests.", image: "/projects/automated-attendance.png", tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"], href: "https://automated-attendance-beta.vercel.app/", featured: true, year: "2026", number: "01" },
  { title: "RoadVision — Road Defect Classification", category: "AI / Machine Learning", description: "A computer vision application that classifies road images as cracks, potholes, uneven surfaces or normal road using a fine-tuned MobileNetV2 model and a FastAPI inference service. The held-out test set recorded 84.11% accuracy and a macro F1-score of 0.86.", image: "/projects/roadvision.png", tech: ["Python", "TensorFlow", "MobileNetV2", "FastAPI", "React"], href: "https://road-defect-tau.vercel.app/", featured: true, year: "2026", number: "02" },
  { title: "Retail-Radar", category: "AI / Machine Learning", description: "Identifies retail store clusters and areas of high store density within a city, providing useful insights for entrepreneurs.", image: retailRadar, tech: ["React", "Data", "HTML", "Vercel"], href: "https://retail-radar-dd.vercel.app/", year: "2025", number: "03" },
  { title: "Titan Health AI", category: "AI / Machine Learning", description: "An AI-powered medical chatbot providing concise, health-focused answers and doctor referral support.", image: healthAI, tech: ["React", "AI", "HTML", "Vercel"], href: "https://titan-9njp4xlfy-davies-projects-f9479dfc.vercel.app/", year: "2025", number: "04" },
  { title: "D-Tech Coding Platform", category: "Full-stack", description: "An online coding platform offering interactive tutorials, real-time tests and exercises for aspiring developers.", image: dTech, tech: ["React", "Tailwind", "Vercel", "API"], href: "https://d-tech-services.vercel.app/", year: "2025", number: "05" },
  { title: "Skill Forge", category: "Full-stack", description: "A cloud-based, multi-tenant and role-based skills assessment platform.", image: skillforge, tech: ["React", "Tailwind", "TypeScript", "Database"], href: "https://skill-forge-tan.vercel.app/", year: "2025", number: "06" },
  { title: "Contractly", category: "AI / Machine Learning", description: "Upload contract documents and get AI-powered analysis of key terms, risks and insights.", image: contractly, tech: ["React", "Tailwind", "AI", "Vercel"], href: "https://contractly-kappa.vercel.app/", year: "2025", number: "07" },
  { title: "Blog Website", category: "Frontend", description: "A React blog website using local data and modern design patterns.", image: blogWebsite, tech: ["React", "Tailwind", "HTML"], href: "https://blog-website-dd.vercel.app/", year: "2025", number: "08" },
  { title: "Trust ID", category: "Full-stack", description: "A platform helping young people build verifiable financial credibility and supporting better-informed lending decisions.", image: trustid, tech: ["Database", "Tailwind", "HTML", "React"], href: "https://trust-id-theta.vercel.app/", year: "2025", number: "09" },
  { title: "Krea AI Landing Page", category: "Frontend", description: "A modern landing page recreation with expressive styling and responsive layouts.", image: landingPage, tech: ["TypeScript", "Tailwind", "HTML"], href: "https://krea-ai-landing-page.vercel.app/", year: "2025", number: "10" },
  { title: "Multi Step Form", category: "Frontend", description: "Advanced form handling with React, managing complex states and user inputs across multiple steps.", image: multiStepForm, tech: ["React", "Forms", "HTML"], href: "https://multi-step-form-nu-green.vercel.app/", year: "2025", number: "11" },
  { title: "Tic-Tac-Toe", category: "Experiments", description: "An interactive X and O game, playable between two users or against computer AI.", image: ticTacToe, tech: ["React", "Game", "HTML"], href: "https://prodigy-wd-03-tictactoe-one.vercel.app/", year: "2025", number: "12" },
  { title: "Weather App", category: "Frontend", description: "A weather application that uses an API to display weather details for cities worldwide.", image: weatherApp, tech: ["React", "API", "Tailwind"], href: "https://getweathernow-nine.vercel.app/", year: "2025", number: "13" },
  { title: "Stopwatch", category: "Experiments", description: "A stopwatch with start, pause, reset, stop and lap functionality.", image: stopwatch, tech: ["React", "Timer", "Tailwind"], href: "https://prodigy-wd-02-stopwatch-mocha.vercel.app/", year: "2025", number: "14" },
  { title: "To-Do List", category: "Experiments", description: "A task manager with priority ordering, completion tracking and an organised workflow.", image: todoList, tech: ["React", "State", "HTML"], href: "/", year: "2025", number: "15" },
];

const filters = ["All", "Full-stack", "Frontend", "AI / Machine Learning", "Data & Web", "Experiments"];

function ProjectCard({ project, index }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 35, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .55, delay: Math.min(index * .035, .28), ease: [.16, 1, .3, 1] }} whileHover={{ y: -9 }} className={`project-tile ${project.featured ? "project-tile-featured" : ""}`}>
      <div className="project-image-wrap">
        <img src={project.image} alt={`${project.title} preview`} onError={(e) => { e.currentTarget.style.display = "none"; }} />
        <div className="project-image-fallback"><span>{project.number} / PROJECT</span><strong>{project.title}</strong><small>PROJECT PREVIEW</small></div>
        <span className="project-image-arrow">↗</span>
      </div>
      <div className="project-tile-copy">
        <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="project-tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.href ? <a className="project-visit" href={project.href} target="_blank" rel="noreferrer">View project <span>↗</span></a> : <span className="project-visit">Project overview <span>↗</span></span>}
      </div>
    </motion.article>
  );
}

ProjectCard.propTypes = {
  index: PropTypes.number.isRequired,
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
    href: PropTypes.string,
    featured: PropTypes.bool,
    year: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired,
};

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible = useMemo(() => active === "All" ? projects : projects.filter((p) => p.category === active), [active]);
  return (
    <div className="site-shell">
      <Navbar />
      <main className="projects-page">
        <section className="projects-hero">
          <div className="hero-grid" />
          <div className="section-label"><span>SELECTED WORK / 2023—2026</span></div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }} className="projects-overline">A COLLECTION OF BUILDS & EXPERIMENTS</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 55, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, ease: [.16, 1, .3, 1] }}>Ideas, meet <em>execution.</em></motion.h1>
          <motion.p className="projects-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>From thoughtful interfaces to full-stack systems and machine learning experiments. Each project is a chance to solve a real problem and learn something new.</motion.p>
          <div className="projects-count"><strong>15</strong><span>PROJECTS<br />AND COUNTING</span><i /></div>
        </section>
        <section className="projects-content section-wrap">
          <div className="filter-bar" role="group" aria-label="Filter projects">
            {filters.map((filter) => <button key={filter} onClick={() => setActive(filter)} className={active === filter ? "filter-active" : ""}>{filter}<span>{filter === "All" ? projects.length : projects.filter((p) => p.category === filter).length}</span></button>)}
          </div>
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">{visible.map((project, i) => <ProjectCard key={project.number} project={project} index={i} />)}</AnimatePresence>
          </motion.div>
        </section>
        <section className="projects-cta section-wrap"><div><span className="section-label">HAVE SOMETHING IN MIND?</span><h2>Let's build the<br /><em>next one together.</em></h2><a href="mailto:dtechservices2@gmail.com" className="button-primary">Get in touch <span>↗</span></a></div></section>
      </main>
      <Footer />
    </div>
  );
}
