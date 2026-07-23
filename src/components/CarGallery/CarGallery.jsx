import { useState, useEffect } from "react";
import "./CarGallery.css";

function CarGallery({ car }) {
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    if (car?.gallery?.length) {
      setSelectedImage(car.gallery[0]);
    }
  }, [car]);

  if (!car || !car.gallery || car.gallery.length === 0) {
    return null;
  }

  return (
    <section className="car-gallery">

      {/* Main Image */}
      <div className="gallery-main">

        <img
          src={selectedImage}
          alt={car.name}
        />

      </div>

      {/* Thumbnail Images */}

      <div className="gallery-thumbnails">

        {car.gallery.slice(1).map((image, index) => (

          <div
            key={index}
            className={`thumbnail ${
              selectedImage === image ? "active" : ""
            }`}
            onClick={() => setSelectedImage(image)}
          >

            <img
              src={image}
              alt={`${car.name}-${index + 1}`}
            />

          </div>

        ))}

      </div>

    </section>
  );
}

export default CarGallery;