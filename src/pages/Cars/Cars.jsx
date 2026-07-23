import "./Cars.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import CarCard from "../../components/CarCard/CarCard";
import cars from "../../data/cars";

function Cars() {
  return (
    <>
      <Navbar />

      <section className="cars-page">
        <div className="cars-container">

          <div className="cars-heading">
            <h1>Our Cars</h1>

            <button className="cars-count">
              {cars.length} Cars
            </button>
          </div>

          <div className="cars-grid">
            {cars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
              />
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Cars;