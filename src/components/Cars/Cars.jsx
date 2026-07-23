import "./Cars.css";
import cars from "../../data/cars";
import CarCard from "../../components/CarCard/CarCard";

function Cars() {
  return (
    <section className="cars-section">
      <div className="cars-container">
        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Cars;