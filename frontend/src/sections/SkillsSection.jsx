import { motion } from 'framer-motion';
import { BookOpen, Code2, Database, Globe2, Layout, Palette, Sparkles, Wrench } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { usePortfolioData } from '../hooks/usePortfolioData';

const ICON_MAP = {
  programming: Code2,
  frontend: Layout,
  backend: Database,
  design: Palette,
  tools: Wrench,
  fundamentals: BookOpen,
};

const SkillsSection = () => {
  const { skillCategories, professionalSkills, languages } = usePortfolioData();

  return (
    <section id="skills" className="section section--charcoal">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &amp; core"
          accentWord="foundations"
          subtitle="Languages, frameworks, databases, design tools, and computer science fundamentals from my academic and project work."
        />

        <div className="skills__grid">
          {skillCategories.map(({ id, title, skills }, index) => {
            const Icon = ICON_MAP[id] || Code2;
            return (
              <motion.div
                key={id}
                className="skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <div className="skill-card__header">
                  <div className="skill-card__icon"><Icon size={20} /></div>
                  <h3 className="skill-card__title">{title}</h3>
                </div>
                <div className="skill-card__tags">
                  {skills.map((skill) => <span key={skill} className="tag">{skill}</span>)}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="skills__footer-row">
          <motion.div
            className="skill-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="skill-card__header">
              <div className="skill-card__icon"><Sparkles size={20} /></div>
              <h3 className="skill-card__title">Professional Skills</h3>
            </div>
            <div className="skill-card__tags">
              {professionalSkills.map((skill) => <span key={skill} className="tag tag--accent">{skill}</span>)}
            </div>
          </motion.div>

          <motion.div
            className="skill-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <div className="skill-card__header">
              <div className="skill-card__icon"><Globe2 size={20} /></div>
              <h3 className="skill-card__title">Languages</h3>
            </div>
            <div className="skill-card__tags">
              {languages.map((lang) => <span key={lang} className="tag">{lang}</span>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
