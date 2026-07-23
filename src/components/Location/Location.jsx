import "./Location.css";
import { FaArrowRight } from "react-icons/fa";

function Location() {
  return (
    <section className="location">

      <div className="location-header">

        <div className="location-title">
          <h2>
            Where
            <br />
            to find us
          </h2>
        </div>

        <div className="location-contact">

          <h3>+1 (701) 581-1331</h3>

          <p>
            181 Trumpeter Ave,
            <br />
            Soldotna, Alaska
          </p>

          <button>
            Submit your application
            <FaArrowRight />
          </button>

        </div>

      </div>

      <div className="map-container">
        <img
          src="/images/map.png"
          alt="Map"
        />
      </div>

    </section>
  );
}

export default Location;