import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TypewriterHeader = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  
  const roles = ['Desarrollador Full Stack', 'Solucionador de Problemas'];
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 1500;

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[loopNum % roles.length];
      
      if (!isDeleting) {
        // Escribiendo
        if (currentIndex < currentRole.length) {
          setCurrentText(currentRole.substring(0, currentIndex + 1));
          setCurrentIndex(prev => prev + 1);
        } else {
          // Pausa después de escribir
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        // Borrando
        if (currentIndex > 0) {
          setCurrentText(currentRole.substring(0, currentIndex - 1));
          setCurrentIndex(prev => prev - 1);
        } else {
          // Cambiar a siguiente rol
          setIsDeleting(false);
          setLoopNum(prev => prev + 1);
        }
      }
    };

    const timer = setTimeout(
      handleTyping, 
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting, loopNum, roles]);

  return (
    <div className="typewriter-container">
      <h1 className="typewriter-title">
        Hola, soy <span className="highlight">[Cristopher]</span>
      </h1>
      <div className="typewriter-content">
        <span className="typewriter-text">{currentText}</span>
        <motion.span 
          className="cursor"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity }}
        >
          |
        </motion.span>
        <div className="editor-decoration">
          <span className="editor-line">1</span>
          <span className="editor-line">2</span>
          <span className="editor-line">3</span>
          <span className="editor-line">4</span>
        </div>
      </div>
    </div>
  );
};

export default TypewriterHeader;