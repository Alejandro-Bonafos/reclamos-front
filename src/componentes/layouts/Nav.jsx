import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "../../../styles/Nav.module.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");

  useEffect(() => {
    const storedNombre = localStorage.getItem("nombre");
    const storedApellido = localStorage.getItem("apellido");

    if (storedNombre) setNombre(storedNombre);
    if (storedApellido) setApellido(storedApellido);
  }, [location]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); 
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>

        {/* Menú normal en desktop */}
        <nav className={styles.navLinks}>
          <ul>
            {!isLoggedIn ? (
              <>
                <li><Link to="/#home">Inicio</Link></li>
                <li><Link to="/login">Ingreso</Link></li>
                <li><Link to="/registro">Registro</Link></li>
                <li><Link to="/#funciona">Cómo Funciona</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/logueados">Inicio Logueados</Link></li>
                <li><Link to="/nuevo-reclamo">Nuevo Reclamo</Link></li>
                <li><Link to="/reclamos">Ver Reclamos</Link></li>
              </>
            )}
          </ul>
        </nav>

        <button
          className={`${styles.menuButton} ${isOpen ? styles.open : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
            {/* Menú lateral móvil */}
<nav className={`${styles.sideMenu} ${isOpen ? styles.open : ""}`}>
  <button 
    className={styles.closeButton} 
    onClick={() => setIsOpen(false)}
  >
    ✕
  </button>

  <ul>
    {!isLoggedIn ? (
      <>
        <li><Link to="/#home" onClick={() => setIsOpen(false)}>Inicio</Link></li>
        <li><Link to="/login" onClick={() => setIsOpen(false)}>Ingreso</Link></li>
        <li><Link to="/registro" onClick={() => setIsOpen(false)}>Registro</Link></li>
        <li><Link to="/#funciona" onClick={() => setIsOpen(false)}>Cómo Funciona</Link></li>
      </>
    ) : (
      <>
        <li><Link to="/logueados" onClick={() => setIsOpen(false)}>Inicio Logueados</Link></li>
        <li><Link to="/nuevo-reclamo" onClick={() => setIsOpen(false)}>Nuevo Reclamo</Link></li>
        <li><Link to="/reclamos" onClick={() => setIsOpen(false)}>Ver Reclamos</Link></li>
      </>
    )}
  </ul>

  {isLoggedIn && (
    <div className={styles.saludoContainer}>
      <span className={styles.saludo}>¡Bienvenido, {nombre} {apellido}!</span>
      <button onClick={handleLogout} className={styles.logout}>
        Cerrar sesión
      </button>
    </div>
  )}
</nav>

    </header>
  );
}

export default Navbar;
