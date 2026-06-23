import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      className="bg-ivory pt-5 pb-4 border-top border-copper border-opacity-10"
      style={{ color: "var(--primary-teal)" }}
    >
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Brand Info & Newsletter */}
          <div className="col-lg-4 col-md-6">
            <span
              className="fs-3 fw-bold d-block mb-3"
              style={{
                fontFamily: "var(--font-serif-cormorant)",
                color: "var(--primary-teal)",
                letterSpacing: "2px",
              }}
            >
              THE IVORY <span style={{ color: "var(--accent-copper)" }}>&</span> CO.
            </span>
            <p className="pe-md-4 text-teal" style={{ opacity: 0.85, fontSize: "0.95rem" }}>
              Experience the pinnacle of smile artistry and luxury dental hospitality in our state-of-the-art dental sanctuary.
            </p>

            {/* Newsletter */}
            <h5 className="fs-6 text-uppercase fw-semibold mb-3 mt-4" style={{ letterSpacing: "1.5px" }}>
              Subscribe to the Journal
            </h5>
            {subscribed ? (
              <p className="text-copper small">Thank you for subscribing. Welcome to exclusivity.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="input-group overflow-hidden rounded-pill border border-copper border-opacity-30 p-1 bg-white">
                <input
                  type="email"
                  className="form-control border-0 ps-3 font-sans-body"
                  placeholder="Your Email Address"
                  aria-label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ fontSize: "0.85rem", color: "var(--primary-teal)" }}
                />
                <button
                  className="btn btn-teal text-white rounded-pill px-4 fw-medium"
                  type="submit"
                  style={{
                    fontSize: "0.85rem",
                    backgroundColor: "var(--primary-teal)",
                    border: "none",
                  }}
                >
                  Join
                </button>
              </form>
            )}
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 ps-lg-5">
            <h5 className="fs-6 text-uppercase fw-semibold mb-4" style={{ letterSpacing: "1.5px" }}>
              Navigation
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-teal text-decoration-none small opacity-75 hover-copper">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-teal text-decoration-none small opacity-75 hover-copper">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/services" className="text-teal text-decoration-none small opacity-75 hover-copper">Services</Link>
              </li>
              <li className="mb-2">
                <Link to="/gallery" className="text-teal text-decoration-none small opacity-75 hover-copper">Smile Gallery</Link>
              </li>
              <li className="mb-2">
                <Link to="/technology" className="text-teal text-decoration-none small opacity-75 hover-copper">Technology</Link>
              </li>
              <li className="mb-2">
                <Link to="/testimonials" className="text-teal text-decoration-none small opacity-75 hover-copper">Testimonials</Link>
              </li>
            </ul>
          </div>

          {/* Signature Treatments */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fs-6 text-uppercase fw-semibold mb-4" style={{ letterSpacing: "1.5px" }}>
              Treatments
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/services/cosmetic" className="text-teal text-decoration-none small opacity-75">Cosmetic Makeovers</Link>
              </li>
              <li className="mb-2">
                <Link to="/services/restorative" className="text-teal text-decoration-none small opacity-75">Dental Implants</Link>
              </li>
              <li className="mb-2">
                <Link to="/services/orthodontics" className="text-teal text-decoration-none small opacity-75">Clear Aligners</Link>
              </li>
              <li className="mb-2">
                <Link to="/services/advanced" className="text-teal text-decoration-none small opacity-75">Laser Therapy</Link>
              </li>
              <li className="mb-2">
                <Link to="/services/general" className="text-teal text-decoration-none small opacity-75">Guided Biofilm Cleaning</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fs-6 text-uppercase fw-semibold mb-4" style={{ letterSpacing: "1.5px" }}>
              Clinic Hours
            </h5>
            <p className="small mb-1 opacity-75">Monday – Friday: 9:00 AM – 7:00 PM</p>
            <p className="small mb-3 opacity-75">Saturday: 9:00 AM – 4:00 PM</p>

            <h5 className="fs-6 text-uppercase fw-semibold mb-2" style={{ letterSpacing: "1.5px" }}>
              Emergency Hotline
            </h5>
            <a
              href="tel:+18005559876"
              className="text-copper fw-bold text-decoration-none d-block mb-3 fs-5"
              style={{ fontFamily: "var(--font-serif-cormorant)" }}
            >
              +1 (800) 555-9876
            </a>

            {/* Social Links */}
            <div className="d-flex gap-3">
              <a href="#" className="text-teal fs-5 opacity-75 hover-copper"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-teal fs-5 opacity-75 hover-copper"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-teal fs-5 opacity-75 hover-copper"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-teal fs-5 opacity-75 hover-copper"><i className="bi bi-youtube"></i></a>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="border-top border-copper border-opacity-10 pt-4 text-center">
          <p className="small mb-0 opacity-75">
            &copy; {new Date().getFullYear()} The Ivory & Co. Dental Wellness. All Rights Reserved. Designed for Ultimate Confident Smiles.
          </p>
        </div>
      </div>
    </footer>
  );
}
