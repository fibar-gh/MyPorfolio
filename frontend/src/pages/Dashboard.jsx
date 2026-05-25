import { useEffect, useState } from 'react';
import { FiLogOut, FiTrash2, FiEdit, FiMail } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import ProjectForm from '../components/ProjectForm.jsx';
import Loader from '../components/Loader.jsx';
import '../styles/Dashboard.css';

function Dashboard() {
  const { user, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const loadData = async () => {
    setLoading(true);
    const [projectData, messageData] = await Promise.all([api.getProjects(), api.getMessages()]);
    setProjects(projectData.projects);
    setMessages(messageData.messages);
    setLoading(false);
  };

  useEffect(() => {
    loadData().catch(() => setLoading(false));
  }, []);

  const saveProject = async project => {
    try {
      setSaving(true);
      if (selectedProject) await api.updateProject(selectedProject._id, project);
      else await api.createProject(project);
      setNotice(selectedProject ? 'Project updated successfully.' : 'Project created successfully.');
      setSelectedProject(null);
      await loadData();
    } catch (error) {
      setNotice(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async id => {
    if (!confirm('Delete this project?')) return;
    await api.deleteProject(id);
    setProjects(prev => prev.filter(project => project._id !== id));
  };

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar glass">
        <h2>Portfolio CMS</h2>
        <p>{user?.name || 'Admin'}</p>
        <a href="/">View Site</a>
        <button onClick={logout}><FiLogOut /> Logout</button>
      </aside>
      <section className="dashboard-main">
        <div className="dashboard-header">
          <div><p className="eyebrow">Admin Dashboard</p><h1>Manage portfolio content</h1></div>
          <div className="stat-cards"><span>{projects.length} Projects</span><span>{messages.length} Messages</span></div>
        </div>
        {notice && <div className="notice">{notice}</div>}
        <ProjectForm selectedProject={selectedProject} onSubmit={saveProject} onCancel={() => setSelectedProject(null)} loading={saving} />
        {loading ? <Loader /> : (
          <div className="dashboard-grid">
            <section className="admin-card glass">
              <h2>Projects</h2>
              {projects.map(project => (
                <div className="admin-list-item" key={project._id}>
                  <div><strong>{project.title}</strong><p>{(project.technologies || []).join(', ')}</p></div>
                  <div className="row-actions">
                    <button onClick={() => setSelectedProject(project)}><FiEdit /></button>
                    <button onClick={() => deleteProject(project._id)}><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </section>
            <section className="admin-card glass">
              <h2><FiMail /> Contact Messages</h2>
              {messages.map(message => (
                <div className="message-item" key={message._id}>
                  <strong>{message.subject}</strong>
                  <p>{message.message}</p>
                  <small>{message.name} • {message.email}</small>
                </div>
              ))}
            </section>
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
