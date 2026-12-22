import { motion } from 'framer-motion';
import { GraduationCap, Target } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { usePortfolioData } from '../hooks/usePortfolioData';

const AboutSection = () => {
  const { personalInfo, aboutHighlights, technicalInterests, education } = usePortfolioData();

  return (
    <section id="about" className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering thoughtful web"
          accentWord="experiences"
          subtitle="Combining computer science fundamentals, responsive frontend development, and clean visual design."
        />

        <div className="about__grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <p className="about__summary">{personalInfo.professionalSummary}</p>

            <div className="about__metrics">
              {aboutHighlights.map(({ value, label }) => (
                <div key={label} className="metric-card">
                  <div className="metric-card__value">{value}</div>
                  <div className="metric-card__label">{label}</div>
                </div>
              ))}
            </div>

            <div className="about__goals">
              <h3>
                <Target size={19} />
                Career Goals &amp; Interests
              </h3>
              <p>{personalInfo.careerGoal}</p>
              <div className="about__interest-list">
                {technicalInterests.map((interest) => (
                  <span key={interest} className="tag">{interest}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <h3 className="timeline-heading">
              <GraduationCap size={24} />
              Education
            </h3>

            <div className="timeline">
              {education.map((edu) => (
                <div key={edu.degree} className="timeline__item">
                  <span className="timeline__dot" aria-hidden="true" />
                  <div className="timeline__meta">
                    <span className="timeline__period">{edu.period}</span>
                    <span className="timeline__score">{edu.score}</span>
                  </div>
                  <h4 className="timeline__title">{edu.degree}</h4>
                  <p className="timeline__institution">{edu.institution}</p>
                  {edu.note && <p className="timeline__note">{edu.note}</p>}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
