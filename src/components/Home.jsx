import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaRocket } from 'react-icons/fa';

const Home = ({ scrollToSection }) => {
  const skills = [
    { icon: <FaReact />, name: 'React', level: 90 },
    { icon: <FaNodeJs />, name: 'Node.js', level: 85 },
    { icon: <FaDatabase />, name: 'Bases de Datos', level: 50 },
    { icon: <FaRocket />, name: 'DevOps', level: 25 }
  ];

  return (
    <div className="home-container">
      <motion.div 
        className="intro-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Sobre Mí</h2>
        <p className="intro-text">
          Soy un desarrollador apasionado por crear soluciones digitales innovadoras 
          y eficientes. Con experiencia en el desarrollo de aplicaciones web modernas 
          utilizando las últimas tecnologías y mejores prácticas.
        </p>
        
        <div className="stats-container">
          <div className="stat-card">
            <h3>20+</h3>
            <p>Proyectos Completados</p>
          </div>
          <div className="stat-card">
            <h3>2+</h3>
            <p>Años de Experiencia</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Clientes Satisfechos</p>
          </div>
        </div>
      </motion.div>

      <div className="skills-section">
        <h2>Habilidades Técnicas</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-icon">
                {skill.icon}
              </div>
              <div className="skill-info">
                <h4>{skill.name}</h4>
                <div className="skill-bar">
                  <div 
                    className="skill-level" 
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <span className="skill-percent">{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        className="cta-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <h2>¿Listo para trabajar juntos?</h2>
        <p>Explora mis proyectos o contáctame para tu próximo proyecto.</p>
        <div className="cta-buttons">
          <button 
            className="btn-primary"
            onClick={() => scrollToSection('projects')}
          >
            Ver Proyectos
          </button>
          <button 
            className="btn-secondary"
            onClick={() => scrollToSection('contact')}
          >
            Contactar
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;