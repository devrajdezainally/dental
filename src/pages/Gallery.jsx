import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BeforeAfterSlider from "../components/BeforeAfterSlider";

export default function Gallery() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", name: "All Transformations" },
    { id: "whitening", name: "Whitening" },
    { id: "veneers", name: "Veneers" },
    { id: "aligners", name: "Aligners" },
    { id: "implants", name: "Implants" },
    { id: "makeovers", name: "Smile Makeovers" },
  ];

  const cases = [
    {
      id: 1,
      category: "makeovers",
      title: "Artistic Smile Makeover",
      description: "Full mouth transformation correcting alignment and color matching using handcrafted porcelain veneers.",
      before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600",
      after: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"
    },
    {
      id: 2,
      category: "whitening",
      title: "Laser Teeth Whitening Case",
      description: "Removed deep food and wine stains in one hour under Zoom Laser therapy.",
      before: "https://images.unsplash.com/photo-1513412536067-16d820b9176c?q=80&w=600",
      after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600"
    },
    {
      id: 3,
      category: "aligners",
      title: "Clear Aligner Therapy",
      description: "Resolved crowding and minor bite issues without visible bracket tracks.",
      before: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600",
      after: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600"
    },
    {
      id: 4,
      category: "implants",
      title: "Biomimetic Implant Restoration",
      description: "Replaced missing premolar using a bio-compatible titanium post and custom e.max porcelain crown.",
      before: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600",
      after: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600"
    },
    {
      id: 5,
      category: "veneers",
      title: "Premium Porcelain Veneers",
      description: "Corrected minor chips and gap spacing for a seamless natural-looking smile.",
      before: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600",
      after: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600"
    },
    {
      id: 6,
      category: "makeovers",
      title: "Full Arch Rehabilitation",
      description: "Combined implant support and crown structures to rebuild function and lip support.",
      before: "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=600",
      after: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600"
    }
  ];

  const filteredCases = filter === "all" ? cases : cases.filter(c => c.category === filter);

  return (
    <div className="bg-ivory pt-5">
      {/* Gallery Hero */}
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
              Our Artistry
            </h5>
            <h1 className="mb-4">Smile Transformations Gallery</h1>
            <p className="mx-auto lead opacity-90" style={{ maxWidth: "600px" }}>
              Slide or drag the partition handles to witness the microscopic precision of our cosmetic and restorative dental treatments.
            </p>
            <div className="mx-auto bg-copper my-4" style={{ width: "60px", height: "1px" }}></div>
          </motion.div>
        </div>
      </section>

      {/* Filter Options */}
      <section className="bg-white py-3 border-top border-bottom">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`btn btn-luxury py-2 px-3 small ${
                  filter === cat.id ? "btn-luxury-primary" : "btn-luxury-secondary"
                }`}
                style={{ fontSize: "0.75rem", letterSpacing: "1px" }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry comparison grid */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            <AnimatePresence mode="wait">
              {filteredCases.map((item) => (
                <div className="col-lg-6" key={item.id}>
                  <motion.div
                    className="glass-card p-3 h-100"
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                  >
                    <BeforeAfterSlider
                      beforeImg={item.before}
                      afterImg={item.after}
                      height="380px"
                    />
                    <div className="p-3 mt-2">
                      <h4 className="fs-5 mb-2">{item.title}</h4>
                      <p className="small opacity-85 mb-0">{item.description}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="section-padding text-center bg-white border-top">
        <div className="container">
          <h2 className="mb-4">Are You Ready to Write Your Own Success Story?</h2>
          <p className="mx-auto lead mb-5 opacity-90" style={{ maxWidth: "600px" }}>
            Schedule an appointment and take home physical mockups of your future smile design.
          </p>
          <a href="/book" className="btn btn-luxury btn-luxury-primary">
            Schedule Appointment
          </a>
        </div>
      </section>
    </div>
  );
}
