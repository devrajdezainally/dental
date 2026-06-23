import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "../data/clinicData";

export default function Testimonials() {
  const [activeVideo, setActiveVideo] = useState(null);

  const writtenReviews = [
    { name: "Dr. Rachel Thorne", text: "As a dermatologist, I pay close attention to facial framing and details. The custom veneer plan created by The Ivory team is clinically impeccable and perfectly balanced.", treatment: "Cosmetic Veneers", date: "April 2026" },
    { name: "Mr. Harold Miller", text: "The warm-water GBT cleaning completely resolved my sensitivity issues. They treat dentistry like a premium spa journey. The Ivory is on another level.", treatment: "Routine Cleaning & Care", date: "May 2026" },
    { name: "Victoria Sterling", text: "I required full-mouth implants after a horse riding accident. The 3D templates and guided surgical planning made the recovery fast and almost painless. Amazing.", treatment: "Full Implant Rehab", date: "March 2026" }
  ];

  return (
    <div className="bg-ivory pt-5">
      {/* Testimonials Hero */}
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
              PATIENT REVIEWS
            </h5>
            <h1 className="mb-4">Stories of Beautiful Smiles</h1>
            <p className="mx-auto lead opacity-90" style={{ maxWidth: "600px" }}>
              Hear directly from our guests about their transformation journeys and the calming clinical care they experienced.
            </p>
            <div className="mx-auto bg-copper my-4" style={{ width: "60px", height: "1px" }}></div>
          </motion.div>
        </div>
      </section>

      {/* Video Reviews Grid */}
      <section className="section-padding bg-white pt-4">
        <div className="container">
          <h3 className="h4 text-center mb-5 text-editorial">Cinematic Video Reviews</h3>
          <div className="row g-4">
            {testimonials.map((test) => (
              <div className="col-lg-4 col-md-6" key={test.id}>
                <div
                  className="glass-card overflow-hidden position-relative hover-trigger shadow-sm cursor-pointer"
                  style={{ height: "350px" }}
                  onClick={() => setActiveVideo(test)}
                >
                  {/* Mock thumbnail overlay */}
                  <img
                    src={test.photo}
                    alt={test.name}
                    className="w-100 h-100 object-fit-cover"
                  />
                  <div
                    className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between p-4"
                    style={{
                      background: "linear-gradient(to bottom, rgba(47, 109, 115, 0.2), rgba(47, 109, 115, 0.75))",
                    }}
                  >
                    <div>
                      <span className="badge bg-copper rounded-pill">{test.treatment}</span>
                    </div>

                    <div className="text-center">
                      <button
                        className="btn rounded-circle d-inline-flex align-items-center justify-content-center bg-white text-teal shadow"
                        style={{ width: "60px", height: "60px", border: "none" }}
                      >
                        <i className="bi bi-play-fill fs-3 ps-1"></i>
                      </button>
                    </div>

                    <div className="text-white">
                      <h4 className="fs-5 text-white mb-1">{test.name}</h4>
                      <p className="small text-white text-opacity-80 mb-0">Watch Video Review</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Written Guest Reviews */}
      <section className="section-padding">
        <div className="container">
          <h3 className="h4 text-center mb-5 text-editorial">Written Reviews & Success Stories</h3>
          <div className="row g-4">
            {writtenReviews.map((rev, idx) => (
              <div className="col-lg-4" key={idx}>
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex text-copper mb-3">
                      <i className="bi bi-star-fill me-1"></i>
                      <i className="bi bi-star-fill me-1"></i>
                      <i className="bi bi-star-fill me-1"></i>
                      <i className="bi bi-star-fill me-1"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <p className="font-sans-body mb-4 small" style={{ fontStyle: "italic", lineHeight: "1.6" }}>
                      "{rev.text}"
                    </p>
                  </div>
                  <div className="border-top border-copper border-opacity-10 pt-3">
                    <h5 className="fs-6 mb-0 text-teal">{rev.name}</h5>
                    <div className="d-flex justify-content-between small text-copper opacity-75">
                      <span>{rev.treatment}</span>
                      <span>{rev.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="position-fixed top-0 start-0 w-100 h-100 bg-black bg-opacity-75 d-flex align-items-center justify-content-center p-3"
            style={{ zIndex: 9999 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded overflow-hidden shadow-lg position-relative"
              style={{ width: "100%", maxWidth: "700px" }}
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
            >
              {/* Modal Header */}
              <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-ivory">
                <h5 className="mb-0 text-teal fs-6">{activeVideo.name} — {activeVideo.treatment}</h5>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="btn-close"
                  aria-label="Close"
                ></button>
              </div>

              {/* HTML5 Video Player */}
              <div className="ratio ratio-16x9 bg-black">
                <video src={activeVideo.videoUrl} controls autoPlay className="w-100 h-100"></video>
              </div>

              <div className="p-3 bg-ivory">
                <p className="small mb-0 italic opacity-85">"{activeVideo.quote}"</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
