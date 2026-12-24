import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
import PropTypes from "prop-types";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import "./index.css";

const featured = [
  {
    number: "01",
    title: "Automated Class Attendance",
    type: "FULL-STACK · EDTECH",
    description: "A web-based attendance platform built around rotating QR codes, live session records, role-based access and automatic eligibility calculations. Its documented unit-test suite passed all nine included tests.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    image: "/projects/automated-attendance.png",
    href: null,
    accent: "gold",
  },
  {
    number: "02",
    title: "RoadVision",
    type: "COMPUTER VISION · AI",
    description: "A computer vision system that classifies road images into cracks, potholes, uneven surfaces and normal road using a fine-tuned MobileNetV2 model, with 84.11% test accuracy and a 0.86 macro F1-score.",
    stack: ["MobileNetV2", "TensorFlow", "FastAPI", "React", "Python"],
    image: "/projects/roadvision.png",
    href: null,
    accent: "blue",
  },
];

const skills = ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Python", "TensorFlow", "Figma"];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 42, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
};

function ProjectFeature({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 70, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, scale: 1.012 }}
      className={`feature-card feature-${project.accent} group`}
    >
      <div className="feature-visual">
        <img src={project.image} alt={`${project.title} project preview`} onError={(e) => { e.currentTarget.style.display = "none"; }} />
        <div className="visual-fallback">
          <span className="visual-index">{project.number} / SELECTED WORK</span>
          <span className="visual-symbol">{index === 0 ? "⌗" : "◉"}</span>
          <span className="visual-caption">{index === 0 ? "SCAN. VERIFY. RECORD." : "SEE THE ROAD DIFFERENTLY."}</span>
        </div>
        <div className="visual-overlay" />
        <span className="visual-open">↗</span>
      </div>
      <div className="feature-copy">
        <div className="eyebrow">{project.type}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-row">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.href ? <a href={project.href} target="_blank" rel="noreferrer" className="text-link">Explore project <span>↗</span></a> : <span className="text-link">Project overview <span>↗</span></span>}
      </div>
    </motion.article>
  );
}

ProjectFeature.propTypes = {
  project: PropTypes.shape({
    number: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    image: PropTypes.string.isRequired,
    href: PropTypes.string,
    accent: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default function LandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const heroY = useTransform(smoothProgress, [0, 0.25], [0, -115]);

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} />
      <Navbar />
      <main>
        <section className="hero-section" ref={heroRef}>
          <div className="hero-grid" />
          <motion.div className="hero-orb hero-orb-one" animate={{ x: [0, 42, -18, 0], y: [0, -28, 20, 0], scale: [1, 1.14, .94, 1] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="hero-orb hero-orb-two" animate={{ x: [0, -32, 20, 0], y: [0, 24, -18, 0] }} transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="hero-content" style={{ y: heroY }}>
            <motion.div className="availability" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>
              <span className="availability-dot" /> AVAILABLE FOR SELECT PROJECTS
            </motion.div>
            <div className="hero-kicker">DAVIES DAVID EGHOSA <span>— PORTFOLIO / 2026</span></div>
            <motion.h1 initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .12, delayChildren: .35 } } }}>
              <motion.span variants={{ hidden: { y: 100, opacity: 0, rotateX: -35 }, show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}>I build</motion.span>
              <motion.span className="hero-line-accent" variants={{ hidden: { y: 100, opacity: 0, rotateX: -35 }, show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}>digital things<span className="hero-period">.</span></motion.span>
              <motion.span variants={{ hidden: { y: 100, opacity: 0, rotateX: -35 }, show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}>with intent.</motion.span>
            </motion.h1>
            <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 1 }}>
              <p>Frontend developer and computer science student turning thoughtful ideas into useful, expressive digital experiences.</p>
              <div className="hero-actions">
                <Link to="/projects" className="button-primary">Explore my work <span>↗</span></Link>
                <a href="mailto:dtechservices2@gmail.com" className="button-quiet">Let's talk <span>↗</span></a>
              </div>
            </motion.div>
          </motion.div>
          <div className="hero-side-note">INDEPENDENT THINKING / INTENTIONAL BUILDING</div>
          <motion.div className="hero-scroll" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>SCROLL TO EXPLORE <span>↓</span></motion.div>
        </section>

        <section className="intro-section section-wrap">
          <Reveal><div className="section-label"><span>01</span> / A LITTLE ABOUT ME</div></Reveal>
          <div className="intro-grid">
            <Reveal className="intro-heading"><h2>Good design gets attention. <em>Great experiences</em> make it matter.</h2></Reveal>
            <Reveal delay={.15} className="intro-copy">
              <p>I'm Davies David, a frontend developer based in Nigeria and a Computer Science student at the University of Lagos. I enjoy the space where engineering, interaction and visual design meet.</p>
              <p>I care about clean implementation, considered details and interfaces that feel as good to use as they look.</p>
              <Link to="/about" className="text-link">More about me <span>↗</span></Link>
            </Reveal>
          </div>
        </section>

        <section className="work-section section-wrap">
          <Reveal><div className="section-label"><span>02</span> / SELECTED WORK <span className="label-line" /></div></Reveal>
          <div className="work-heading">
            <Reveal><h2>Built to <em>make a difference.</em></h2></Reveal>
            <Reveal delay={.12}><p>A few projects that reflect how I think, design and build.</p></Reveal>
          </div>
          <div className="featured-list">{featured.map((project, i) => <ProjectFeature key={project.number} project={project} index={i} />)}</div>
          <div className="all-work-row"><span>MORE EXPERIMENTS, BUILDS & IDEAS</span><Link to="/projects" className="button-outline">View all projects <span>↗</span></Link></div>
        </section>

        <section className="capabilities-section section-wrap">
          <Reveal><div className="section-label"><span>03</span> / THE TOOLKIT</div></Reveal>
          <div className="capabilities-grid">
            <Reveal><h2>Curiosity is part of the <em>stack.</em></h2><p className="muted-copy">The tools change. The goal stays the same: build something useful, clear and memorable.</p></Reveal>
            <Reveal delay={.15} className="skill-cloud">{skills.map((skill, i) => <motion.span key={skill} whileHover={{ y: -5, rotate: i % 2 ? 2 : -2 }} transition={{ type: "spring", stiffness: 300 }}>{skill}</motion.span>)}</Reveal>
          </div>
        </section>

        <section className="contact-section section-wrap">
          <div className="contact-panel">
            <motion.div className="contact-glow" animate={{ scale: [1, 1.25, 1], opacity: [.25, .5, .25] }} transition={{ duration: 7, repeat: Infinity }} />
            <Reveal><div className="section-label"><span>04</span> / WHAT'S NEXT?</div><h2>Have an idea?<br /><em>Let's make it real.</em></h2><p>I'm always open to interesting projects, collaborations and conversations.</p><a href="mailto:dtechservices2@gmail.com" className="button-primary">Start a conversation <span>↗</span></a></Reveal>
            <span className="contact-mark">D/</span>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
