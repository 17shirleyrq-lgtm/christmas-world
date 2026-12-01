import { Link } from 'react-router-dom';

function Inicio() {
  return (
    <section className="hero">

      <div className="hero-card">

        <h2>¡La magia de la Navidad comienza aquí!</h2>

        <p>
          Descubre las tradiciones, los momentos especiales
          y la alegría de compartir esta hermosa época del año.
        </p>

        <Link to="/galeria" className="boton-navidad">
          Explorar galería
        </Link>

      </div>

    </section>
  );
}

export default Inicio;