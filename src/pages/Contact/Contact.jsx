import "./Contact.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <main className="contact-page">
        <div className="contact-container">

          <div className="contact-top">

            <div className="contact-left">
              <h1>Contacts</h1>
            </div>

            <div className="contact-right">
              <h2>+1 (701) 581-1331</h2>

              <p>161 Trumpeter Ave, Soldotna, Alaska</p>

              <button>Submit your application</button>
            </div>

          </div>

          <div className="map-section">
            <img
              src="/images/map.png"
              alt="Map"
            />
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;