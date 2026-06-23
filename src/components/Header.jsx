import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Dentists", path: "/about#specialists" },
    { name: "Gallery", path: "/gallery" },
    { name: "Technology", path: "/technology" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top transition-smooth ${
        scrolled
          ? "bg-ivory border-bottom border-copper border-opacity-10 py-2 shadow-sm"
          : "bg-transparent py-4"
      }`}
      style={{
        transition: "var(--transition-smooth)",
        backgroundColor: scrolled ? "rgba(250, 247, 242, 0.9) !important" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        zIndex: 1000,
      }}
    >
      <div className="container">
        {/* Logo / Clinic Name */}
        <Link to="/" className="navbar-brand d-flex align-items-center" onClick={() => setIsOpen(false)}>
          <span
            className="fs-3 fw-bold"
            style={{
              fontFamily: "var(--font-serif-cormorant)",
              color: "var(--primary-teal)",
              letterSpacing: "2px",
            }}
          >
            THE IVORY <span style={{ color: "var(--accent-copper)" }}>&</span> CO.
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="navbarContent"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          style={{ color: "var(--primary-teal)" }}
        >
          <span className="fs-2">
            {isOpen ? (
              <i className="bi bi-x-lg" style={{ fontSize: "1.5rem" }}></i>
            ) : (
              <i className="bi bi-list"></i>
            )}
          </span>
        </button>

        {/* Navigation Content */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 align-items-center">
            {navLinks.map((link) => {
              const isHash = link.path.includes("#");
              const isCurrent = location.pathname === link.path;
              return (
                <li className="nav-item px-2" key={link.name}>
                  {isHash ? (
                    <a
                      href={link.path}
                      onClick={() => setIsOpen(false)}
                      className="nav-link font-sans-body fw-medium"
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--primary-teal)",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        opacity: 0.85,
                      }}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`nav-link font-sans-body fw-medium position-relative ${
                        isCurrent ? "active" : ""
                      }`}
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--primary-teal)",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        opacity: isCurrent ? 1 : 0.8,
                      }}
                    >
                      {link.name}
                      {isCurrent && (
                        <span
                          className="position-absolute start-50 translate-middle-x"
                          style={{
                            bottom: "-2px",
                            width: "16px",
                            height: "2px",
                            backgroundColor: "var(--accent-copper)",
                          }}
                        />
                      )}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Book Appointment Call to Action */}
          <div className="d-flex justify-content-center">
            <Link
              to="/book"
              onClick={() => setIsOpen(false)}
              className="btn btn-luxury btn-luxury-primary"
              style={{ padding: "10px 22px", fontSize: "0.8rem" }}
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
