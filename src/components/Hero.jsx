import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <img
        src="https://images.unsplash.com/photo-1719464454959-9cf304ef4774"
        alt="Clínica veterinaria con mascotas"
        className="hero-img"
      />
      <div className="hero-content">
        <h1>Cuidado Integral para tus Mascotas</h1>
        <p>
          En VetCare+ brindamos atención veterinaria de calidad con más de 15 años
          de experiencia.
        </p>
        <p>Tu mascota merece el mejor cuidado médico en un ambiente
          cálido y profesional.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Agendar Cita</button>
          <button className="btn-secondary">Emergencias 24/7</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;