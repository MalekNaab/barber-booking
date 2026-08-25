import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const barbers = [
  {
    name: "James",
    role: "Senior Barber",
    specialty: "Classic Cuts & Styling",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=85",
    instagram: "#",
  },
  {
    name: "Liam",
    role: "Fade Specialist",
    specialty: "Skin Fades & Sharp Finishes",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85",
    instagram: "#",
  },
  {
    name: "Mason",
    role: "Beard Specialist",
    specialty: "Beard Styling & Line-Ups",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85",
    instagram: "#",
  },
  {
    name: "Ethan",
    role: "Senior Barber",
    specialty: "Modern Cuts & Textured Styles",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85",
    instagram: "#",
  },
];

function BarbersSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".barbers-heading > *", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".barbers-heading",
          start: "top 82%",
        },
      });

      gsap.from(".barber-card", {
        y: 90,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".barbers-grid",
          start: "top 82%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="barbers" className="barbers-section" ref={sectionRef}>

      <div className="barbers-top">

        <div className="barbers-heading">

          <div className="section-label">
            <span></span>
            Meet Our Barbers
          </div>

          <h2>
            EXPERTS IN
            <br />
            STYLE & DETAIL.
          </h2>

        </div>

        <div className="barbers-intro">

          <p>
            Every barber brings their own style, experience and attention to
            detail. Choose the barber that best matches the look you want.
          </p>

          <a href="#booking" className="outline-button">
            Book Appointment
            <i className="bi bi-arrow-right"></i>
          </a>

        </div>

      </div>


      <div className="barbers-grid">

        {barbers.map((barber, index) => (

          <article className="barber-card" key={barber.name}>

            <div className="barber-image-wrap">

              <img
                src={barber.image}
                alt={barber.name}
              />

              <div className="barber-overlay"></div>

              <div className="barber-index">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="barber-hover-content">

                <a
                  href={barber.instagram}
                  className="barber-social"
                  aria-label={`${barber.name} Instagram`}
                >
                  <i className="bi bi-instagram"></i>
                </a>

                <a href="#booking" className="barber-book-button">
                  Book With Me
                  <i className="bi bi-arrow-up-right"></i>
                </a>

              </div>

            </div>

            <div className="barber-info">

              <div>

                <span className="barber-role">
                  {barber.role}
                </span>

                <h3>
                  {barber.name}
                </h3>

                <p>
                  {barber.specialty}
                </p>

              </div>

              <i className="bi bi-arrow-up-right barber-main-arrow"></i>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default BarbersSection;
