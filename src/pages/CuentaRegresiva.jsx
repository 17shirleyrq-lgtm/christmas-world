
import { useEffect, useState } from 'react';

function CuentaRegresiva() {

  const calcularTiempo = () => {
    const navidad = new Date('2026-12-25T00:00:00');
    const ahora = new Date();
    const diferencia = navidad - ahora;

    if (diferencia <= 0) return null;

    return {
      dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
      horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
      minutos: Math.floor((diferencia / (1000 * 60)) % 60),
      segundos: Math.floor((diferencia / 1000) % 60),
    };
  };

  // ESTADO DEL CONTADOR
  const [tiempo, setTiempo] = useState(calcularTiempo);

  // NUEVO ESTADO DEL MENSAJE
  const [mostrarMensaje, setMostrarMensaje] = useState(false);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempo());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <section className="cuenta-regresiva">

      <div className="contador-card">

        <h2>¡La Navidad está llegando! </h2>

        <p>Falta muy poco para navidad</p>

        {tiempo ? (
          <div className="contador">

            <div>
              <h3>{tiempo.dias}</h3>
              <span>Días</span>
            </div>

            <div>
              <h3>{tiempo.horas}</h3>
              <span>Horas</span>
            </div>

            <div>
              <h3>{tiempo.minutos}</h3>
              <span>Minutos</span>
            </div>

            <div>
              <h3>{tiempo.segundos}</h3>
              <span>Segundos</span>
            </div>

          </div>
        ) : (
          <h3>¡Feliz Navidad! 🎄</h3>
        )}

        <button
          className="boton-navidad"
          onClick={() => setMostrarMensaje(!mostrarMensaje)}
        >
          {mostrarMensaje ? 'Ocultar mensaje' : 'Ver mensaje navideño'}
        </button>

        {mostrarMensaje && (
          <p className="mensaje-navidad">
            ¡Que la magia de la Navidad llene tu hogar de alegría,
            amor y momentos inolvidables! 
          </p>
        )}

      </div>

    </section>
  );
}

export default CuentaRegresiva;
