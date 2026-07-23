import "./Services.css";
import services from "../../data/services";
import { FaArrowRight } from "react-icons/fa";

function Services() {
  return (
    <section className="services">

      <div className="services-header">

        <h2>Services</h2>

        <button className="apply-btn">
          Submit your application
          <FaArrowRight />
        </button>

      </div>

      <div className="services-grid">

        {services.map((service) => (
          <div className="service-card" key={service.id}>

            <img
              src={service.image}
              alt={service.title}
            />

            <div className="service-overlay">

              <span>
                {service.number} / {service.title}
              </span>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;