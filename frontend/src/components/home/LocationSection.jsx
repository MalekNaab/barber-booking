import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const openingHours = [
  ["Monday", "09:00 - 19:00"],
  ["Tuesday", "09:00 - 19:00"],
  ["Wednesday", "09:00 - 19:00"],
  ["Thursday", "09:00 - 20:00"],
  ["Friday", "09:00 - 20:00"],
  ["Saturday", "09:00 - 18:00"],
  ["Sunday", "Closed"],
];

function LocationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".location-content > *", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-content",
          start: "top 80%",
        },
      });

      gsap.from(".hours-row", {
        x: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".opening-hours",
          start: "top 82%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="location-section" ref={sectionRef}>

      <div className="location-map">

        <iframe
          title="Barbershop Location"
          src="https://www.google.com/maps?q=London&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <div className="map-overlay"></div>

      </div>

      <div className="location-content">

        <div className="section-label">
          <span></span>
          Visit Us
        </div>

        <h2>
          FIND YOUR
          <br />
          NEXT FRESH
          <br />
          CUT.
        </h2>

        <div className="location-details">

          <div className="location-detail-item">
            <i className="bi bi-geo-alt"></i>

            <div>
              <span>Location</span>
              <p>
                123 High Street
                <br />
                London, UK
              </p>
            </div>
          </div>

          <div className="location-detail-item">
            <i className="bi bi-telephone"></i>

            <div>
              <span>Phone</span>
              <p>020 0000 0000</p>
            </div>
          </div>

          <div className="location-detail-item">
            <i className="bi bi-envelope"></i>

            <div>
              <span>Email</span>
              <p>hello@thefade.co.uk</p>
            </div>
          </div>

        </div>

        <a href="#booking" className="location-book-button">
          Book Appointment
          <i className="bi bi-arrow-up-right"></i>
        </a>

      </div>

      <div className="opening-hours">

        <div className="hours-header">
          <span>Opening Hours</span>
          <i className="bi bi-clock"></i>
        </div>

        {openingHours.map(([day, hours]) => (
          <div className="hours-row" key={day}>
            <span>{day}</span>
            <strong>{hours}</strong>
          </div>
        ))}

      </div>

    </section>
  );
}

export default LocationSection;
