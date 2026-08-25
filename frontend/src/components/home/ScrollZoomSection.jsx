import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollZoomSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.18,
        },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      gsap.to(imageRef.current, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.from(".zoom-copy > *", {
        y: 70,
        opacity: 0,
        duration: 1,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".zoom-copy",
          start: "top 78%",
        },
      });

      gsap.from(".stat-item", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".zoom-stats",
          start: "top 85%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="scroll-zoom-section" ref={sectionRef}>

      <div className="zoom-image-side">
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1800&q=90"
          alt="Barber at work"
        />

        <div className="zoom-image-overlay"></div>

        <div className="image-tag">
          <span>01</span>
          The Craft
        </div>
      </div>

      <div className="zoom-content-side">

        <div className="zoom-copy">

          <div className="section-label">
            <span></span>
            The Experience
          </div>

          <h2>
            MORE THAN
            <br />
            JUST A
            <br />
            HAIRCUT.
          </h2>

          <p>
            Every appointment is built around precision, detail and a relaxed
            experience. From consultation to final styling, every cut is
            finished with care.
          </p>

          <a href="#barbers" className="outline-button">
            Meet Our Barbers
            <i className="bi bi-arrow-right"></i>
          </a>

        </div>

        <div className="zoom-stats">

          <div className="stat-item">
            <strong>10+</strong>
            <span>Years Experience</span>
          </div>

          <div className="stat-item">
            <strong>5K+</strong>
            <span>Fresh Cuts</span>
          </div>

          <div className="stat-item">
            <strong>4.9</strong>
            <span>Customer Rating</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default ScrollZoomSection;
