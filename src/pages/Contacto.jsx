
import { useState } from 'react';

function Contacto() {

  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  function manejarEnvio(evento) {
    evento.preventDefault();

    if (nombre === '' || correo === '' || mensaje === '') {
      alert('Por favor, completa todos los campos.');
      return;
    }

    setEnviado(true);
  }

  return (
    <section className="container my-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '600px' }}>

        <h2 className="text-center text-success mb-3">
          Contáctanos 
        </h2>

        <p className="text-center text-muted">
          Nos encantaría conocer tu opinión.
        </p>

        <form onSubmit={manejarEnvio}>

          <div className="mb-3">
            <label className="form-label">Nombre:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Escribe tu nombre"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Correo electrónico:</label>
            <input
              type="email"
              className="form-control"
              placeholder="ejemplo@correo.com"
              value={correo}
              onChange={(evento) => setCorreo(evento.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mensaje:</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Escribe tu mensaje..."
              value={mensaje}
              onChange={(evento) => setMensaje(evento.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Enviar mensaje
          </button>

        </form>

        {enviado && (
          <div className="alert alert-success mt-3">
            ¡Gracias, {nombre}! Tu mensaje fue registrado en esta página.
          </div>
        )}

      </div>
    </section>
  );
}

export default Contacto;
