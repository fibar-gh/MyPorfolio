import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero section">
      <div className="hero-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          Available for freelance and full-time roles
        </motion.p>
        <motion.h2
        className="name"
        initial={{opacity:0}}
        animate={{opacity:1}}
        >
          Mr.Ofori K.Ebenezer 
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Full Stack Developer building premium digital products.
        </motion.h1>
          <motion.div
            className="typing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            React.js • Node.js • Express.js • MongoDB • Firebase
          </motion.div>
        <motion.p
          className="hero-copy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          I craft responsive frontends, secure APIs, admin dashboards, and
          database-backed web apps that feel fast, reliable, and elegant.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <a href="/projects" className="btn primary">
            View Projects
          </a>
          <a href="/contact" className="btn ghost">
            Let's Talk
          </a>
        </motion.div>
        <div className="social-row">
          <a href="https://github.com/fibar-gh">
            <FaGithub />
          </a>
          <a href="https://linkedin.com">
            <FaLinkedin />
          </a>
        </div>
      </div>
      <motion.div
        className="hero-card glass"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25 }}
      >
        <div className="code-header">
          <span />
          <span />
          <span />
        </div>
        <pre>{`const developer = {\n  role: 'Full Stack',\n  focus: 'Scalable Apps',\n  stack: ['React', 'Node', 'MongoDB'],\n  status: 'Ready to build'\n};`}</pre>
        <div className="orbit-icons">
          <FaReact /> <FaNodeJs /> <SiExpress /> <SiMongodb />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
