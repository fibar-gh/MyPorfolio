import { useEffect, useState } from 'react';
import PageTransition from '../components/PageTransition.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Loader from '../components/Loader.jsx';
import { api } from '../services/api.js';
import '../styles/Projects.css';

const fallbackProjects = [
  {
    _id: 'fallback-1',
    title: 'MERN Admin Dashboard',
    description: 'A secure dashboard with JWT login, project CRUD, message management, and responsive glassmorphism UI.',
    technologies: ['React', 'Express', 'MongoDB', 'JWT'],
    githubLink: 'https://github.com',
    liveLink: 'https://vercel.com'
  },
  {
    _id: 'fallback-2',
    title: 'Freelance Landing System',
    description: 'A conversion-focused website with animated pages, contact forms, and API-backed content sections.',
    technologies: ['React', 'Node.js', 'CSS Grid'],
    githubLink: 'https://github.com',
    liveLink: 'https://vercel.com'
  }
];

function Projects({ embedded = false }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data.projects.length ? data.projects : fallbackProjects);
      } catch (err) {
        setProjects(fallbackProjects);
        setError('Showing sample projects. Connect MongoDB and start the backend for live data.');
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  const content = (
    <section className="section projects-section">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2>{embedded ? 'Featured Projects' : 'Projects'}</h2>
        <p>Dynamic project cards are fetched from MongoDB through the Express REST API.</p>
      </div>
      {error && <div className="notice">{error}</div>}
      {loading ? <Loader /> : <div className="projects-grid">{projects.map(project => <ProjectCard key={project._id} project={project} />)}</div>}
    </section>
  );

  if (embedded) return content;
  return <PageTransition>{content}</PageTransition>;
}

export default Projects;
