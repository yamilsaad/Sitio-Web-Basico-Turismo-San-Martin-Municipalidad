import '../styles/Hero.css'

function Hero() {
  const handleComoLlegar = () => {
    window.open('https://www.google.com/maps/place/31°30\'00.0"S+68°17\'00.0"W/@-31.5,-68.2833333,13z', '_blank')
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-logo">
          <img src="./logo_turismo2.webp" alt="Logo San Martín Turismo" />
        </div>
        <h1 className="hero-title">Paisaje único</h1>
        <button className="hero-button" onClick={handleComoLlegar}>
          Cómo llegar
        </button>
      </div>
    </section>
  )
}

export default Hero

