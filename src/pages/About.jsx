import React from "react";
import { motion } from "framer-motion";
import { specialists } from "../data/clinicData";

export default function About() {
  const values = [
    { title: "Hospitality First", desc: "Every guest is welcomed with Ritz-Carlton level service. We focus on comfort and absolute personal attention." },
    { title: "Biomimetic Restoration", desc: "We design structures that mimic natural teeth in density, translucency, and function." },
    { title: "Pioneering Innovation", desc: "By using laser, 3D printing, and digital dental scanners, we remove traditional pain and discomfort." },
    { title: "Empathetic Advocacy", desc: "We support patient goals. Every treatment plan is a collaborative effort with physical test-mockups." }
  ];

  return (
    <div className="bg-ivory pt-5">
      {/* Editorial Hero */}
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
                  WHO WE ARE
                </h5>
                <h1 className="mb-4 display-4 font-serif">
                  Delivering Exceptional Dentistry Through{" "}
                  <span className="text-editorial text-copper">Expertise, Innovation, and Compassion.</span>
                </h1>
                <div className="mx-auto bg-copper my-4" style={{ width: "80px", height: "1px" }}></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Philosophy */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="premium-image-frame rounded" style={{ height: "480px" }}>
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800"
                  alt="Luxury clinic sanctuary"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2.5px" }}>
                OUR HERITAGE
              </h5>
              <h2 className="mb-4">The Story of The Ivory Sanctuary</h2>
              <p className="lead text-teal opacity-90 mb-4">
                Founded in 2010 by Dr. Catherine Sterling, The Ivory Clinic was designed to revolutionize clinical dentistry into an exquisite wellness retreat.
              </p>
              <p className="mb-4">
                We believe that dental care should be an experience of relaxation, not anxiety. Over the years, we have brought together leading specialists in cosmetic veneer artistry, dental implantology, and orthodontics. We have invested heavily in drill-free lasers, 3D mapping software, and an in-house milling studio to deliver microscopic clinical perfection in a warm, welcoming environment.
              </p>
              <div className="p-4 rounded border-copper border bg-ivory bg-opacity-40">
                <h4 className="fs-5 text-copper mb-2" style={{ fontFamily: "var(--font-serif-cormorant)" }}>
                  Clinic Philosophy
                </h4>
                <p className="small mb-0 opacity-90">
                  "We do not simply build teeth. We sculpt structural frame templates that integrate with facial contours to lift individual spirit and daily confidence."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            {/* Vision & Mission */}
            <div className="col-lg-6">
              <div className="glass-card p-5 h-100 d-flex flex-column justify-content-center">
                <div className="mb-4">
                  <span className="text-copper fs-2"><i className="bi bi-eye"></i></span>
                  <h3 className="h4 mt-2 mb-3">Our Vision</h3>
                  <p className="opacity-95">
                    To be globally recognized as a pioneer in patient-centered dental care, integrating wellness resort luxury with digital clinical precision.
                  </p>
                </div>
                <div className="border-top border-copper border-opacity-20 pt-4 mt-2">
                  <span className="text-copper fs-2"><i className="bi bi-compass"></i></span>
                  <h3 className="h4 mt-2 mb-3">Our Mission</h3>
                  <p className="opacity-95">
                    To offer highly personalized aesthetic and reconstructive treatments that protect structural dental health while minimizing physical stress.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="col-lg-6">
              <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2.5px" }}>
                HOW WE OPERATE
              </h5>
              <h2 className="mb-4">Our Core Values</h2>
              <div className="row g-4">
                {values.map((v, i) => (
                  <div className="col-sm-6" key={i}>
                    <div className="glass-card p-4 h-100">
                      <h4 className="fs-6 text-copper mb-2">{v.title}</h4>
                      <p className="small mb-0 opacity-80">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding bg-teal text-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
                ACHIEVEMENTS
              </h5>
              <h2 className="text-white display-5 mb-4">Milestones of Excellence</h2>
              <p className="text-white text-opacity-80">
                Our constant pursuit of quality is validated by leading regional healthcare authorities and aesthetic dentistry guilds.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="p-4 rounded border border-white border-opacity-20 bg-white bg-opacity-5">
                    <span className="fs-3 text-copper"><i className="bi bi-award"></i></span>
                    <h4 className="text-white fs-5 mt-2">Top Luxury Clinic</h4>
                    <p className="small text-white text-opacity-70 mb-0">Ranked #1 aesthetic dentistry clinic in hospitality protocols.</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-4 rounded border border-white border-opacity-20 bg-white bg-opacity-5">
                    <span className="fs-3 text-copper"><i className="bi bi-shield-check"></i></span>
                    <h4 className="text-white fs-5 mt-2">Biocompatible Excellence</h4>
                    <p className="small text-white text-opacity-70 mb-0">Certified 100% metal-free porcelain smile restorations.</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-4 rounded border border-white border-opacity-20 bg-white bg-opacity-5">
                    <span className="fs-3 text-copper"><i className="bi bi-stars"></i></span>
                    <h4 className="text-white fs-5 mt-2">10k+ Smile Restorations</h4>
                    <p className="small text-white text-opacity-70 mb-0">Over a decade of sculpting beautiful smiles.</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-4 rounded border border-white border-opacity-20 bg-white bg-opacity-5">
                    <span className="fs-3 text-copper"><i className="bi bi-brightness-high"></i></span>
                    <h4 className="text-white fs-5 mt-2">Painless Certification</h4>
                    <p className="small text-white text-opacity-70 mb-0">Certified laser dentistry suite since 2018.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialists Section */}
      <section id="specialists" className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2.5px" }}>
              THE ARTISTS
            </h5>
            <h2>Meet Our Specialists</h2>
            <p className="opacity-90">Every dentist is a board-certified artisan focused on aesthetic detail.</p>
            <div className="mx-auto bg-copper my-3" style={{ width: "60px", height: "1px" }}></div>
          </div>

          <div className="row g-5">
            {specialists.map((doc) => (
              <div className="col-lg-4" key={doc.id}>
                <motion.div
                  className="glass-card p-4 h-100 d-flex flex-column justify-content-between"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div>
                    <div className="premium-image-frame rounded mb-4" style={{ height: "320px" }}>
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-100 h-100 object-fit-cover"
                      />
                    </div>
                    <h3 className="h4 mb-1">{doc.name}</h3>
                    <p className="text-copper font-sans-body small fw-medium mb-3">{doc.role}</p>
                    <p className="small opacity-85 mb-4">{doc.bio}</p>
                  </div>

                  <div className="border-top border-copper border-opacity-20 pt-3">
                    <div className="small mb-2">
                      <strong>Credentials:</strong>
                      <ul className="ps-3 mb-0 mt-1">
                        {doc.awards.map((award, i) => (
                          <li key={i}>{award}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
