function Galeria() {
  return (
    <section className="container my-5">

      <h2 className="text-center text-success mb-3">
        Nuestra Galería Navideña 
      </h2>

      <p className="text-center text-muted mb-5">
        Descubre la magia de la Navidad a través de estas imágenes.
      </p>

      <div className="row g-4">

        {/* IMAGEN 1 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="galeria-card">
            <img src="/galeria1.jpg" alt="snoppy1" />
            <h5>snoppy1</h5>
          </div>
        </div>

        {/* IMAGEN 2 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="galeria-card">
            <img src="/galeria2.jpg" alt="snoppy2" />
            <h5>snoppy2</h5>
          </div>
        </div>

        {/* IMAGEN 3 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="galeria-card">
            <img src="/galeria3.jpg" alt="snoppy3" />
            <h5>snoppy3</h5>
          </div>
        </div>

        {/* IMAGEN 4 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="galeria-card">
            <img src="/galeria4.jpg" alt="snoppy4" />
            <h5>snoppy4</h5>
          </div>
        </div>

        {/* IMAGEN 5 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="galeria-card">
            <img src="/galeria5.jpg" alt="snoppy5" />
            <h5>snoppy5</h5>
          </div>
        </div>

        {/* IMAGEN 6 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="galeria-card">
            <img src="/galeria6.jpg" alt="snoppy6" />
            <h5>snoppy6</h5>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Galeria;