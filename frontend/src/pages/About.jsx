import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition.jsx";
import Skills from "../components/Skills.jsx";
import "../styles/About.css";

function About() {
  return (
    <PageTransition>
      <section className="section about-hero">
        <motion.div
          className="about-panel glass"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="eyebrow">About me</p>
          <h1>I turn product ideas into fast, polished web experiences.</h1>
          <p>
            I am a full stack developer focused on modern JavaScript
            applications. My work blends clean React interfaces, secure Express
            APIs, MongoDB data models, and practical deployment workflows for
            teams and clients.
          </p>
          <p>
            I value readable code, reusable components, strong validation, and
            user-centered design. Whether it is a recruiter-facing portfolio,
            SaaS dashboard, or business website, I build with performance and
            maintainability in mind.
          </p>
        </motion.div>
        <motion.div
          className="timeline"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div>
            <span>01</span>
            <h3>Discovery</h3>
            <p>Understand business goals and user needs.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Build</h3>
            <p>Create scalable UI, REST APIs, and database schemas.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Deploy</h3>
            <p>Prepare production-ready Vercel, Render, and Atlas setup.</p>
          </div>
        </motion.div>
      </section>
      <Skills />
    </PageTransition>
  );
}

export default About;
