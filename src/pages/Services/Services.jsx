import "./Services.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function Services() {
  const services = [
    {
      id: 1,
      title: "01 / SHIPPING",
      image: "/images/service1.png",
    },
    {
      id: 2,
      title: "02 / WARRANTY PURCHASE",
      image: "/images/service2.png",
    },
    {
      id: 3,
      title: "03 / FINANCING",
      image: "/images/service3.png",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="services-page">
        <div className="services-container">

          <div className="services-header">

            <h1>Services</h1>

            <button className="apply-btn">
              Submit your application
            </button>

          </div>

          <div className="services-grid">

            {services.map((service) => (
              <div className="service-card" key={service.id}>
                <img
                  src={service.image}
                  alt={service.title}
                />

                <div className="overlay">
                  <h3>{service.title}</h3>
                </div>
              </div>
            ))}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Services;