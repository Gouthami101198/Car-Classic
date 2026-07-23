import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Cars from "../../components/Cars/Cars";
import AboutNumbers from "../../components/AboutNumbers/AboutNumbers";
import Services from "../../components/Services/Services";
import FAQ from "../../components/FAQ/FAQ";
import Location from "../../components/Location/Location";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Cars />

      <AboutNumbers />

      <Services />

      <FAQ />

      <Location />

      <Footer />
    </>
  );
}

export default Home;