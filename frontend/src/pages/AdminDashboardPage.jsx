import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/Toast';
import { contactApi, projectApi } from '../services/api';

const EMPTY_PROJECT = {
  title: '',
  subtitle: '',
  category: 'Web Application',
  description: '',
  detailedDescription: '',
  highlights: '',
  techStack: '',
  imageUrl: '',
  githubUrl: '',
  liveUrl: '',
  status: 'Academic Project',
  order: 0,
  featured: false,
};

const AdminDashboardPage = () => {
  const { admin, logout } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [projRes, msgRes] = await Promise.all([
        projectApi.getAll(),
        contactApi.getAll(),
      ]);
      setProjects(projRes.data?.data || []);
      setMessages(msgRes.data?.data || []);
    } catch (err) {
      showToast(
        err.response?.data?.message || 'Failed to load dashboard data.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
    setModalOpen(true);
  };

  const openEditModal = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || '',
      subtitle: project.subtitle || '',
      category: project.category || 'Web Application',
      description: project.description || '',
      detailedDescription: project.detailedDescription || '',
      highlights: (project.highlights || []).join('\n'),
      techStack: (project.techStack || []).join(', '),
      imageUrl: project.imageUrl || '',
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      status: project.status || 'Academic Project',
      order: project.order ?? 0,
      featured: Boolean(project.featured),
    });
    setModalOpen(true);
  };

  const handleSaveProject = async (event) => {
    event.preventDefault();
    setSaving(true);

    const payload = {
      ...form,
      techStack: form.techStack
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      highlights: form.highlights
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await projectApi.update(editingId, payload);
        showToast('Project updated successfully.', 'success');
      } else {
        await projectApi.create(payload);
        showToast('Project created successfully.', 'success');
      }
      setModalOpen(false);
      await loadDashboardData();
    } catch (err) {
      showToast(
        err.response?.data?.message || 'Could not save project. Check your inputs.',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (project) => {
    if (!window.confirm(`Delete project "${project.title}"?`)) return;
    try {
      await projectApi.remove(project._id);
      showToast('Project deleted.', 'success');
      setProjects((prev) => prev.filter((item) => item._id !== project._id));
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete project.', 'error');
    }
  };

  const handleUpdateMessageStatus = async (id, status) => {
    try {
      await contactApi.updateStatus(id, status);
      setMessages((prev) =>
        prev.map((msg) => (msg._id === id ? { ...msg, status } : msg))
      );
      showToast('Message status updated.', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update status.', 'error');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this contact message permanently?')) return;
    try {
      await contactApi.remove(id);
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
      showToast('Message deleted.', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete message.', 'error');
    }
  };

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  return (
    <main className="admin-dashboard">
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>Portfolio Admin Dashboard</h1>
            <p>Signed in as {admin?.name} ({admin?.email})</p>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--secondary btn--sm">
              <ExternalLink size={15} />
              View Live Site
            </Link>
            <button type="button" className="btn btn--danger btn--sm" onClick={logout}>
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <div className="admin-stat-card__label">Total Projects</div>
            <div className="admin-stat-card__value">{projects.length}</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__label">Total Messages</div>
            <div className="admin-stat-card__value">{messages.length}</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__label">Unread Messages</div>
            <div className="admin-stat-card__value">{unreadCount}</div>
          </div>
        </div>

        <div className="admin-panel-header">
          <div className="tabs" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`tab-btn ${tab === 'projects' ? 'tab-btn--active' : ''}`}
              onClick={() => setTab('projects')}
            >
              Projects ({projects.length})
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'messages' ? 'tab-btn--active' : ''}`}
              onClick={() => setTab('messages')}
            >
              Messages ({messages.length})
            </button>
          </div>

          {tab === 'projects' && (
            <button type="button" className="btn btn--primary btn--sm" onClick={openCreateModal}>
              <Plus size={16} />
              Add Project
            </button>
          )}
        </div>

        {loading ? (
          <div className="state-box">
            <div className="spinner spinner--lg" />
            <p>Loading dashboard data...</p>
          </div>
        ) : tab === 'projects' ? (
          <div className="admin-list">
            {projects.length === 0 ? (
              <div className="state-box">
                <p>No projects yet. Click "Add Project" to create one.</p>
              </div>
            ) : (
              projects.map((project) => (
                <article key={project._id} className="admin-item-card">
                  <div className="admin-item-card__info">
                    <div className="admin-item-card__title">
                      {project.title}
                      <span className="tag tag--accent">{project.status}</span>
                    </div>
                    <div className="admin-item-card__meta">
                      {project.category} · Display Order: {project.order ?? 0}
                    </div>
                    <p className="admin-item-card__desc">{project.description}</p>
                    <div className="project-card__tech" style={{ marginBottom: 0 }}>
                      {(project.techStack || []).map((tech) => (
                        <span key={tech} className="tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="admin-item-card__actions">
                    <Link to={`/projects/${project._id}`} className="btn btn--ghost btn--sm">
                      View
                    </Link>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => openEditModal(project)}
                    >
                      <Pencil size={14} />
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn--danger btn--sm"
                      onClick={() => handleDeleteProject(project)}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        ) : (
          <div className="admin-list">
            {messages.length === 0 ? (
              <div className="state-box">
                <Mail size={32} color="#ff7a18" />
                <p>No contact messages received yet.</p>
              </div>
            ) : (
              messages.map((msg) => (
                <article key={msg._id} className="admin-item-card">
                  <div className="admin-item-card__info">
                    <div className="admin-item-card__title">
                      {msg.subject}
                      <span className={`tag ${msg.status === 'unread' ? 'tag--accent' : ''}`}>
                        {msg.status}
                      </span>
                    </div>
                    <div className="admin-item-card__meta">
                      From: {msg.fullName} ({msg.email}) ·{' '}
                      {new Date(msg.createdAt).toLocaleString()}
                    </div>
                    <p className="admin-item-card__desc" style={{ whiteSpace: 'pre-wrap' }}>
                      {msg.message}
                    </p>
                  </div>
                  <div className="admin-item-card__actions">
                    <select
                      className="status-select"
                      aria-label={`Status for message from ${msg.fullName}`}
                      value={msg.status}
                      onChange={(e) => handleUpdateMessageStatus(msg._id, e.target.value)}
                    >
                      <option value="unread">Unread</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                    </select>
                    <button
                      type="button"
                      className="btn btn--danger btn--sm"
                      onClick={() => handleDeleteMessage(msg._id)}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>

      {modalOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2 id="project-modal-title">
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProject}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="proj-title">Title *</label>
                  <input
                    id="proj-title"
                    className="form-control"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="proj-category">Category</label>
                  <input
                    id="proj-category"
                    className="form-control"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="proj-subtitle">Subtitle</label>
                <input
                  id="proj-subtitle"
                  className="form-control"
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="proj-desc">Short Description *</label>
                <textarea
                  id="proj-desc"
                  className="form-control"
                  style={{ minHeight: '90px' }}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="proj-details">Detailed Description</label>
                <textarea
                  id="proj-details"
                  className="form-control"
                  style={{ minHeight: '110px' }}
                  value={form.detailedDescription}
                  onChange={(e) => setForm({ ...form, detailedDescription: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="proj-tech">Tech Stack (comma separated) *</label>
                <input
                  id="proj-tech"
                  className="form-control"
                  placeholder="React.js, Node.js, Express.js, MongoDB"
                  value={form.techStack}
                  onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="proj-highlights">Highlights (one per line)</label>
                <textarea
                  id="proj-highlights"
                  className="form-control"
                  style={{ minHeight: '90px' }}
                  value={form.highlights}
                  onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="proj-image">Image URL</label>
                  <input
                    id="proj-image"
                    className="form-control"
                    placeholder="/images/unityfeast-preview.svg or https://..."
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="proj-status">Status</label>
                  <select
                    id="proj-status"
                    className="form-control"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="Academic Project">Academic Project</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="proj-github">GitHub URL (optional)</label>
                  <input
                    id="proj-github"
                    className="form-control"
                    placeholder="https://github.com/..."
                    value={form.githubUrl}
                    onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="proj-live">Live Demo URL (optional)</label>
                  <input
                    id="proj-live"
                    className="form-control"
                    placeholder="https://..."
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="proj-order">Display Order</label>
                  <input
                    id="proj-order"
                    type="number"
                    className="form-control"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                  />
                </div>
                <div className="admin-checkbox-row" style={{ marginTop: '1.8rem' }}>
                  <input
                    id="proj-featured"
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  <label htmlFor="proj-featured">Mark as featured project</label>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.75rem' }}>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary btn--sm" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminDashboardPage;
