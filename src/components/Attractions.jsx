import '../styles/Attractions.css'

function Attractions() {
  const attractions = [
    {
      title: 'Bodegas y Viñedos',
      description: 'Recorre las bodegas más prestigiosas y degusta los mejores vinos de la región.',
      icon: '🍇'
    },
    {
      title: 'Rutas del Vino',
      description: 'Circuitos turísticos por los mejores establecimientos vitivinícolas.',
      icon: '🚗'
    },
    {
      title: 'Gastronomía Regional',
      description: 'Disfruta de la exquisita cocina sanjuanina maridada con vinos locales.',
      icon: '🍽️'
    },
    {
      title: 'Cordillera de los Andes',
      description: 'Admira las impresionantes vistas de la cadena montañosa más importante de América.',
      icon: '⛰️'
    },
    {
      title: 'Actividades al Aire Libre',
      description: 'Trekking, cabalgatas y paseos en bicicleta por paisajes únicos.',
      icon: '🚵'
    },
    {
      title: 'Cultura Local',
      description: 'Conoce las tradiciones y la historia de nuestra región.',
      icon: '🎭'
    }
  ]

  return (
    <section id="attractions" className="attractions">
      <div className="attractions-container">
        <h2 className="attractions-title">Atractivos Turísticos</h2>
        <p className="attractions-subtitle">
          Descubre todo lo que San Martín tiene para ofrecerte
        </p>
        <div className="attractions-grid">
          {attractions.map((attraction, index) => (
            <div key={index} className="attraction-card">
              <div className="attraction-icon">{attraction.icon}</div>
              <h3>{attraction.title}</h3>
              <p>{attraction.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Attractions

