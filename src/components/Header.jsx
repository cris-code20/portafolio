import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaBars, FaTimes } from 'react-icons/fa';
import TypewriterHeader from './TypewriterHeader';

const Header = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'contact', label: 'Contacto' }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => scrollToSection('home')}>
          <FaCode className="logo-icon" />
          <span>Portafolio.dev</span>
        </div>

        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => {
                scrollToSection(item.id);
                setIsMenuOpen(false);
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  className="underline" 
                  layoutId="underline"
                />
              )}
            </button>
          ))}
          <a 
            href="/CV.pdf" 
            className="resume-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Descargar CV
          </a>
        </nav>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      
      <div className="header-content">
        <TypewriterHeader />
      </div>
    </header>
  );
};

export default Header;