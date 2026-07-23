import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-logo">

          <h2>Cars Classic Autotrader</h2>

          <a href="/">Privacy Policy</a>

          <p>© Cars Classic Autotrader 2025</p>

        </div>

        {/* Center */}

        <div className="footer-links">

          <div>
            <a href="/">Cars</a>
            <a href="/">About Us</a>
            <a href="/">Services</a>
          </div>

          <div>
            <a href="/">How to Rent</a>
            <a href="/">Contacts</a>
            <a href="/">FAQ</a>
          </div>

        </div>

        {/* Right */}

        <div className="footer-contact">

          <h3>+1 (701) 581-1331</h3>

          <p>
            181 Trumpeter Ave,
            <br />
            Soldotna, Alaska
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;