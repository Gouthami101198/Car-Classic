import "./AboutNumbers.css";

function AboutNumbers() {
  return (
    <section className="aboutNumbers">

      <div className="about-top">

        <h2>
          About us
          <br />
          in numbers
        </h2>

        <p>
          From acquisition to restoration, we specialize in iconic
          automobiles, ensuring each drive is a celebration of timeless
          style. Elevate your journey with our passion for preserving
          automotive heritage.
        </p>

      </div>

      <div className="numbers-wrapper">

        <div className="circle">
          <h1>32</h1>
          <span>Retro car</span>
        </div>

        <div className="circle">
          <h1>400</h1>
          <span>Satisfied clients</span>
        </div>

        <div className="circle">
          <div className="year">
            <h1>5</h1>
            <small>Years</small>
          </div>

          <span>Delighting our clients</span>
        </div>

        <img
          src="/images/about-car.png"
          alt="Classic Car"
          className="aboutCar"
        />

      </div>

    </section>
  );
}

export default AboutNumbers;