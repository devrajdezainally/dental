import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Consultation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "General Consultation",
        message: "",
      });
    }
  };

  return (
    <div className="bg-ivory pt-5">
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4">
          <div className="row g-5">
            {/* Left Screen: Contact Info & Map */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-copper small fw-semibold tracking-widest text-uppercase d-block mb-2">
                  FIND US
                </span>
                <h1 className="mb-4 display-5 text-teal">Let Us Guide Your Smile Journey</h1>
                <p className="lead opacity-85 mb-5">
                  Visit our state-of-the-art clinic lounge or connect with our guest relations specialists to plan your luxury appointment.
                </p>

                {/* Details list */}
                <div className="row g-4 mb-5">
                  <div className="col-sm-6">
                    <h5 className="fs-6 text-copper uppercase-tracking mb-2"><i className="bi bi-geo-alt me-2"></i>Location</h5>
                    <p className="small mb-0">
                      73 Royal Ivory Boulevard<br />
                      Suite 500, Smile Heights
                    </p>
                  </div>
                  <div className="col-sm-6">
                    <h5 className="fs-6 text-copper uppercase-tracking mb-2"><i className="bi bi-clock me-2"></i>Hours</h5>
                    <p className="small mb-0">
                      Mon – Fri: 9:00 AM – 7:00 PM<br />
                      Sat: 9:00 AM – 4:00 PM
                    </p>
                  </div>
                  <div className="col-sm-6">
                    <h5 className="fs-6 text-copper uppercase-tracking mb-2"><i className="bi bi-telephone me-2"></i>Contact</h5>
                    <p className="small mb-0">
                      General: +1 (800) 555-0100<br />
                      Emergency: +1 (800) 555-9876
                    </p>
                  </div>
                  <div className="col-sm-6">
                    <h5 className="fs-6 text-copper uppercase-tracking mb-2"><i className="bi bi-chat-dots me-2"></i>Quick Connect</h5>
                    <a
                      href="https://wa.me/18005550100?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-success rounded-pill px-3 py-1 font-sans-body small fw-medium mt-1"
                      style={{ fontSize: "0.75rem" }}
                    >
                      <i className="bi bi-whatsapp me-2"></i>WhatsApp Chat
                    </a>
                  </div>
                </div>

                {/* Styled Map Placeholder */}
                <div className="premium-image-frame rounded shadow-sm overflow-hidden" style={{ height: "250px" }}>
                  <iframe
                    title="Mock Clinic Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.183792036034!2d-73.98773128459367!3d40.74844047932881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4d-73.98569848459415!3m2!1i1024!2i768!4d-73.98569848459415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4d-73.98569848459415"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </motion.div>
            </div>

            {/* Right Screen: Interactive Contact Form */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="glass-card p-5 bg-white border border-opacity-10 shadow"
              >
                <h3 className="h3 mb-2 text-teal">Inquire / Settle Details</h3>
                <p className="small opacity-80 mb-4">Complete this form and a guest relations manager will reach out within 2 hours.</p>

                {submitted ? (
                  <div className="p-4 rounded border-success border bg-success bg-opacity-10 text-center">
                    <span className="fs-1 text-success"><i className="bi bi-check-circle-fill"></i></span>
                    <h4 className="h5 mt-3 text-teal">Inquiry Sent Successfully</h4>
                    <p className="small mb-0 opacity-80 mt-2">
                      Thank you for contacting us. We have received your inquiry and look forward to assisting you on your smile journey.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label font-sans-body small fw-medium mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control rounded p-2"
                        placeholder="Elizabeth Montgomery"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        style={{ fontSize: "0.85rem" }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label font-sans-body small fw-medium mb-1">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control rounded p-2"
                        placeholder="elizabeth@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        style={{ fontSize: "0.85rem" }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label font-sans-body small fw-medium mb-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control rounded p-2"
                        placeholder="+1 (555) 0199"
                        value={formData.phone}
                        onChange={handleInputChange}
                        style={{ fontSize: "0.85rem" }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label font-sans-body small fw-medium mb-1">Subject</label>
                      <select
                        name="subject"
                        className="form-select rounded p-2"
                        value={formData.subject}
                        onChange={handleInputChange}
                        style={{ fontSize: "0.85rem" }}
                      >
                        <option>General Consultation</option>
                        <option>Porcelain Veneers</option>
                        <option>Clear Aligners</option>
                        <option>Guided Biofilm Cleaning</option>
                        <option>Other Treatment Inquiry</option>
                      </select>
                    </div>
                    <div className="mb-4">
                      <label className="form-label font-sans-body small fw-medium mb-1">Your Message</label>
                      <textarea
                        name="message"
                        rows="4"
                        className="form-control rounded p-2"
                        placeholder="Tell us about your dental expectations or concerns..."
                        value={formData.message}
                        onChange={handleInputChange}
                        style={{ fontSize: "0.85rem" }}
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-luxury btn-luxury-primary w-100 text-center">
                      Send Inquiry
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
