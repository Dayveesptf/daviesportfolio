import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [location.pathname]);
  const links = [{ to: "/", label: "Home" }, { to: "/projects", label: "Projects" }, { to: "/about", label: "About" }];
  return (
    <motion.header className={`site-nav ${scrolled ? "nav-scrolled" : ""}`} initial={{ y: -90 }} animate={{ y: 0 }} transition={{ duration: .7, ease: [.16, 1, .3, 1] }}>
      <nav className="nav-inner">
        <Link to="/" className="brand-mark" aria-label="Davies home"><span>DAVIES</span><i>/{">"}</i></Link>
        <div className="desktop-links">{links.map((link) => <Link key={link.to} to={link.to} className={location.pathname === link.to ? "nav-current" : ""}>{link.label}</Link>)}</div>
        <a href="mailto:dtechservices2@gmail.com" className="nav-contact">LET'S TALK <span>↗</span></a>
        <button className={`mobile-toggle ${open ? "toggle-open" : ""}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}><span /><span /></button>
      </nav>
      <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .35, ease: [.16, 1, .3, 1] }}>{links.map((link, i) => <motion.div key={link.to} initial={{ x: -18, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * .06 }}><Link to={link.to}>{link.label}<span>↗</span></Link></motion.div>)}<a href="mailto:dtechservices2@gmail.com" className="mobile-email">dtechservices2@gmail.com</a></motion.div>}</AnimatePresence>
    </motion.header>
  );
}
