import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          <div>
            <h3 className="footer-title">VetCare+</h3>
            <div className="footer-info">
              <p>📞 (555) 123-4567</p>
              <p>📧 info@vetcareplus.com</p>
              <p>📍 Av. Principal 123, Ciudad</p>
            </div>
          </div>

          <div>
            <h4 className="footer-subtitle">Horarios de Atención</h4>
            <p>Lun - Vie: 8:00 - 20:00</p>
            <p>Sáb: 9:00 - 18:00</p>
            <p>Dom: 10:00 - 16:00</p>
          </div>

          <div>
            <h4 className="footer-subtitle">Enlaces</h4>
            <ul className="footer-links">
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#emergencias">Emergencias</a></li>
              <li><a href="#citas">Agendar Cita</a></li>
              <li><a href="#sobre-nosotros">Sobre Nosotros</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-subtitle">Síguenos</h4>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <p className="footer-note">
              Comparte momentos especiales con tus mascotas
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 VetCare+. Todos los derechos reservados.</p>
          <div className="footer-bottom-links">
            <a href="#privacidad">Política de Privacidad</a>
            <a href="#terminos">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
