import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-lista">
        <li><NavLink to="/" className="navbar-link">Inicio</NavLink></li>
        <li><NavLink to="/nosotros" className="navbar-link">Nosotros</NavLink></li>
        <li><NavLink to="/programas" className="navbar-link">Programas</NavLink></li>
        <li><NavLink to="/admisiones" className="navbar-link">Admisiones</NavLink></li>
        <li><NavLink to="/contacto" className="navbar-link">Contacto</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;