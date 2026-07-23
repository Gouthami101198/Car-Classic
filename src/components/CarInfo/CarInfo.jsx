import "./CarInfo.css";

function CarInfo() {
  return (
    <section className="carInfo">

      {/* Left */}

      <div className="carInfo-left">

        <h2>1967 Toyota 2000GT</h2>

        <span className="price">$86,700</span>

        <div className="specs">

          <div className="spec">
            <span>Make</span>
            <strong>Toyota</strong>
          </div>

          <div className="spec">
            <span>Mileage</span>
            <strong>28,432 miles</strong>
          </div>

          <div className="spec">
            <span>Model</span>
            <strong>2000GT</strong>
          </div>

          <div className="spec">
            <span>Engine Size</span>
            <strong>2.0L</strong>
          </div>

          <div className="spec">
            <span>Transmission</span>
            <strong>5-Speed Manual</strong>
          </div>

          <div className="spec">
            <span>Year</span>
            <strong>1967</strong>
          </div>

          <div className="spec">
            <span>VIN</span>
            <strong>MF10-10123</strong>
          </div>

          <div className="spec">
            <span>Type</span>
            <strong>Coupe</strong>
          </div>

          <div className="spec">
            <span>Body Color</span>
            <strong>Red</strong>
          </div>

          <div className="spec">
            <span>Interior Color</span>
            <strong>Black</strong>
          </div>

        </div>

        <button className="rentBtn">
          Rent
        </button>

      </div>

      {/* Right */}

      <div className="carInfo-right">

        <h2>About the car</h2>

        <h5>1967 Toyota 2000GT</h5>

        <p>
          The Toyota 2000GT is one of the most iconic Japanese sports
          cars ever built. Produced in limited numbers, it is admired
          for its elegant styling, lightweight construction and
          exceptional engineering.
        </p>

        <p>
          Powered by a 2.0-litre inline-six engine with a five-speed
          manual transmission, the 2000GT delivers an engaging driving
          experience while maintaining remarkable reliability.
        </p>

        <p>
          Every vehicle is carefully inspected and professionally
          maintained before being listed in our collection. We ensure
          authenticity, quality and excellent condition for every
          classic automobile.
        </p>

        <p>
          Whether you're looking to rent for an event or purchase your
          dream classic, our specialists are here to assist throughout
          the entire process.
        </p>

      </div>

    </section>
  );
}

export default CarInfo;