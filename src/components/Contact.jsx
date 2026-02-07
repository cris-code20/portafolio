import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import { supabase } from '../supabaseClient';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: null });

    try {
      // Validación básica
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error('Por favor, completa todos los campos requeridos');
      }

      // Enviar datos a Supabase
      const { error } = await supabase
        .from('contact_messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            subject: formData.subject || 'Sin asunto',
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      // Éxito
      setStatus({ 
        submitting: false, 
        submitted: true, 
        error: null 
      });
      
      // Resetear formulario
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      // Restablecer estado después de 5 segundos
      setTimeout(() => {
        setStatus({ submitting: false, submitted: false, error: null });
      }, 5000);

    } catch (error) {
      console.error('Error al enviar el mensaje:', error);
      setStatus({ 
        submitting: false, 
        submitted: false, 
        error: error.message 
      });
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      detail: 'contacto@tudominio.com',
      link: 'mailto:contacto@tudominio.com'
    },
    {
      icon: <FaPhone />,
      title: 'Teléfono',
      detail: '+1 (234) 567-8900',
      link: 'tel:+12345678900'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Ubicación',
      detail: 'Ciudad, País',
      link: '#'
    }
  ];

  return (
    <div className="contact-container">
      <motion.div 
        className="contact-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Contáctame</h2>
        <p className="section-description">
          ¿Tienes un proyecto en mente? Hablemos y hagámoslo realidad.
        </p>
      </motion.div>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Información de Contacto</h3>
          <p>
            Estoy disponible para discutir nuevas oportunidades y proyectos.
            No dudes en contactarme usando cualquiera de los siguientes medios.
          </p>
          
          <div className="contact-details">
            {contactInfo.map((info, index) => (
              <motion.div 
                key={index}
                className="contact-detail-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="contact-icon">{info.icon}</div>
                <div className="contact-detail">
                  <h4>{info.title}</h4>
                  <a href={info.link}>{info.detail}</a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="contact-form-container">
          <h3>Envíame un Mensaje</h3>
          
          {status.submitted ? (
            <motion.div 
              className="success-message"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <FaCheck className="success-icon" />
              <h4>¡Mensaje enviado!</h4>
              <p>Gracias por contactarme. Te responderé lo antes posible.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              {status.error && (
                <motion.div 
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaExclamationTriangle /> {status.error}
                </motion.div>
              )}
              
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Tu nombre *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Tu email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Asunto"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Tu mensaje *"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <motion.button
                type="submit"
                className="submit-btn"
                disabled={status.submitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {status.submitting ? (
                  'Enviando...'
                ) : (
                  <>
                    <FaPaperPlane /> Enviar Mensaje
                  </>
                )}
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;