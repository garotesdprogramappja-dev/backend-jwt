import "../styles/footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-info">
          <p>© 2026 - Todos os direitos reservados</p>
        </div>

        {/* <div className="footer-links">
          <a href="#">Início</a>
          <a href="#">Contato</a>
          <a href="#">Sobre</a>
        </div> */}

        <div className="footer-social">
          <a href="https://www.facebook.com/?locale=pt_BR">Facebook</a>
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="https://x.com/?lang=pt">X (Twitter)</a>
        </div>

      </div>
    </footer>
  )
}