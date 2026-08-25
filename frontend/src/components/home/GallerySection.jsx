import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1400&q=90",
    title: "Skin Fade",
    category: "Precision Fade",
    size: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?auto=format&fit=crop&w=1200&q=90",
    title: "Classic Cut",
    category: "Barbering",
    size: "standard",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=90",
    title: "Sharp Finish",
    category: "Styling",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=90",
    title: "The Craft",
    category: "Experience",
    size: "standard",
  },
  {
    src: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=1200&q=90",
    title: "Beard Detail",
    category: "Beard Styling",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1200&q=90",
    title: "Clean Lines",
    category: "Detail Work",
    size: "standard",
  },
];

function GallerySection() {
  const sectionRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-heading > *", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-heading",
          start: "top 82%",
        },
      });

      gsap.from(".gallery-item", {
        y: 90,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <section id="gallery" className="gallery-section" ref={sectionRef}>

        <div className="gallery-heading">

          <div>
            <div className="section-label">
              <span></span>
              Our Work
            </div>

            <h2>
              CUTS THAT
              <br />
              SPEAK FOR
              <br />
              THEMSELVES.
            </h2>
          </div>

          <div className="gallery-copy">
            <p>
              A closer look at the details, finishes and styles created in the
              chair. Click any image to view it fullscreen.
            </p>

            <a href="#booking" className="outline-button">
              Book Your Cut
              <i className="bi bi-arrow-right"></i>
            </a>
          </div>

        </div>

        <div className="gallery-grid">

          {galleryImages.map((image, index) => (

            <button
              className={`gallery-item gallery-${image.size}`}
              key={`${image.title}-${index}`}
              onClick={() => setSelectedImage(image)}
              aria-label={`Open ${image.title} image`}
            >

              <img
                src={image.src}
                alt={image.title}
              />

              <div className="gallery-overlay"></div>

              <div className="gallery-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="gallery-item-content">

                <div>
                  <span>{image.category}</span>
                  <h3>{image.title}</h3>
                </div>

                <div className="gallery-open-icon">
                  <i className="bi bi-arrows-fullscreen"></i>
                </div>

              </div>

            </button>

          ))}

        </div>

      </section>


      {selectedImage && (

        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={closeLightbox}
        >

          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close fullscreen image"
          >
            <i className="bi bi-x-lg"></i>
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >

            <img
              src={selectedImage.src}
              alt={selectedImage.title}
            />

            <div className="lightbox-caption">
              <span>{selectedImage.category}</span>
              <h3>{selectedImage.title}</h3>
            </div>

          </div>

        </div>

      )}

    </>
  );
}

export default GallerySection;
