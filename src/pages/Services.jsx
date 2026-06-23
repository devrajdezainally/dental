import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { clinicServices } from "../data/clinicData";

export default function Services() {
  return (
    <div className="bg-ivory pt-5">
      {/* Services Hero */}
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
              Signature Care
            </h5>
            <h1 className="mb-4">Our Clinical Departments</h1>
            <p className="mx-auto lead opacity-90" style={{ maxWidth: "600px" }}>
              Explore our range of premium dental treatments. Every procedure is executed with advanced technology and luxury patient comforts.
            </p>
            <div className="mx-auto bg-copper my-4" style={{ width: "60px", height: "1px" }}></div>
          </motion.div>
        </div>
      </section>

      {/* Services Categories Grid */}
      <section className="section-padding bg-white pt-4">
        <div className="container">
          <div className="row g-5">
            {Object.values(clinicServices).map((service, idx) => (
              <div className="col-lg-6" key={service.id}>
                <motion.div
                  className="glass-card overflow-hidden h-100 d-flex flex-column justify-content-between"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                >
                  <div>
                    <div className="premium-image-frame" style={{ height: "300px" }}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-100 h-100 object-fit-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="h3 mb-3">{service.title}</h3>
                      <p className="opacity-80 mb-4">{service.description}</p>

                      {/* List of sub-treatments */}
                      <h5 className="fs-6 text-uppercase fw-semibold mb-3 tracking-wider text-copper">
                        Included Treatments
                      </h5>
                      <div className="row g-2">
                        {service.treatments.map((t) => (
                          <div className="col-md-6 d-flex align-items-center gap-2 mb-2" key={t.id}>
                            <span className="text-copper"><i className="bi bi-check-circle"></i></span>
                            <span className="small opacity-95">{t.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    <div className="border-top border-copper border-opacity-10 pt-4 mt-2">
                      <Link
                        to={`/services/${service.id}`}
                        className="btn btn-luxury btn-luxury-primary w-100 text-center"
                      >
                        Explore {service.title}
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="section-padding text-center bg-ivory">
        <div className="container">
          <h2 className="mb-4">Not Sure Which Treatment You Need?</h2>
          <p className="mx-auto lead mb-5 opacity-90" style={{ maxWidth: "600px" }}>
            Book a complimentary smile diagnostics consultation. We will render a 3D scan and map out custom aesthetic options.
          </p>
          <Link to="/book" className="btn btn-luxury btn-luxury-primary">
            Schedule Diagnosis
          </Link>
        </div>
      </section>
    </div>
  );
}
