import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaDatabase } from 'react-icons/fa';
import { SiExpress, SiJsonwebtokens, SiMongodb, SiFirebase } from 'react-icons/si';
import '../styles/Skills.css';

const groups = [
  { title: 'Frontend', skills: [['HTML', FaHtml5], ['CSS', FaCss3Alt], ['JavaScript', FaJs], ['React.js', FaReact]] },
  { title: 'Backend', skills: [['Node.js', FaNodeJs], ['Express.js', SiExpress], ['JWT Authentication', SiJsonwebtokens]] },
  { title: 'Database', skills: [['MongoDB', SiMongodb], ['Mongoose', FaDatabase]] },
  { title: 'Tools', skills: [['Git', FaGitAlt], ['GitHub', FaGithub], ['Firebase', SiFirebase]] }
];

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">Technical toolkit</p>
        <h2>Skills that ship modern products</h2>
      </div>
      <div className="skills-grid">
        {groups.map((group, index) => (
          <motion.div
            className="skill-card glass"
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.skills.map(([name, Icon]) => (
                <span key={name}><Icon /> {name}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
