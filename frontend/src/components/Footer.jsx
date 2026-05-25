import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>MyvPortfolio</h3>
        <p>Building secure, scalable, beautiful web applications.</p>
      </div>
      <div className="footer-icons">
        <a href="https://github.com/fibar-gh" aria-label="GitHub"><FaGithub /></a>
        <a href="https://linkedin.com" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="mailto:fibarelorm@gmail.com" aria-label="Email"><FaEnvelope /></a>
      </div>
    </footer>
  );
}

export default Footer;
