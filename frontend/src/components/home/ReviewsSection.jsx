import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Daniel",
    text: "Best trim I've had in a long time. Clean shop, sharp finish and the whole experience felt premium.",
    rating: 5,
  },
  {
    name: "Jordan",
    text: "Easy booking, great service and the fade was exactly what I asked for. Definitely coming back.",
    rating: 5,
  },
  {
    name: "Marcus",
    text: "Really professional atmosphere. The barber took time with the details and the result was spot on.",
    rating: 5,
  },
  {
    name: "Sam",
    text: "Top service from start to finish. Booking online was simple and the cut came out perfect.",
    rating: 5,
  },
];

function ReviewsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reviews-heading > *", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reviews-heading",
          start: "top 82%",
        },
      });

      gsap.from(".reviews-slider-wrap", {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reviews-slider-wrap",
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="reviews-section" ref={sectionRef}>

      <div className="reviews-heading">

        <div>
          <div className="section-label">
            <span></span>
            Client Reviews
          </div>

          <h2>
            TRUSTED BY
            <br />
            OUR CLIENTS.
          </h2>
        </div>

        <div className="reviews-score">
          <strong>4.9</strong>

          <div>
            <div className="review-stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
            </div>

            <span>Based on client feedback</span>
          </div>
        </div>

      </div>

      <div className="reviews-slider-wrap">

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          loop={true}
          speed={900}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            760: {
              slidesPerView: 2,
            },
            1150: {
              slidesPerView: 3,
            },
          }}
        >

          {reviews.map((review, index) => (

            <SwiperSlide key={`${review.name}-${index}`}>

              <article className="review-card">

                <div className="review-card-top">

                  <span className="review-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <i className="bi bi-quote review-quote"></i>

                </div>

                <div className="review-stars">
                  {[...Array(review.rating)].map((_, starIndex) => (
                    <i
                      className="bi bi-star-fill"
                      key={starIndex}
                    ></i>
                  ))}
                </div>

                <p>
                  "{review.text}"
                </p>

                <div className="review-client">
                  <span>{review.name}</span>
                  <small>Verified Client</small>
                </div>

              </article>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}

export default ReviewsSection;
