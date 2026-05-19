import '../styles/WhatsAppButton.css'

function WhatsAppButton() {
  const handleClick = () => {
    window.open('https://wa.me/5492645608575?text=Hola! Me gustaría recibir información sobre turismo en San Martín', '_blank')
  }

  return (
    <button className="whatsapp-button" onClick={handleClick} aria-label="Contactar por WhatsApp">
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.828.739 5.49 2.039 7.825L.088 30.5l7.026-1.839A15.927 15.927 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0z" fill="#25D366"/>
        <path d="M25.5 16c0 5.247-4.253 9.5-9.5 9.5-1.636 0-3.172-.414-4.514-1.143L7 25.5l1.214-4.357A9.448 9.448 0 016.5 16c0-5.247 4.253-9.5 9.5-9.5s9.5 4.253 9.5 9.5z" fill="#fff"/>
        <path d="M12.25 10.5c-.275 0-.75.1-.975.525-.225.425-.75 1.825-.75 2.075s.275 1.15.525 1.4c.25.25 1.625 2.6 4.025 3.525 2.4.925 2.4.625 2.825.575.425-.05 1.375-.575 1.575-1.125s.2-1.025.125-1.125c-.075-.1-.275-.175-.575-.325s-1.775-.875-2.05-.975c-.275-.1-.475-.15-.675.15s-.775.975-.95 1.175c-.175.2-.35.225-.65.075s-1.275-.475-2.425-1.5c-.9-.8-1.5-1.8-1.675-2.1s-.025-.475.15-.625c.15-.15.35-.375.525-.575.175-.2.225-.35.35-.575.125-.225.05-.425-.025-.575-.075-.15-.675-1.625-.925-2.225z" fill="#25D366"/>
      </svg>
    </button>
  )
}

export default WhatsAppButton

