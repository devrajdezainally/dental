import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { clinicServices, specialists, testimonials, technologies } from "../data/clinicData";
import BeforeAfterSlider from "../components/BeforeAfterSlider";

// Helper component for animated counters
function AnimatedCounter({ value, duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView || !ref.current) return;
    
    // Extract numerical target
    const target = parseInt(value.replace(/[^0-9]/g, ""), 10);
    const suffix = value.replace(/[0-9]/g, "");
    let start = 0;
    const end = target;
    const totalTicks = 60;
    const increment = (end - start) / totalTicks;
    let currentTick = 0;

    const timer = setInterval(() => {
      currentTick++;
      start += increment;
      if (currentTick >= totalTicks) {
        clearInterval(timer);
        ref.current.textContent = end.toLocaleString() + suffix;
      } else {
        ref.current.textContent = Math.floor(start).toLocaleString() + suffix;
      }
    }, (duration * 1000) / totalTicks);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={ref}>0</span>;
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      badge: "WELCOME TO THE SANCTUARY",
      headline: "Designing Beautiful Smiles with Precision, Comfort, and Care.",
      subheading: "A modern dental experience where advanced treatments and exceptional hospitality come together to create confident smiles.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200",
      btn1Text: "Book Consultation",
      btn1Link: "/book",
      btn2Text: "Explore Treatments",
      btn2Link: "/services",
      cards: [
        { text: "Smile Makeovers", icon: "bi-stars", top: "25%", right: "20%", delay: 0.2 },
        { text: "Personalized Care", icon: "bi-person-check", bottom: "30%", right: "15%", delay: 0.4 }
      ]
    },
    {
      badge: "PIONEERING INNOVATION",
      headline: "Where Advanced Technology Meets Ritz-Carlton Hospitality.",
      subheading: "Experience pain-free clinical care in a boutique wellness lounge equipped with drill-free lasers and 3D intraoral scanners.",
      image: "https://images.unsplash.com/photo-1579684389782-64d84b5e905a?q=80&w=1200",
      btn1Text: "Reserve Consultation",
      btn1Link: "/book",
      btn2Text: "View Technology",
      btn2Link: "/technology",
      cards: [
        { text: "Advanced Tech", icon: "bi-cpu", top: "30%", right: "25%", delay: 0.2 },
        { text: "Pain-Free Dentistry", icon: "bi-shield-heart", bottom: "25%", right: "20%", delay: 0.4 }
      ]
    },
    {
      badge: "BESPOKE ARTISTRY",
      headline: "Smile Design Artfully Tailored to Your Facial Contours.",
      subheading: "Individually sculpted porcelain veneers and digital smile planning designed to reflect light and highlight your natural character.",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1200",
      btn1Text: "Design Your Smile",
      btn1Link: "/book",
      btn2Text: "Browse Transformations",
      btn2Link: "/gallery",
      cards: [
        { text: "Feldspathic Veneers", icon: "bi-gem", top: "20%", right: "15%", delay: 0.2 },
        { text: "3D Smile Planning", icon: "bi-layers", bottom: "35%", right: "25%", delay: 0.4 }
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  // Hero animations maps
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.45]);
  const portraitBorderRadius = useTransform(scrollYProgress, [0, 1], ["50%", "12px"]);
  const floatOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroTranslateY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Why Choose Us cards list
  const highlights = [
    { title: "Expert Specialists", desc: "Our internationally trained dental artists hold board credentials in cosmetic and restorative science.", icon: "bi-award" },
    { title: "Comfort-Focused Experience", desc: "Settle into memory-foam chairs, listen to calming soundscapes, or select custom sedation preferences.", icon: "bi-heart" },
    { title: "Digital Technology", desc: "3D smile scanning and precise laser diagnostics remove needles, drill noises, and traditional plaster molds.", icon: "bi-cpu" },
    { title: "Sterilized Environment", desc: "We adhere strictly to hospital-grade sterilization cycles, going above and beyond clean norms.", icon: "bi-shield-check" },
    { title: "Personalized Treatment Plans", desc: "No two smiles are identical. We curate and preview custom 3D cosmetic blueprints matching your face structure.", icon: "bi-sliders" },
    { title: "Long-Term Dental Care", desc: "Preventative dental journals, regular wellness follow-ups, and structural tracking support you for decades.", icon: "bi-activity" },
    { title: "Emergency Support", desc: "Immediate visual diagnostic access and priority appointments when you require rapid pain-relief.", icon: "bi-telephone-inbound" },
  ];

  // Steps for timeline pathway
  const steps = [
    { num: "01", title: "Consultation", desc: "Unwind in our Ivory Lounge. Discuss smile desires and perform physical profiling." },
    { num: "02", title: "Digital Diagnosis", desc: "We render high-definition 3D dental mapping using ultra-low-radiation intraoral scans." },
    { num: "03", title: "Smile Planning", desc: "Co-design your smile with our master ceramists and preview an exact physical 3D replica." },
    { num: "04", title: "Comfortable Treatment", desc: "Relax in our massage-equipped dental suite, treated via quiet laser systems and premium sedatives." },
    { num: "05", title: "Beautiful Results", desc: "Step out with a structurally reinforced, stunning, naturally glowing smile." }
  ];

  return (
    <div className="overflow-hidden bg-ivory">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="min-vh-100 position-relative d-flex align-items-center overflow-hidden"
        style={{
          background: "var(--secondary-ivory)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Background image with desktop horizontal Ivory fade */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-none d-lg-block"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(250, 247, 242, 0.98) 35%, rgba(250, 247, 242, 0.75) 55%, rgba(250, 247, 242, 0.15) 100%), url(${heroSlides[currentSlide].image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                zIndex: 1,
              }}
            />
            {/* Background image with mobile vertical Ivory fade */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-lg-none"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(250, 247, 242, 0.96) 65%, rgba(250, 247, 242, 0.85) 100%), url(${heroSlides[currentSlide].image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                zIndex: 1,
              }}
            />

            <div className="container position-relative z-3 py-5">
              <div className="row align-items-center g-5">
                {/* Hero Left Content */}
                <div className="col-lg-6">
                  <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <div className="d-flex align-items-center mb-3">
                      <span className="bg-copper bg-opacity-20 text-copper px-3 py-1 rounded-pill small fw-medium text-uppercase" style={{ letterSpacing: "1.5px" }}>
                        {heroSlides[currentSlide].badge}
                      </span>
                    </div>
                    <h1 className="mb-4 display-4" style={{ fontFamily: "var(--font-serif-cormorant)", fontWeight: "600" }}>
                      {heroSlides[currentSlide].headline}
                    </h1>
                    <p className="fs-5 mb-5 opacity-90">
                      {heroSlides[currentSlide].subheading}
                    </p>
                    <div className="d-flex gap-3 flex-wrap">
                      <Link to={heroSlides[currentSlide].btn1Link} className="btn btn-luxury btn-luxury-primary">
                        {heroSlides[currentSlide].btn1Text}
                      </Link>
                      <Link to={heroSlides[currentSlide].btn2Link} className="btn btn-luxury btn-luxury-secondary">
                        {heroSlides[currentSlide].btn2Text}
                      </Link>
                    </div>
                  </motion.div>
                </div>

                {/* Hero Right Content (Floating Cards Animating Over Image) */}
                <div className="col-lg-6 d-none d-lg-block position-relative" style={{ height: "450px" }}>
                  {heroSlides[currentSlide].cards.map((card) => (
                    <motion.div
                      key={card.text}
                      className="position-absolute"
                      style={{
                        top: card.top,
                        bottom: card.bottom,
                        right: card.right,
                        zIndex: 5
                      }}
                      initial={{ opacity: 0, scale: 0.8, y: 30 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -30 }}
                      transition={{ duration: 0.6, delay: card.delay, ease: "easeOut" }}
                    >
                      <div className="glass-card px-4 py-3 d-flex align-items-center gap-3 shadow-lg border border-copper border-opacity-20">
                        <span className="text-copper fs-4"><i className={`bi ${card.icon}`}></i></span>
                        <span className="fw-semibold text-teal" style={{ letterSpacing: "0.5px" }}>{card.text}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Arrow & Dot Controls */}
        <div className="position-absolute start-0 end-0 z-3" style={{ bottom: "40px" }}>
          <div className="container d-flex justify-content-between align-items-center">
            {/* Dots */}
            <div className="d-flex gap-2">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className="border-0 transition-smooth"
                  style={{
                    width: currentSlide === idx ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    backgroundColor: currentSlide === idx ? "var(--accent-copper)" : "rgba(47, 109, 115, 0.3)",
                    padding: 0,
                    transition: "all 0.3s ease"
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="d-flex gap-3">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                className="btn btn-luxury-secondary rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: "45px", height: "45px", border: "1px solid var(--accent-copper)", padding: 0 }}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                className="btn btn-luxury-secondary rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: "45px", height: "45px", border: "1px solid var(--accent-copper)", padding: 0 }}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Progress slide timer bar */}
        <div className="position-absolute bottom-0 start-0 w-100" style={{ height: "4px", backgroundColor: "rgba(200, 155, 123, 0.15)", zIndex: 10 }}>
          <motion.div
            key={currentSlide}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 7, ease: "linear" }}
            style={{ height: "100%", backgroundColor: "var(--accent-copper)" }}
          />
        </div>
      </section>

      {/* 2. SIGNATURE TREATMENTS SECTION */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
              Signature Services
            </h5>
            <h2>Crafting Exquisite Transformations</h2>
            <div className="mx-auto bg-copper my-3" style={{ width: "60px", height: "1px" }}></div>
          </div>

          <div className="row g-4 pt-4">
            {Object.values(clinicServices).map((service, index) => (
              <div className="col-lg-4 col-md-6" key={service.id}>
                <motion.div
                  className="glass-card h-100 overflow-hidden"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <div className="premium-image-frame" style={{ height: "240px" }}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-100 h-100 object-fit-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="h4 mb-3">{service.title}</h3>
                    <p className="small mb-4 opacity-80" style={{ minHeight: "60px" }}>{service.description}</p>
                    <Link
                      to={`/services/${service.id}`}
                      className="text-copper text-decoration-none small fw-semibold tracking-wider text-uppercase d-flex align-items-center gap-2"
                    >
                      Explore Service <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY PATIENTS LOVE US */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6">
              <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
                Patient Experience
              </h5>
              <h2>Why Patients Love Our Clinic</h2>
            </div>
            <div className="col-lg-6">
              <p className="lead opacity-80 mb-0">
                We bridge the boundary between luxurious wellness hospitality and state-of-the-art diagnostic surgery.
              </p>
            </div>
          </div>

          <div className="row g-4 pt-4">
            {highlights.map((highlight, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between transition-smooth">
                  <div>
                    <div className="fs-3 text-copper mb-3">
                      <i className={`bi ${highlight.icon}`}></i>
                    </div>
                    <h4 className="fs-5 mb-3">{highlight.title}</h4>
                    <p className="small opacity-80 mb-0">{highlight.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PATIENT EXPERIENCE PATHWAY */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
              Your Journey
            </h5>
            <h2>The Curved Pathway to a Stunning Smile</h2>
            <p className="opacity-80">Our structured patient process ensures absolute peace of mind at every step.</p>
            <div className="mx-auto bg-copper my-3" style={{ width: "60px", height: "1px" }}></div>
          </div>

          <div className="timeline-pathway pt-5">
            {steps.map((step, idx) => (
              <motion.div
                className="row align-items-center timeline-step"
                key={step.num}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className={`col-md-5 ${idx % 2 === 0 ? "text-md-end order-1" : "order-3"}`}>
                  <h4 className="h3 mb-2">{step.title}</h4>
                  <p className="opacity-80 mb-0">{step.desc}</p>
                </div>
                <div className="col-md-2 text-center order-2 my-3 my-md-0">
                  <div className="timeline-step-badge">{step.num}</div>
                </div>
                <div className="col-md-5 order-4"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SMILE TRANSFORMATIONS (BEFORE & AFTER SLIDER) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
                Real Results
              </h5>
              <h2>Smile Transformations</h2>
              <div className="bg-copper my-3" style={{ width: "60px", height: "1px" }}></div>
              <p className="my-4">
                Explore our before-and-after cases of smile makeovers, veneer application, and teeth alignments. Hover and drag the copper slide handle left or right to inspect the microscopic details of our restorative artistry.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/gallery" className="btn btn-luxury btn-luxury-primary">
                  View Full Gallery
                </Link>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="p-3 bg-ivory rounded shadow-sm border">
                <BeforeAfterSlider
                  beforeImg="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600"
                  afterImg="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600"
                  height="450px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY SHOWCASE */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
              Innovation
            </h5>
            <h2>State-of-the-Art Clinical Ecosystem</h2>
            <div className="mx-auto bg-copper my-3" style={{ width: "60px", height: "1px" }}></div>
          </div>

          <div className="row g-4">
            {technologies.map((tech, index) => (
              <div className="col-lg-4 col-md-6" key={tech.id}>
                <div className="glass-card tech-glow-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <span className="fs-3 text-copper d-block mb-3">
                      <i className={`bi ${tech.icon}`}></i>
                    </span>
                    <h4 className="fs-5 mb-3">{tech.name}</h4>
                    <p className="small opacity-80 mb-0">{tech.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEET OUR SPECIALISTS PREVIEW */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6">
              <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
                Lead Ceramists & Artists
              </h5>
              <h2>Meet Our Dental Sculptors</h2>
            </div>
            <div className="col-lg-6 text-lg-end">
              <Link to="/about" className="btn btn-luxury btn-luxury-secondary">
                Meet Our Full Team
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {specialists.slice(0, 3).map((doc, idx) => (
              <div className="col-lg-4 col-md-6" key={doc.id}>
                <div className="glass-card p-3 h-100 d-flex flex-column justify-content-between">
                  <div className="premium-image-frame rounded mb-4" style={{ height: "300px" }}>
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-100 h-100 object-fit-cover"
                    />
                  </div>
                  <div>
                    <h3 className="h4 mb-1">{doc.name}</h3>
                    <p className="text-copper font-sans-body small fw-medium mb-3">{doc.role}</p>
                    <div className="border-top border-copper border-opacity-20 pt-3">
                      <div className="small mb-2">
                        <strong>Expertise:</strong> {doc.specialization}
                      </div>
                      <div className="small mb-2">
                        <strong>Experience:</strong> {doc.experience}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="section-padding bg-ivory">
        <div className="container">
          <div className="text-center mb-5">
            <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-2" style={{ letterSpacing: "2px" }}>
              Reviews
            </h5>
            <h2>Whispers of Trust & Satisfaction</h2>
            <div className="mx-auto bg-copper my-3" style={{ width: "60px", height: "1px" }}></div>
          </div>

          <div className="row g-4">
            {testimonials.map((test) => (
              <div className="col-lg-4" key={test.id}>
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <span className="fs-1 text-copper opacity-20 d-block mb-1" style={{ fontFamily: "serif" }}>“</span>
                    <p className="font-sans-body mb-4" style={{ fontStyle: "italic", fontSize: "0.95rem" }}>
                      {test.quote}
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={test.photo}
                      alt={test.name}
                      className="rounded-circle object-fit-cover"
                      style={{ width: "50px", height: "50px", border: "2px solid var(--accent-copper)" }}
                    />
                    <div>
                      <h5 className="fs-6 mb-0">{test.name}</h5>
                      <span className="small text-copper">{test.treatment}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STATISTICS COUNTER SECTION */}
      <section className="bg-teal text-white py-5">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-3 col-6">
              <h3 className="fs-1 fw-bold text-copper mb-2">
                <AnimatedCounter value="15+" />
              </h3>
              <p className="small mb-0 text-white text-opacity-80 uppercase-tracking">Years of Excellence</p>
            </div>
            <div className="col-md-3 col-6">
              <h3 className="fs-1 fw-bold text-copper mb-2">
                <AnimatedCounter value="10000+" />
              </h3>
              <p className="small mb-0 text-white text-opacity-80 uppercase-tracking">Smiles Treated</p>
            </div>
            <div className="col-md-3 col-6">
              <h3 className="fs-1 fw-bold text-copper mb-2">
                <AnimatedCounter value="98%" />
              </h3>
              <p className="small mb-0 text-white text-opacity-80 uppercase-tracking">Satisfaction Rate</p>
            </div>
            <div className="col-md-3 col-6">
              <h3 className="fs-1 fw-bold text-copper mb-2">
                <AnimatedCounter value="5000+" />
              </h3>
              <p className="small mb-0 text-white text-opacity-80 uppercase-tracking">Procedures Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section
        className="section-padding bg-ivory text-center position-relative"
        style={{
          background: "radial-gradient(circle at 20% 80%, rgba(200, 155, 123, 0.08) 0%, transparent 60%)",
        }}
      >
        <div className="container py-5 position-relative z-3">
          <h5 className="text-copper text-uppercase tracking-widest fw-semibold mb-3" style={{ letterSpacing: "2px" }}>
            Begin Your Smile Journey
          </h5>
          <h2 className="mb-4 display-5">Your Most Confident Smile Starts Here.</h2>
          <p className="mx-auto lead mb-5 opacity-90" style={{ maxWidth: "600px" }}>
            Schedule an exclusive consult with our board specialists and let us sculpt a smile custom designed for you.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/book" className="btn btn-luxury btn-luxury-primary">
              Book Appointment
            </Link>
            <Link to="/contact" className="btn btn-luxury btn-luxury-secondary">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
