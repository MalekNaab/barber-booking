import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav
      className={`main-navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <div className="navbar-inner">

        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-main">THE FADE</span>
          <span className="brand-sub">BARBERSHOP</span>
        </a>

        <div className={`nav-links ${menuOpen ? "menu-open" : ""}`}>

          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#barbers" onClick={closeMenu}>
            Barbers
          </a>

          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <a
            href="#booking"
            className="mobile-book-button"
            onClick={closeMenu}
          >
            Book Appointment
          </a>

        </div>

        <a href="#booking" className="navbar-book-button">
          Book Now
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
