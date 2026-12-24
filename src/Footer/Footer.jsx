import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div><Link to="/" className="footer-brand">DAVIES<span>/</span></Link><p>Thoughtful code. Distinctive experiences.</p></div>
        <div className="footer-right"><span>HAVE A GOOD ONE? LET'S TALK.</span><a href="mailto:dtechservices2@gmail.com">dtechservices2@gmail.com ↗</a><div className="footer-socials"><a href="https://github.com/Dayveesptf" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a><a href="https://www.linkedin.com/in/davies-david-7a461a257" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a><a href="https://www.instagram.com/dtech.services" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a></div></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DAVIES DAVID EGHOSA</span><span>DESIGNED WITH INTENT <i>✳</i></span><Link to="/">BACK TO TOP ↑</Link></div>
    </footer>
  );
}
