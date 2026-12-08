import { Link } from 'react-router-dom';
import bannerInicio from '../../assets/img/imagen2.svg';
import './Inicio.css';

function Inicio() {
  return (
    <main className="main">
      <section className="hero-card">
        <img
          src={bannerInicio}
          alt="Gráfico institucional del Colegio Horizonte"
          className="hero-imagen"
        />
        <div className="hero-cuerpo">
          <h2>Bienvenidos al Colegio Horizonte</h2>
          <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
          <Link to="/admisiones" className="boton">Inscríbete ahora</Link>
        </div>
        <div className="hero-franja-inferior"></div>
      </section>

      <section className="por-que-seccion">
        <h2>¿Por qué elegirnos?</h2>
        <div className="tarjetas-grid">
          <article className="tarjeta-blanca">
            <h3>Docentes calificados</h3>
            <p>Profesores con formación de posgrado y actualización constante.</p>
          </article>
          <article className="tarjeta-blanca">
            <h3>Laboratorios modernos</h3>
            <p>Salas de sistemas, robótica y ciencias naturales.</p>
          </article>
          <article className="tarjeta-blanca">
            <h3>Formación integral</h3>
            <p>Arte, deporte y convivencia como parte del día a día.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Inicio;