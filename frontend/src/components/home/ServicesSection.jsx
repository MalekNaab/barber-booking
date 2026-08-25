import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Haircut",
    price: "£25",
    description: "Classic and modern cuts tailored to your style.",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Skin Fade",
    price: "£30",
    description: "Clean high, mid or low fades with a sharp finish.",
    image:
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Beard Trim",
    price: "£15",
    description: "Shape, line-up and beard maintenance.",
    image:
      "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Haircut + Beard",
    price: "£40",
    description: "A complete premium cut and beard finish.",
    image:
      "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=1200&q=85",
  },
];

function ServicesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-heading > *", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-heading",
          start: "top 82%",
        },
      });

      gsap.from(".service-card", {
        y: 80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <div className="services-inner">

        <div className="services-heading">
          <div className="section-label">
            <span></span>
            Our Services
          </div>

          <h2>
            PRECISION.
            <br />
            STYLE.
            <br />
            CONFIDENCE.
          </h2>

          <p>
            Premium barbering with attention to detail, clean finishes and a
            style built around you.
          </p>

          <a href="#booking" className="outline-button">
            View All Services
            <i className="bi bi-arrow-right"></i>
          </a>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>

              <div className="service-image-wrap">
                <img src={service.image} alt={service.title} />

                <div className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="service-card-content">
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-price">
                  <span>From</span>
                  <strong>{service.price}</strong>
                </div>
              </div>

              <div className="service-card-arrow">
                <i className="bi bi-arrow-up-right"></i>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ServicesSection;

