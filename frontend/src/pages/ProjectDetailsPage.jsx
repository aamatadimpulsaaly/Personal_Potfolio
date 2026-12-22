import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { projectApi } from '../services/api';
import { FALLBACK_PROJECTS } from '../data/resumeData';
import { assetUrl } from '../utils/assetUrl';

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadProject = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await projectApi.getById(id);
        if (active) setProject(response.data?.data || null);
      } catch (err) {
        const fallbackMatch = FALLBACK_PROJECTS.find((item) => item._id === id);
        if (active && fallbackMatch) {
          setProject(fallbackMatch);
        } else if (active) {
          setError(
            err.response?.data?.message || 'Unable to load project details.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProject();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="details-page">
        <div className="container">
          <div className="state-box" style={{ marginTop: '3rem' }}>
            <div className="spinner spinner--lg" aria-label="Loading project details" />
            <p>Loading project details...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="details-page">
        <div className="container">
          <Link to="/#projects" className="back-link">
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
          <div className="state-box" role="alert">
            <AlertCircle size={36} color="#ef4444" />
            <h2>Project unavailable</h2>
            <p>{error || 'The requested project could not be found.'}</p>
            <Link to="/#projects" className="btn btn--primary btn--sm">
              Return to Portfolio
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="details-page">
      <div className="container">
        <Link to="/#projects" className="back-link">
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <motion.div
          className="details-hero"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="tag tag--accent">{project.category || 'Web Application'}</span>
            <h1 className="details-hero__title">{project.title}</h1>
            {project.subtitle && (
              <p className="details-hero__subtitle">{project.subtitle}</p>
            )}
            <p className="details-hero__desc">
              {project.detailedDescription || project.description}
            </p>

            <div className="details-hero__actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <ExternalLink size={17} />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <Github size={17} />
                  View Source Code
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <span className="tag">
                  Links can be added anytime from the Admin Dashboard
                </span>
              )}
            </div>
          </div>

          <div className="details-media">
            <img
              src={assetUrl(project.imageUrl || '/images/unityfeast-preview.svg')}
              alt={`${project.title} preview`}
            />
          </div>
        </motion.div>

        <div className="details-grid">
          <div className="details-card">
            <h2>Project Overview</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {project.description}
            </p>

            {Array.isArray(project.highlights) && project.highlights.length > 0 && (
              <>
                <h2 style={{ marginTop: '1rem' }}>Key Highlights</h2>
                <ul className="details-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="details-card">
            <h2>Project Info</h2>
            <div className="details-meta-list">
              <div className="details-meta-item">
                <label>Status</label>
                <span>{project.status || 'Academic Project'}</span>
              </div>
              <div className="details-meta-item">
                <label>Category</label>
                <span>{project.category || 'Web Application'}</span>
              </div>
              <div className="details-meta-item">
                <label>Technology Stack</label>
                <div className="details-tech">
                  {(project.techStack || []).map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetailsPage;
