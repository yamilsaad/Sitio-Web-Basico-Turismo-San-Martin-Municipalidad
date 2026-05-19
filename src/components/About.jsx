import '../styles/About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="about-title">Descubre San Martín</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              San Martín, ubicado en la provincia de San Juan, es reconocido 
              por sus impresionantes paisajes, viñedos y la producción de vinos de alta calidad.
            </p>
            <p>
              Nuestro paisaje único combina la majestuosidad de la Cordillera de los Andes 
              con extensos campos de vid que crean un escenario inolvidable para todos 
              nuestros visitantes.
            </p>
            <p>
              Te invitamos a disfrutar de la calidez de nuestra gente, la excelencia de 
              nuestros vinos y la belleza natural que nos rodea.
            </p>
          </div>
          <div className="about-features">
            <div className="feature-card">
              <div className="feature-icon">🍷</div>
              <h3>Enoturismo</h3>
              <p>Visita las mejores bodegas de la región</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏔️</div>
              <h3>Naturaleza</h3>
              <p>Paisajes únicos de montaña</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌄</div>
              <h3>Aventura</h3>
              <p>Actividades al aire libre</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

