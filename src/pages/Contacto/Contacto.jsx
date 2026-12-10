import { useState } from 'react';
import imgContacto from '../../assets/img/contacto.jpg';
import './Contacto.css';

function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <main className="main">
      <div className="contacto-layout">
        <section className="contacto-izquierda">
          <h2 className="contacto-titulo">Contáctanos</h2>
          <img
            src={imgContacto}
            alt="Tarjeta institucional de contacto del Colegio Horizonte"
            className="contacto-imagen"
          />
          <p className="contacto-nota">
            Escríbenos y te responderemos en menos de 24 horas hábiles.
          </p>
        </section>

        <section className="contacto-derecha">
          {enviado ? (
            <p className="contacto-exito">
              Mensaje enviado correctamente. Te responderemos en menos de 24 horas hábiles.
            </p>
          ) : (
            <form onSubmit={manejarEnvio} className="contacto-form">
              <div className="contacto-campo">
                <label htmlFor="nombre">Nombre completo</label>
                <input type="text" id="nombre" name="nombre" required />
              </div>

              <div className="contacto-campo">
                <label htmlFor="correo">Correo electrónico</label>
                <input type="email" id="correo" name="correo" required />
              </div>

              <div className="contacto-campo">
                <label htmlFor="asunto">Asunto</label>
                <select id="asunto" name="asunto" defaultValue="Información general">
                  <option value="Información general">Información general</option>
                  <option value="Admisiones 2027">Admisiones 2027</option>
                  <option value="Programas académicos">Programas académicos</option>
                  <option value="Secretaría académica">Secretaría académica</option>
                </select>
              </div>

              <div className="contacto-campo">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea id="mensaje" name="mensaje" rows="5" required></textarea>
              </div>

              <button type="submit" className="boton contacto-boton">Enviar</button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

export default Contacto;