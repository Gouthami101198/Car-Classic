import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./CarCard.css";

function CarCard({ car }) {
  return (
    <Link to={`/cars/${car.id}`} className="car-card">
      <img
        src={car.image}
        alt={car.name}
        className="car-image"
      />

      <div className="car-overlay">

        <span className="car-price">
          {car.price}
        </span>

        <h3 className="car-name">
          {car.name}
        </h3>

        <div className="car-footer">

          <button className="rent-btn">
            Rent
            <FaArrowRight />
          </button>

          <span className="car-mileage">
            {car.mileage}
          </span>

        </div>

      </div>
    </Link>
  );
}

export default CarCard;