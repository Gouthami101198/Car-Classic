import "./CarDetails.css";
import { useParams } from "react-router-dom";

import cars from "../../data/cars";

import Navbar from "../../components/Navbar/Navbar";
import CarGallery from "../../components/CarGallery/CarGallery";
import CarInfo from "../../components/CarInfo/CarInfo";
import Services from "../../components/Services/Services";
import FAQ from "../../components/FAQ/FAQ";
import Location from "../../components/Location/Location";
import Footer from "../../components/Footer/Footer";

function CarDetails() {
  const { id } = useParams();

  const car = cars.find((item) => item.id === Number(id));


  return (
    <>
      <Navbar />

      <main className="car-details">

        <div className="car-container">

          <h1 className="car-title">
            {car.name}
          </h1>

          <CarGallery car={car} />

          <CarInfo car={car} />

        </div>

        <Services />

        <FAQ />

        <Location />

      </main>

      <Footer />
    </>
  );
}

export default CarDetails;