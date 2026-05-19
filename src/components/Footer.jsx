import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>San Martín Turismo</h3>
            <p>Descubre el paisaje único de San Juan</p>
          </div>
          <div className="footer-section">
            <h4>Enlaces</h4>
            <ul>
              <li><a href="#hero">Inicio</a></li>
              <li><a href="#about">Sobre Nosotros</a></li>
              <li><a href="#attractions">Atractivos</a></li>
              <li><a href="#contact">Contacto</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Síguenos</h4>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} San Martín Turismo. Todos los derechos reservados.</p>
          <p className="footer-developer">
            Desarrollado por <a href="https://softtech-system.com/" target="_blank" rel="noopener noreferrer">Soft Tech Solutions</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

