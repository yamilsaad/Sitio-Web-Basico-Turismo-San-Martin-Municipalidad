import '../styles/Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="contact-title">Contáctanos</h2>
        <p className="contact-subtitle">
          Estamos aquí para ayudarte a planificar tu visita
        </p>
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div>
                <h3>Distancia de San Juan Capital</h3>
                <p>18,7 km al este de la ciudad capital</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>sanmartinmunicipiosj@gmail.com</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📱</div>
              <div>
                <h3>WhatsApp</h3>
                <p>+54 9 (264) 560-8575</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">🕒</div>
              <div>
                <h3>Horario</h3>
                <p>Lunes a Domingo: 9:00 - 18:00</p>
              </div>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              src="https://maps.google.com/maps?q=-31.5,-68.28333333&hl=es&z=13&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
              title="Mapa de San Martín, San Juan"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

