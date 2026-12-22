import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, Trophy } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { usePortfolioData } from '../hooks/usePortfolioData';

const CredentialsSection = () => {
  const { internships, certifications, hackathons } = usePortfolioData();
  const [activeTab, setActiveTab] = useState('certifications');

  return (
    <section id="credentials" className="section section--charcoal">
      <div className="container">
        <SectionHeader
          eyebrow="Experience &amp; Recognition"
          title="Internships, certifications &amp;"
          accentWord="hackathons"
          subtitle="Hands-on internship experience paired with continuous learning across programming, UI/UX, and design."
        />

        <div className="credentials__layout">
          {internships.map((intern, index) => (
            <motion.article
              key={intern.company}
              className="exp-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="exp-card__top">
                <div>
                  <h3 className="exp-card__company">{intern.company}</h3>
                  <p className="exp-card__role">{intern.role}</p>
                </div>
                <span className="tag tag--accent">
                  <Briefcase size={13} style={{ marginRight: '0.35rem' }} />
                  {intern.status}
                </span>
              </div>
              <div className="exp-card__date">
                <Calendar size={14} />
                {intern.period}
              </div>
              <p className="exp-card__desc">{intern.summary}</p>
            </motion.article>
          ))}
        </div>

        <div className="tabs" role="tablist" aria-label="Credentials categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certifications'}
            className={`tab-btn ${activeTab === 'certifications' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            Certifications
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hackathons'}
            className={`tab-btn ${activeTab === 'hackathons' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('hackathons')}
          >
            Hackathons
          </button>
        </div>

        {activeTab === 'certifications' ? (
          <motion.div
            key="certifications"
            className="certs-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {certifications.map(({ issuer, items }) => (
              <div key={issuer} className="cert-card">
                <div className="cert-card__issuer">
                  <Award size={15} />
                  {issuer}
                </div>
                <ul className="cert-card__list">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="hackathons"
            className="hackathons-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {hackathons.map((event) => (
              <div key={event} className="hack-card">
                <div className="hack-card__icon"><Trophy size={18} /></div>
                <span className="hack-card__title">{event}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CredentialsSection;
