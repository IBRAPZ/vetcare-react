import React from "react";
import services from "../utils/servicesData";
import "./Services.css";

function Services() {
  return (
    <section className="services" id="servicios">
      <h2>Nuestros Servicios</h2>
      <p className="services-subtitle">
    Ofrecemos una amplia gama de servicios veterinarios para garantizar el bienestar 
    y la salud óptima de tus mascotas.</p>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;