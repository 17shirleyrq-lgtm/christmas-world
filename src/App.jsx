
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Inicio from './pages/Inicio';
import Tradiciones from './pages/Tradiciones';
import Galeria from './pages/Galeria';
import CuentaRegresiva from './pages/CuentaRegresiva';
import Contacto from './pages/Contacto';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar />

      <div className="layout-principal">

        {/* SECCIÓN DE CONTENIDO */}
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/tradiciones" element={<Tradiciones />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/cuenta-regresiva" element={<CuentaRegresiva />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>

        {/* SECCIÓN DE REDES SOCIALES */}
        <aside className="redes-sociales">
          <h2>Redes Sociales</h2>

          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            <i className="bi bi-facebook"></i> Facebook
          </a>

          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <i className="bi bi-instagram"></i> Instagram
          </a>

          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
            <i className="bi bi-tiktok"></i> TikTok
          </a>
        </aside>

      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
