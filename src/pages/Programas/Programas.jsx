import imgPrimaria from '../../assets/img/primaria.jpg';
import imgSecundaria from '../../assets/img/secundaria.jpg';
import imgMedia from '../../assets/img/media.jpg';
import './Programas.css';

function Programas() {
  return (
    <main className="main">
      <h2 className="programas-titulo">Nuestros programas</h2>

      <div className="programas-grid">
        <article className="programa-card">
          <img src={imgPrimaria} alt="Programa académico Primaria" className="programa-img" />
          <div className="programa-cuerpo">
            <h3>Primaria</h3>
            <p>Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno.</p>
          </div>
        </article>

        <article className="programa-card">
          <img src={imgSecundaria} alt="Programa académico Secundaria" className="programa-img" />
          <div className="programa-cuerpo">
            <h3>Secundaria</h3>
            <p>Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional.</p>
          </div>
        </article>

        <article className="programa-card">
          <img src={imgMedia} alt="Programa académico Media técnica" className="programa-img" />
          <div className="programa-cuerpo">
            <h3>Media técnica</h3>
            <p>Grados 10.° y 11.° con énfasis en desarrollo de software, en articulación con el SENA.</p>
          </div>
        </article>
      </div>
    </main>
  );
}

export default Programas;