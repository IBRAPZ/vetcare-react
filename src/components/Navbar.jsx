import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">VetCare+</h1>
      <p className="subtitle">Clínica Veterinaria</p>
      <div className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#servicios">Servicios</a>
        <a href="#equipo">Nuestro Equipo</a>
        <a href="#emergencias">Emergencias</a>
        <a href="#contacto">Contacto</a>
      </div>
    </nav>
  );
}

export default Navbar;