import React from "react";
import { motion } from "framer-motion";

export default function Technology() {
  const techs = [
    {
      id: "scanners",
      name: "Intraoral 3D Scanners",
      desc: "Our high-speed wand cameras capture 6,000 frames per second, stitching a complete digital tooth model in under 60 seconds without messy plaster paste.",
      icon: "bi-camera-video",
      illustration: (
        <svg viewBox="0 0 200 150" className="w-100 h-auto" style={{ maxHeight: "150px" }}>
          <circle cx="100" cy="75" r="40" fill="none" stroke="var(--accent-copper)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M40 75 L160 75" stroke="var(--primary-teal)" strokeWidth="2" strokeOpacity="0.4" />
          <path d="M100 20 L100 130" stroke="var(--primary-teal)" strokeWidth="2" strokeOpacity="0.4" />
          <circle cx="100" cy="75" r="8" fill="var(--primary-teal)" />
          {/* Laser scanning beam */}
          <line x1="100" y1="75" x2="150" y2="110" stroke="var(--accent-copper)" strokeWidth="2">
            <animate attributeName="x2" values="60;140;60" dur="4s" repeatCount="indefinite" />
            <animate attributeName="y2" values="40;110;40" dur="4s" repeatCount="indefinite" />
          </line>
        </svg>
      )
    },
    {
      id: "lasers",
      name: "WaterLase iPlus Laser",
      desc: "By combining water droplets and laser energy, we clean decay and reshape gum margins with zero drill vibration, frequently avoiding needle injections.",
      icon: "bi-lightning-charge",
      illustration: (
        <svg viewBox="0 0 200 150" className="w-100 h-auto" style={{ maxHeight: "150px" }}>
          <path d="M30 120 C 60 40, 140 40, 170 120" fill="none" stroke="var(--primary-teal)" strokeWidth="2" />
          {/* Pulsing focal point */}
          <circle cx="100" cy="62" r="6" fill="var(--accent-copper)">
            <animate attributeName="r" values="3;10;3" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
          </circle>
          <line x1="100" y1="62" x2="100" y2="120" stroke="var(--accent-copper)" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      )
    },
    {
      id: "cad-cam",
      name: "In-House CAD/CAM Milling",
      desc: "Our robotic diamond bur chamber carves single-crown zirconia ceramics directly from digital blueprints while you rest in our lounge.",
      icon: "bi-cpu",
      illustration: (
        <svg viewBox="0 0 200 150" className="w-100 h-auto" style={{ maxHeight: "150px" }}>
          <rect x="60" y="45" width="80" height="60" rx="5" fill="none" stroke="var(--primary-teal)" strokeWidth="2" />
          <circle cx="100" cy="75" r="15" fill="none" stroke="var(--accent-copper)" strokeWidth="1.5" />
          {/* Milling bits */}
          <line x1="75" y1="75" x2="90" y2="75" stroke="var(--accent-copper)" strokeWidth="3">
            <animate attributeName="x2" values="85;95;85" dur="1.5s" repeatCount="indefinite" />
          </line>
          <line x1="125" y1="75" x2="110" y2="75" stroke="var(--accent-copper)" strokeWidth="3">
            <animate attributeName="x2" values="115;105;115" dur="1.5s" repeatCount="indefinite" />
          </line>
        </svg>
      )
    },
    {
      id: "xrays",
      name: "Ultra-Low-Dose CBCT Scan",
      desc: "Our Cone Beam CT captures 3D bone diagnostics with 90% less radiation than standard dental scanners, planning implant sites perfectly.",
      icon: "bi-layers",
      illustration: (
        <svg viewBox="0 0 200 150" className="w-100 h-auto" style={{ maxHeight: "150px" }}>
          {/* Scanning rings */}
          <ellipse cx="100" cy="75" rx="70" ry="25" fill="none" stroke="var(--primary-teal)" strokeWidth="1" />
          <ellipse cx="100" cy="75" rx="60" ry="18" fill="none" stroke="var(--accent-copper)" strokeWidth="1.5" strokeOpacity="0.8">
            <animate attributeName="ry" values="18;35;18" dur="3s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="100" cy="75" r="10" fill="var(--primary-teal)" />
        </svg>
      )
    },
    {
      id: "smile-design",
      name: "3D Smile Planning",
      desc: "Our team designs custom restorations digitally using facial photography guidelines, translating the design onto a testable physical mockup.",
      icon: "bi-laptop",
      illustration: (
        <svg viewBox="0 0 200 150" className="w-100 h-auto" style={{ maxHeight: "150px" }}>
          {/* Face coordinates grid */}
          <path d="M20 20 L180 20 L180 130 L20 130 Z" fill="none" stroke="var(--primary-teal)" strokeWidth="1" strokeOpacity="0.2" />
          <path d="M100 20 L100 130" stroke="var(--accent-copper)" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M20 75 L180 75" stroke="var(--accent-copper)" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M50 80 Q100 120 150 80" fill="none" stroke="var(--primary-teal)" strokeWidth="3">
            <animate attributeName="d" values="M50 80 Q100 120 150 80; M50 90 Q100 100 150 90; M50 80 Q100 120 150 80" dur="4s" repeatCount="indefinite" />
          </path>
        </svg>
      )
    }
  ];

  return (
    <div className="bg-ivory pt-5">
      {/* Tech Hero */}
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
              THE DIGITAL EDGE
            </h5>
            <h1 className="mb-4">Advanced Dental Technology Showcase</h1>
            <p className="mx-auto lead opacity-90" style={{ maxWidth: "600px" }}>
              Explore how we integrate state-of-the-art computer-aided diagnostic equipment to provide comfortable, fast, and highly predictable care.
            </p>
            <div className="mx-auto bg-copper my-4" style={{ width: "60px", height: "1px" }}></div>
          </motion.div>
        </div>
      </section>

      {/* Tech Listing Grid */}
      <section className="section-padding bg-white pt-4">
        <div className="container">
          <div className="row g-5">
            {techs.map((tech, idx) => (
              <div className="col-lg-4 col-md-6" key={tech.id}>
                <motion.div
                  className="glass-card p-4 h-100 d-flex flex-column justify-content-between text-center"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div>
                    {/* Interactive Illustration */}
                    <div className="p-3 bg-ivory rounded mb-4 border d-flex align-items-center justify-content-center" style={{ minHeight: "180px" }}>
                      {tech.illustration}
                    </div>
                    <span className="fs-3 text-copper d-inline-block mb-3">
                      <i className={`bi ${tech.icon}`}></i>
                    </span>
                    <h3 className="h5 mb-3" style={{ fontFamily: "var(--font-sans-manrope)" }}>{tech.name}</h3>
                    <p className="small opacity-85 mb-0 text-start">{tech.desc}</p>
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
