import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { blogArticles } from "../data/clinicData";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeArticle, setActiveArticle] = useState(null);

  const categories = [
    { id: "all", name: "All Articles" },
    { id: "Smile Design", name: "Smile Design" },
    { id: "Cosmetic Treatments", name: "Cosmetic Trends" },
    { id: "Dental Technology", name: "Dental Tech" },
    { id: "Oral Health Tips", name: "Oral Health" },
    { id: "Children's Dentistry", name: "Kids Dentistry" }
  ];

  const filteredArticles = selectedCategory === "all"
    ? blogArticles
    : blogArticles.filter(art => art.category === selectedCategory);

  return (
    <div className="bg-ivory pt-5">
      {/* Blog Hero */}
      <section className="section-padding pt-5 mt-5">
        <div className="container pt-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
              THE IVORY JOURNAL
            </h5>
            <h1 className="mb-4">Dental Wellness & Smile Design Insights</h1>
            <p className="mx-auto lead opacity-90" style={{ maxWidth: "600px" }}>
              Stay informed with premium editorial insights covering modern orthodontics, laser dentistry breakthroughs, and aesthetic smile maintenance.
            </p>
            <div className="mx-auto bg-copper my-4" style={{ width: "60px", height: "1px" }}></div>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white py-3 border-top border-bottom">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`btn btn-luxury py-2 px-3 small ${
                  selectedCategory === cat.id ? "btn-luxury-primary" : "btn-luxury-secondary"
                }`}
                style={{ fontSize: "0.75rem", letterSpacing: "1px" }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="section-padding pt-5">
        <div className="container">
          <div className="row g-4">
            <AnimatePresence mode="wait">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((art, idx) => (
                  <div className="col-lg-4 col-md-6" key={art.id}>
                    <motion.div
                      className="glass-card h-100 overflow-hidden d-flex flex-column justify-content-between cursor-pointer"
                      onClick={() => setActiveArticle(art)}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div>
                        <div className="premium-image-frame" style={{ height: "220px" }}>
                          <img
                            src={art.image}
                            alt={art.title}
                            className="w-100 h-100 object-fit-cover"
                          />
                        </div>
                        <div className="p-4">
                          <div className="d-flex justify-content-between small text-copper font-sans-body mb-2">
                            <span>{art.category}</span>
                            <span>{art.date}</span>
                          </div>
                          <h3 className="h4 mb-3" style={{ fontSize: "1.3rem" }}>{art.title}</h3>
                          <p className="small opacity-85">{art.summary}</p>
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <div className="border-top border-copper border-opacity-10 pt-3">
                          <span className="text-copper small fw-semibold tracking-wider text-uppercase d-flex align-items-center gap-2">
                            Read Journal <i className="bi bi-arrow-right"></i>
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))
              ) : (
                <div className="text-center py-5">
                  <p className="lead opacity-70">No articles found in this category.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Article Detail Overlay Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            className="position-fixed top-0 start-0 w-100 h-100 bg-black bg-opacity-75 d-flex align-items-center justify-content-center p-3"
            style={{ zIndex: 9999 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded overflow-hidden shadow-lg position-relative"
              style={{ width: "100%", maxWidth: "800px", maxHeight: "90vh", display: "flex", flexDirection: "column" }}
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
            >
              {/* Close trigger */}
              <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-ivory position-sticky top-0" style={{ zIndex: 10 }}>
                <span className="text-copper small font-sans-body text-uppercase tracking-widest">{activeArticle.category}</span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="btn-close"
                  aria-label="Close"
                ></button>
              </div>

              {/* Scrollable details */}
              <div className="overflow-y-auto p-4 bg-ivory">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-100 object-fit-cover rounded mb-4 shadow-sm"
                  style={{ maxHeight: "350px" }}
                />
                <h2 className="display-6 text-teal mb-3">{activeArticle.title}</h2>
                <div className="d-flex gap-3 text-copper small mb-4 font-sans-body">
                  <span>Published: {activeArticle.date}</span>
                  <span>•</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <div className="font-sans-body text-teal text-opacity-90" style={{ lineHeight: "1.8", whiteSpace: "pre-line" }}>
                  {activeArticle.content}
                </div>
              </div>

              {/* Modal footer */}
              <div className="p-3 border-top bg-white text-center">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="btn btn-luxury btn-luxury-primary"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
