import "./About.css";

import Navbar from "../../components/Navbar/Navbar";
import AboutHero from "../../components/AboutHero/AboutHero";
import AboutNumbers from "../../components/AboutNumbers/AboutNumbers";
import FAQ from "../../components/FAQ/FAQ";
import Footer from "../../components/Footer/Footer";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        <AboutHero />

        <AboutNumbers />

        <FAQ />
      </main>

      <Footer />
    </>
  );
}

export default About;