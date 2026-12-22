import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Github, Linkedin, Mail, MapPin, Palette } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import { assetUrl } from '../utils/assetUrl';

const HeroSection = () => {
  const { personalInfo } = usePortfolioData();
  const typedText = useTypewriter(personalInfo.typingInterests);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Open to Web, Full Stack &amp; MERN Internships
          </div>

          <h1 className="hero__name">
            {personalInfo.firstName} <span>{personalInfo.lastName}</span>
          </h1>

          <p className="hero__role">
            {(personalInfo.roleParts || []).map((part, index, arr) => (
              <span key={part}>
                {part}
                {index < arr.length - 1 && <span className="sep">|</span>}
              </span>
            ))}
          </p>

          <div className="hero__typing" aria-live="polite">
            <span className="hero__typing-prefix">Focused on</span>
            <span>{typedText}</span>
            <span className="hero__cursor" aria-hidden="true" />
          </div>

          <p className="hero__intro">{personalInfo.heroIntro}</p>

          <div className="hero__cta">
            <button type="button" className="btn btn--primary" onClick={() => scrollTo('projects')}>
              View My Work
              <ArrowRight size={17} />
            </button>
            <button type="button" className="btn btn--secondary" onClick={() => scrollTo('contact')}>
              Contact Me
            </button>
            <a href={assetUrl(personalInfo.resumeUrl)} download="Aamata_Dimpul_Saaly_Resume.pdf" className="btn btn--ghost">
              <Download size={17} />
              Download Resume
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__socials">
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn Profile">
                <Linkedin size={18} />
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub Profile">
                <Github size={18} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="icon-btn" aria-label="Send email">
                <Mail size={18} />
              </a>
            </div>
            <span className="hero__location">
              <MapPin size={15} />
              {personalInfo.location}
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__card-frame">
            <img src={assetUrl('/images/profile-placeholder.svg')} alt={`${personalInfo.name} profile placeholder`} width="480" height="560" />
          </div>

          <motion.div
            className="hero__float-chip hero__float-chip--top"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Code2 size={17} />
            <span>MERN Stack</span>
          </motion.div>

          <motion.div
            className="hero__float-chip hero__float-chip--bottom"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <Palette size={17} />
            <span>UI/UX &amp; Design</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
