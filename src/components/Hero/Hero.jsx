import "./Hero.css";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-top">
        {/* Left Content */}
        <div className="hero-left">
          <p>Vintage retro</p>
          <span>cars USA</span>
        </div>

        {/* Right Content */}
        <div className="hero-title">
          <h1>Retro cars</h1>
          <h1>1960-1970</h1>
        </div>
      </div>

      {/* Find a Car Button */}
      <div className="hero-bottom">
        <Link to="/cars" className="hero-btn">
          Find a Car
          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}

export default Hero;