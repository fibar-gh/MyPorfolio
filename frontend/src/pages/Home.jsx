import Hero from '../components/Hero.jsx';
import Skills from '../components/Skills.jsx';
import PageTransition from '../components/PageTransition.jsx';
import Projects from './Projects.jsx';
import '../styles/Home.css';

function Home() {
  return (
    <PageTransition>
      <Hero />
      <section className="section highlights">
        <div className="highlight glass"><strong>25+</strong><span>UI components shipped</span></div>
        <div className="highlight glass"><strong>10+</strong><span>Full-stack projects</span></div>
        <div className="highlight glass"><strong>100%</strong><span>Responsive builds</span></div>
      </section>
      <Skills />
      <Projects embedded />
    </PageTransition>
  );
}

export default Home;
