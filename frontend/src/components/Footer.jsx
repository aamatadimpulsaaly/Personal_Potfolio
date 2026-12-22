import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const Footer = () => {
  const { personalInfo } = usePortfolioData();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <Link to="/" className="navbar__brand">
              <span className="navbar__brand-mark">D<span>S</span></span>
              <span>{personalInfo.name}<span className="navbar__brand-dot">.</span></span>
            </Link>
            <p className="footer__brand-desc">
              B.Tech CSE undergraduate building responsive web interfaces, React.js projects, and MERN stack applications.
            </p>
          </div>

          <div className="footer__nav">
            <Link to="/#about">About</Link>
            <Link to="/#services">Services</Link>
            <Link to="/#projects">Projects</Link>
            <Link to="/#credentials">Experience</Link>
            <Link to="/#contact">Contact</Link>
          </div>

          <div className="footer__socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <Linkedin size={18} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile">
              <Github size={18} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="icon-btn" aria-label="Email">
              <Mail size={18} />
            </a>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="icon-btn" aria-label="Scroll back to top">
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {year} {personalInfo.name}. Built with React, Node.js, Express &amp; MongoDB.</p>
          <div className="footer__bottom-links">
            <span>{personalInfo.location}</span>
            <Link to="/admin" className="footer__admin-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={14} />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
