import { motion } from 'framer-motion';

const SectionHeader = ({ eyebrow, title, accentWord, subtitle, align = 'left' }) => {
  return (
    <motion.div
      className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title}{' '}
        {accentWord && <span className="accent">{accentWord}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
};

export default SectionHeader;
