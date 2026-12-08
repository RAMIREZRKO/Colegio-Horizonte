import logo from '../../assets/img/imagen1.svg';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-contenedor">
        <img src={logo} alt="Logo Colegio Horizonte CH" className="header-logo" />
        <div>
          <h1 className="header-titulo">Colegio Horizonte</h1>
          <p className="header-subtitulo">Educamos para transformar el futuro</p>
        </div>
      </div>
    </header>
  );
}

export default Header;