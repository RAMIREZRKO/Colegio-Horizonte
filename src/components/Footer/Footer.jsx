import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenedor">
        <div>
          <h4 className="footer-titulo">Colegio Horizonte</h4>
          <p>Calle 5 # 10-20, Popayán, Cauca</p>
        </div>
        <div>
          <h4 className="footer-titulo">Contacto</h4>
          <p>Tel: (602) 820 0000</p>
          <p>info@colegiohorizonte.edu.co</p>
        </div>
        <div>
          <h4 className="footer-titulo">Horario</h4>
          <p>Lunes a viernes, 7:00 a.m. a 4:00 p.m.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;