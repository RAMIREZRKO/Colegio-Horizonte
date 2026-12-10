import imgHistoria from '../../assets/img/nosotros.jpg';
import './Nosotros.css';

function Nosotros() {
  return (
    <main className="main">
      <section className="nosotros-top">
        <img
          src={imgHistoria}
          alt="Nuestra historia - Colegio Horizonte"
          className="nosotros-imagen"
        />
        <div className="nosotros-texto">
          <h2>Quiénes somos</h2>
          <p>
            El Colegio Horizonte nació en 2001 como una apuesta de la comunidad por una educación
            de calidad en el Cauca.
          </p>
        </div>
      </section>

      <section className="nosotros-grid">
        <article className="nosotros-card">
          <h3>Misión</h3>
          <p>
            Formar personas íntegras, críticas y competentes que aporten al desarrollo de su región.
          </p>
        </article>

        <article className="nosotros-card">
          <h3>Visión</h3>
          <p>
            En 2030 ser reconocidos como el colegio líder en innovación educativa del suroccidente
            colombiano.
          </p>
        </article>

        <article className="nosotros-card">
          <h3>Valores</h3>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </article>
      </section>
    </main>
  );
}

export default Nosotros;