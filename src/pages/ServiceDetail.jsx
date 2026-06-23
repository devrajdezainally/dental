import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { clinicServices } from "../data/clinicData";
import BeforeAfterSlider from "../components/BeforeAfterSlider";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = clinicServices[serviceId];
  
  // Keep track of the currently selected sub-treatment
  const [selectedTreatmentIndex, setSelectedTreatmentIndex] = useState(0);

  // Reset selected treatment on route change
  useEffect(() => {
    setSelectedTreatmentIndex(0);
  }, [serviceId]);

  if (!service) {
    return (
      <div className="container text-center py-5 mt-5">
        <h2 className="mt-5">Service Category Not Found</h2>
        <Link to="/services" className="btn btn-luxury btn-luxury-primary mt-3">
          Back to Services
        </Link>
      </div>
    );
  }

  const activeTreatment = service.treatments[selectedTreatmentIndex];

  return (
    <div className="bg-ivory pt-5">
      {/* Category Hero Banner */}
      <section
        className="section-padding pt-5 mt-5 text-white position-relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(47, 109, 115, 0.85), rgba(47, 109, 115, 0.95)), url(${service.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container py-5 text-center position-relative z-3">
          <Link
            to="/services"
            className="text-white text-opacity-70 text-decoration-none small text-uppercase tracking-wider mb-3 d-inline-flex align-items-center gap-2"
          >
            <i className="bi bi-chevron-left"></i> All Services
          </Link>
          <motion.h1
            className="text-white display-4 mt-2 mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {service.title}
          </motion.h1>
          <p className="mx-auto text-white text-opacity-80" style={{ maxWidth: "600px" }}>
            {service.description}
          </p>
        </div>
      </section>

      {/* Main Content Layout with Treatment Selection */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-5">
            {/* Left sidebar: list of sub-treatments */}
            <div className="col-lg-3">
              <div className="p-3 bg-ivory rounded border border-copper border-opacity-10 position-sticky" style={{ top: "100px" }}>
                <h5 className="fs-6 text-uppercase fw-semibold mb-3 tracking-wider text-copper">
                  Treatments Menu
                </h5>
                <ul className="list-unstyled mb-0">
                  {service.treatments.map((t, idx) => (
                    <li className="mb-2" key={t.id}>
                      <button
                        onClick={() => setSelectedTreatmentIndex(idx)}
                        className={`btn text-start w-100 rounded px-3 py-2 transition-fast font-sans-body fw-medium small ${
                          selectedTreatmentIndex === idx
                            ? "bg-teal text-white"
                            : "text-teal hover-copper bg-transparent"
                        }`}
                        style={{ border: "none" }}
                      >
                        {t.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right content: Active Treatment details */}
            <div className="col-lg-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTreatment.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="mb-4">
                    <span className="text-copper font-sans-body small fw-semibold tracking-wider text-uppercase d-block mb-1">
                      {activeTreatment.tagline}
                    </span>
                    <h2 className="display-6 mb-3">{activeTreatment.name}</h2>
                    <p className="lead opacity-90">{activeTreatment.overview}</p>
                  </div>

                  <div className="row g-4 my-4">
                    {/* Benefits */}
                    <div className="col-md-6">
                      <div className="p-4 rounded border bg-ivory h-100">
                        <h4 className="fs-5 text-teal mb-3"><i className="bi bi-patch-check-fill text-copper me-2"></i>Key Benefits</h4>
                        <ul className="list-unstyled mb-0">
                          {activeTreatment.benefits.map((b, i) => (
                            <li className="d-flex gap-2 mb-2 small" key={i}>
                              <span className="text-copper">•</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Technology Used */}
                    <div className="col-md-6">
                      <div className="p-4 rounded border bg-ivory h-100">
                        <h4 className="fs-5 text-teal mb-3"><i className="bi bi-cpu-fill text-copper me-2"></i>Technology Utilized</h4>
                        <ul className="list-unstyled mb-0">
                          {activeTreatment.tech.map((t, i) => (
                            <li className="d-flex align-items-center gap-2 mb-2 small" key={i}>
                              <span className="text-copper"><i className="bi bi-cpu"></i></span>
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Procedure Steps */}
                  <div className="my-5">
                    <h4 className="fs-4 text-teal mb-4">Treatment Journey Steps</h4>
                    <div className="row g-3">
                      {activeTreatment.steps.map((step, idx) => (
                        <div className="col-md-3 col-sm-6" key={idx}>
                          <div className="p-3 rounded border text-center h-100 bg-white">
                            <span className="d-block fs-3 fw-bold text-copper opacity-40 mb-2">0{idx + 1}</span>
                            <h5 className="fs-6 fw-semibold mb-2" style={{ fontFamily: "var(--font-sans-manrope)" }}>
                              {step.split(" to ")[0]}
                            </h5>
                            <p className="small mb-0 opacity-80" style={{ fontSize: "0.8rem" }}>{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Before & After comparison */}
                  <div className="my-5">
                    <h4 className="fs-4 text-teal mb-3">Before & After Artistry</h4>
                    <p className="small opacity-80 mb-4">Drag the sliding line to inspect restorative precision.</p>
                    <div className="p-2 border rounded bg-ivory">
                      <BeforeAfterSlider
                        beforeImg={activeTreatment.beforeImg}
                        afterImg={activeTreatment.afterImg}
                        height="400px"
                      />
                    </div>
                  </div>

                  {/* FAQs */}
                  {activeTreatment.faqs && activeTreatment.faqs.length > 0 && (
                    <div className="my-5">
                      <h4 className="fs-4 text-teal mb-3">Frequently Asked Questions</h4>
                      <div className="accordion accordion-flush" id="faqAccordion">
                        {activeTreatment.faqs.map((faq, idx) => (
                          <div className="accordion-item border-bottom bg-transparent" key={idx}>
                            <h2 className="accordion-header">
                              <button
                                className="accordion-button collapsed bg-transparent text-teal fw-medium py-3 px-0 fs-6 border-0"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#flush-collapse-${idx}`}
                                aria-expanded="false"
                                aria-controls={`flush-collapse-${idx}`}
                              >
                                {faq.q}
                              </button>
                            </h2>
                            <div
                              id={`flush-collapse-${idx}`}
                              className="collapse"
                              data-bs-parent="#faqAccordion"
                            >
                              <div className="accordion-body px-0 text-teal text-opacity-80 small pb-3">
                                {faq.a}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CTA appointment */}
                  <div className="p-5 rounded text-center bg-ivory border mt-5">
                    <h3 className="h3 mb-2">Ready to Design Your Dream Smile?</h3>
                    <p className="small opacity-80 mb-4">Book a treatment consultation with our smile specialists today.</p>
                    <Link to="/book" className="btn btn-luxury btn-luxury-primary">
                      Schedule Appointment
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
