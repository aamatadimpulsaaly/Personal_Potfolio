import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, FolderGit2, RefreshCw, Settings2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import { useProjects } from '../hooks/useProjects';

const ProjectsSection = () => {
  const { projects, loading, error, refetch } = useProjects();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="section section--dark">
      <div className="container">
        <SectionHeader
          eyebrow="Portfolio"
          title="Featured"
          accentWord="projects"
          subtitle="Loaded dynamically from MongoDB through the Express REST API. Manage projects anytime from the protected admin dashboard."
        />

        {!loading && !error && projects.length > 0 && (
          <div className="projects__toolbar">
            <div className="projects__filters" role="tablist" aria-label="Filter projects by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-pill ${selectedCategory === category ? 'filter-pill--active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <Link to="/admin" className="btn btn--secondary btn--sm">
              <Settings2 size={15} />
              Manage Projects
            </Link>
          </div>
        )}

        {loading && (
          <div className="state-box">
            <div className="spinner spinner--lg" aria-label="Loading projects" />
            <p>Loading projects from database...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-box" role="alert">
            <AlertCircle size={36} color="#ef4444" />
            <h3>Could not fetch projects</h3>
            <p style={{ maxWidth: '460px' }}>{error}</p>
            <button type="button" className="btn btn--primary btn--sm" onClick={refetch}>
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredProjects.length === 0 && (
          <div className="state-box">
            <FolderGit2 size={36} color="#ff7a18" />
            <h3>No projects found</h3>
            <p>
              {selectedCategory === 'All'
                ? 'Run the database seed script or add projects via the admin dashboard.'
                : `No projects matched the "${selectedCategory}" category.`}
            </p>
          </div>
        )}

        {!loading && !error && filteredProjects.length > 0 && (
          <div className="projects__grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project._id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
