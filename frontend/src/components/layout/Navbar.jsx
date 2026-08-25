import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateNavbar = () => {
      setScrolled(window.scrollY > 30);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    updateNavbar();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const goToSection = (event, id) => {
    event.preventDefault();

    setMenuOpen(false);

    const section = document.getElementById(id);

    if (!section) {
      return;
    }

    const navbarHeight = 82;

    const top =
      section.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  return (
    <nav
      className={`main-navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="navbar-inner">

        <a
          href="#home"
          className="brand"
          onClick={(e) => goToSection(e, "home")}
        >
          <span className="brand-main">
            THE FADE
          </span>

          <span className="brand-sub">
            BARBERSHOP
          </span>
        </a>

        <div
          className={`nav-links ${
            menuOpen ? "menu-open" : ""
          }`}
        >

          <a
            href="#home"
            onClick={(e) => goToSection(e, "home")}
          >
            Home
          </a>

          <a
            href="#services"
            onClick={(e) => goToSection(e, "services")}
          >
            Services
          </a>

          <a
            href="#barbers"
            onClick={(e) => goToSection(e, "barbers")}
          >
            Barbers
          </a>

          <a
            href="#gallery"
            onClick={(e) => goToSection(e, "gallery")}
          >
            Gallery
          </a>

          <a
            href="#about"
            onClick={(e) => goToSection(e, "about")}
          >
            About
          </a>

          <a
            href="#contact"
            onClick={(e) => goToSection(e, "contact")}
          >
            Contact
          </a>

          <a
            href="#booking"
            className="mobile-book-button"
            onClick={(e) => goToSection(e, "booking")}
          >
            Book Appointment
          </a>

        </div>

        <a
          href="#booking"
          className="navbar-book-button"
          onClick={(e) => goToSection(e, "booking")}
        >
          Book Now
        </a>

        <button
          className={`menu-toggle ${
            menuOpen ? "active" : ""
          }`}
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