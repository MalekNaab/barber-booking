import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  EffectFade,
  Navigation
} from "swiper/modules";

const slides = [
  {
    number: "01",
    eyebrow: "Premium Barbering",
    titleLine1: "LOOK SHARP.",
    titleLine2: "FEEL SHARP.",
    description:
      "Precision cuts, modern styling and premium service built around you.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2200&q=90"
  },

  {
    number: "02",
    eyebrow: "Crafted With Precision",
    titleLine1: "YOUR STYLE.",
    titleLine2: "OUR CRAFT.",
    description:
      "Classic cuts, skin fades and sharp finishes from barbers who care about every detail.",
    image:
      "https://images.unsplash.com/photo-1593702288056-f4c6c1fc1568?auto=format&fit=crop&w=2200&q=90"
  },

  {
    number: "03",
    eyebrow: "Book Your Next Cut",
    titleLine1: "FRESH CUT.",
    titleLine2: "FRESH MINDSET.",
    description:
      "Choose your service, select your barber and book your appointment in minutes.",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=2200&q=90"
  }
];

function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="home" className="hero-section">

      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        speed={1300}
        loop={true}
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev"
        }}
        autoplay={{
          delay: 6500,
          disableOnInteraction: false
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="hero-swiper"
      >

        {slides.map((slide, index) => (
          <SwiperSlide key={slide.number}>

            <div
              className="hero-slide"
              style={{
                backgroundImage: `url(${slide.image})`
              }}
            >

              <div className="hero-dark-overlay"></div>
              <div className="hero-gradient-overlay"></div>

              <div className="container-fluid hero-container">

                <div className="hero-content">

                  <div className="hero-eyebrow">
                    <span className="eyebrow-line"></span>
                    {slide.eyebrow}
                  </div>

                  <h1>
                    <span>{slide.titleLine1}</span>
                    <span>{slide.titleLine2}</span>
                  </h1>

                  <p className="hero-description">
                    {slide.description}
                  </p>

                  <div className="hero-actions">

                    <a
                      href="#booking"
                      className="hero-primary-button"
                    >
                      <span>Book Appointment</span>

                      <i className="bi bi-arrow-up-right"></i>
                    </a>

                    <button className="hero-video-button">

                      <span className="video-icon">
                        <i className="bi bi-play-fill"></i>
                      </span>

                      <span>Watch Our Story</span>

                    </button>

                  </div>

                </div>

              </div>

              <div className="hero-socials">

                <a href="#" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>

                <a href="#" aria-label="TikTok">
                  <i className="bi bi-tiktok"></i>
                </a>

                <a href="#" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>

              </div>

              <div className="hero-scroll">

                <span>Scroll</span>

                <div className="scroll-line">
                  <span></span>
                </div>

              </div>

            </div>

          </SwiperSlide>
        ))}

      </Swiper>

      <div className="hero-controls">

        <button
          className="hero-arrow hero-prev"
          aria-label="Previous slide"
        >
          <i className="bi bi-arrow-left"></i>
        </button>

        <div className="hero-pagination-custom">

          <span className="current-slide">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>

          <div className="hero-progress-track">
            <div
              key={activeIndex}
              className="hero-progress-fill"
            ></div>
          </div>

          <span className="total-slides">
            {String(slides.length).padStart(2, "0")}
          </span>

        </div>

        <button
          className="hero-arrow hero-next"
          aria-label="Next slide"
        >
          <i className="bi bi-arrow-right"></i>
        </button>

      </div>

      <div className="hero-bottom-label">
        <span>EST.</span>
        <strong>2026</strong>
      </div>

    </section>
  );
}

export default HeroSlider;
