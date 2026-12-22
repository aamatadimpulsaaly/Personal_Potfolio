import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

const ProjectCard = ({ project, index = 0 }) => {
  const imageSrc = assetUrl(project.imageUrl || '/images/unityfeast-preview.svg');

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-card__media">
        <img
          src={imageSrc}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
        />
        {project.status && (
          <span className="project-card__status">{project.status}</span>
        )}
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{project.category || 'Web Application'}</span>
        <h3 className="project-card__title">{project.title}</h3>
        {project.subtitle && (
          <p className="project-card__subtitle">{project.subtitle}</p>
        )}
        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tech">
          {(project.techStack || []).slice(0, 6).map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__footer">
          <Link to={`/projects/${project._id}`} className="btn btn--primary btn--sm">
            View Details
            <ArrowUpRight size={15} />
          </Link>

          <div className="project-card__links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
              >
                <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${project.title} Live Demo`}
                title="Live Demo"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
