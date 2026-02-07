import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');

  const projects = [
    {
      id: 1,
      title: 'E-commerce Moderno',
      description: 'Plataforma de comercio electrónico con carrito de compras, pasarela de pago y panel de administración.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
      tags: ['React', 'express.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'fullstack'
    },
    {
      id: 2,
      title: 'Dashboard Analítico',
      description: 'Panel de control con gráficos interactivos y visualización de datos en tiempo real.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w-400&h=250&fit=crop',
      tags: ['React', 'D3.js', 'Express', 'PostgreSQL'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'frontend'
    },
    {
      id: 3,
      title: 'App de Tareas',
      description: 'Aplicación de gestión de tareas con recordatorios, categorías y colaboración en equipo.',
      image: 'https://images.unsplash.com/photo-1555633514-abcee6ab92e1?w=400&h=250&fit=crop',
      tags: ['React Native', 'Firebase', 'Redux'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'mobile'
    },
    {
      id: 4,
      title: 'API de Microservicios',
      description: 'Arquitectura de microservicios escalable con Docker y Kubernetes.',
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop',
      tags: ['Node.js', 'Docker', 'Kubernetes', 'Redis'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'backend'
    },
    {
      id: 5,
      title: 'Landing Page Interactiva',
      description: 'Sitio web corporativo con animaciones personalizadas y diseño responsive.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      tags: ['React', 'Framer Motion', 'GSAP', 'SASS'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'frontend'
    },
    {
      id: 6,
      title: 'Sistema de Reservas',
      description: 'Plataforma de reservas en línea con calendario integrado y confirmación automática.',
      image: 'https://images.unsplash.com/photo-1516487200032-8532cb603261?w=400&h=250&fit=crop',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'fullstack'
    }
  ];

  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'mobile', label: 'Mobile' }
  ];

  const filteredProjects = selectedCategory === 'todos' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="projects-container">
      <motion.div 
        className="projects-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Mis Proyectos</h2>
        <p className="section-description">
          Una selección de mis trabajos más recientes y destacados.
        </p>
        
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <motion.div 
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              
              <div className="project-footer">
                <span className="project-category">
                  <FaCode /> {project.category}
                </span>
                <button className="view-project-btn">
                  Ver Detalles
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;