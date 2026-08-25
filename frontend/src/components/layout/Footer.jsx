function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-top">

        <div className="footer-brand">

          <a href="#home" className="brand footer-logo">
            <span className="brand-main">THE FADE</span>
            <span className="brand-sub">BARBERSHOP</span>
          </a>

          <p>
            Premium barbering, sharp finishes and an easy online booking
            experience.
          </p>

          <div className="footer-socials">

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

        </div>

        <div className="footer-column">
          <span className="footer-title">Explore</span>

          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#barbers">Barbers</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <span className="footer-title">Services</span>

          <a href="#services">Haircut</a>
          <a href="#services">Skin Fade</a>
          <a href="#services">Beard Trim</a>
          <a href="#services">Haircut + Beard</a>
        </div>

        <div className="footer-book">

          <span className="footer-title">
            Ready for your next cut?
          </span>

          <h3>
            BOOK YOUR
            <br />
            APPOINTMENT.
          </h3>

          <a href="#booking">
            Book Now
            <i className="bi bi-arrow-up-right"></i>
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <span>
          © 2026 The Fade Barbershop
        </span>

        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>

        <span>
          Designed for modern barbering
        </span>

      </div>

    
        <a
          href="#/admin"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 20px",
            border: "1px solid #c9a96e",
            color: "#c9a96e",
            textDecoration: "none",
            fontSize: "12px",
            letterSpacing: "2px",
            textTransform: "uppercase"
          }}
        >
          Admin Dashboard
        </a>
</footer>
  );
}

export default Footer;

