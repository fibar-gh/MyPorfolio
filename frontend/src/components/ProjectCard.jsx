import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/ProjectCard.css';

function ProjectCard({ project }) {
  return (
    <motion.article
      className="project-card glass"
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="project-image">
        {project.image ? <img src={project.image} alt={project.title} /> : <div className="image-placeholder">Project Preview</div>}
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-tags">
          {(project.technologies || []).map(tech => <span key={tech}>{tech}</span>)}
        </div>
        <div className="project-links">
          {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer"><FaGithub /> Code</a>}
          {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live</a>}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
