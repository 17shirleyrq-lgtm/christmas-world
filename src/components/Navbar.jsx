
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">INICIO</Link>
      <Link to="/tradiciones">TRADICIONES</Link>
      <Link to="/galeria">GALERÍA</Link>
      <Link to="/cuenta-regresiva">CUENTA REGRESIVA</Link>
      <Link to="/contacto">CONTACTO</Link>
    </nav>
  );
}

export default Navbar;
