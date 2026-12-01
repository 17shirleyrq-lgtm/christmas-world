function Tradiciones() {
  return (
    <section className="container my-5">

      <h2 className="text-center text-success mb-3">
        Tradiciones Navideñas 
      </h2>

      <p className="text-center text-muted mb-4">
        Descubre las costumbres que hacen especial la Navidad.
      </p>

      <div
        id="carruselNavidad"
        className="carousel slide"
        data-bs-ride="carousel"
      >

        {/* INDICADORES */}
        <div className="carousel-indicators">

          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Diapositiva 1"
          ></button>

          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="1"
            aria-label="Diapositiva 2"
          ></button>

          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="2"
            aria-label="Diapositiva 3"
          ></button>

          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="3"
            aria-label="Diapositiva 4"
          ></button>

        </div>

        {/* IMÁGENES DEL CARRUSEL */}
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="/trad1.jpg"
              className="d-block w-100 imagen-carrusel"
              alt="Árbol de Navidad"
            />
            <div className="carousel-caption">
              <h5>Árbol de Navidad</h5>
              <p>Decorar el árbol con luces y adornos.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/trad2.jpg"
              className="d-block w-100 imagen-carrusel"
              alt="Cena navideña"
            />
            <div className="carousel-caption">
              <h5>Cena navideña</h5>
              <p>Compartir una cena especial en familia.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/trad3.jpg"
              className="d-block w-100 imagen-carrusel"
              alt="Regalos de Navidad"
            />
            <div className="carousel-caption">
              <h5>Intercambio de regalos</h5>
              <p>Compartir obsequios y buenos momentos.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/trad4.jpg"
              className="d-block w-100 imagen-carrusel"
              alt="Decoración navideña"
            />
            <div className="carousel-caption">
              <h5>Decoración navideña</h5>
              <p>Iluminar los hogares con espíritu navideño.</p>
            </div>
          </div>

        </div>

        {/* BOTÓN ANTERIOR */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
          <span className="visually-hidden">Anterior</span>
        </button>

        {/* BOTÓN SIGUIENTE */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>

      </div>

    </section>
  );
}

export default Tradiciones;