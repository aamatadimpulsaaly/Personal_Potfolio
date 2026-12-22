import { motion } from 'framer-motion';
import { AppWindow, Code2, Figma, Layers, MonitorSmartphone, PenTool } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { usePortfolioData } from '../hooks/usePortfolioData';

const SERVICE_ICONS = {
  frontend: Code2,
  fullstack: Layers,
  responsive: MonitorSmartphone,
  uiux: Figma,
  graphic: PenTool,
  webapps: AppWindow,
};

const ServicesSection = () => {
  const { services } = usePortfolioData();

  return (
    <section id="services" className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="Capabilities"
          title="What I can help"
          accentWord="build"
          subtitle="Core development and design areas grounded in my coursework, internships, and hands-on projects."
          align="center"
        />

        <div className="services__grid">
          {services.map(({ id, title, description }, index) => {
            const Icon = SERVICE_ICONS[id] || Code2;
            return (
              <motion.article
                key={id}
                className="service-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="service-card__icon"><Icon size={24} /></div>
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__desc">{description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
