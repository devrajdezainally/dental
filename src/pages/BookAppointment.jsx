import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clinicServices, specialists } from "../data/clinicData";

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    treatmentId: "",
    treatmentName: "",
    dentistId: "",
    dentistName: "",
    date: "",
    timeSlot: "",
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    notes: ""
  });

  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM", "05:00 PM"];

  // Flattened treatments list for selection
  const allTreatments = Object.values(clinicServices).reduce((acc, current) => {
    return [...acc, ...current.treatments];
  }, []);

  const handleSelectTreatment = (id, name) => {
    setBooking(prev => ({ ...prev, treatmentId: id, treatmentName: name }));
    setStep(2);
  };

  const handleSelectDentist = (id, name) => {
    setBooking(prev => ({ ...prev, dentistId: id, dentistName: name }));
    setStep(3);
  };

  const handleSelectDateTime = (date, slot) => {
    setBooking(prev => ({ ...prev, date, timeSlot: slot }));
    setStep(4);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBooking(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (booking.patientName && booking.patientEmail && booking.patientPhone) {
      setStep(5);
    }
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  // Generate simple next 7 days for the scheduler
  const getNextDays = () => {
    const days = [];
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      // Skip Sundays
      if (d.getDay() !== 0) {
        days.push({
          raw: d.toISOString().split("T")[0],
          dayName: weekdays[d.getDay()],
          dayNum: d.getDate(),
          monthName: months[d.getMonth()]
        });
      }
    }
    return days;
  };

  const availableDays = getNextDays();

  return (
    <div className="bg-ivory pt-5 min-vh-100 d-flex align-items-center">
      <div className="container py-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Step Progress Indicators */}
            {step < 5 && (
              <div className="d-flex justify-content-between mb-5 font-sans-body position-relative">
                <div className="position-absolute top-50 start-0 end-0 translate-middle-y bg-copper bg-opacity-20" style={{ height: "2px", zIndex: 1 }}></div>
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className={`rounded-circle d-flex align-items-center justify-content-center fw-bold transition-smooth position-relative`}
                    style={{
                      width: "36px",
                      height: "36px",
                      zIndex: 2,
                      backgroundColor: step >= num ? "var(--primary-teal)" : "var(--secondary-ivory)",
                      color: step >= num ? "var(--secondary-ivory)" : "var(--primary-teal)",
                      border: `2px solid ${step >= num ? "var(--primary-teal)" : "var(--accent-copper)"}`
                    }}
                  >
                    {num}
                  </div>
                ))}
              </div>
            )}

            {/* Wizard Box */}
            <div className="glass-card p-5 bg-white shadow-lg">
              <AnimatePresence mode="wait">
                {/* STEP 1: Select Treatment */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="h3 mb-2 text-teal">Select Treatment</h3>
                    <p className="small opacity-80 mb-4">Choose the primary aesthetic or medical procedure you require.</p>
                    <div className="row g-3">
                      {allTreatments.map((t) => (
                        <div className="col-md-6" key={t.id}>
                          <button
                            onClick={() => handleSelectTreatment(t.id, t.name)}
                            className="btn btn-outline-teal w-100 text-start p-3 rounded transition-smooth hover-copper d-flex justify-content-between align-items-center border-copper border-opacity-30"
                            style={{
                              backgroundColor: booking.treatmentId === t.id ? "rgba(47, 109, 115, 0.05)" : "transparent",
                              borderColor: booking.treatmentId === t.id ? "var(--primary-teal)" : "rgba(200, 155, 123, 0.3)"
                            }}
                          >
                            <div>
                              <strong className="d-block text-teal" style={{ fontSize: "0.95rem" }}>{t.name}</strong>
                              <span className="small opacity-75 text-muted" style={{ fontSize: "0.75rem" }}>{t.tagline}</span>
                            </div>
                            <span className="fs-5 text-copper"><i className="bi bi-chevron-right"></i></span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Choose Dentist */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="h3 mb-2 text-teal">Select Specialist</h3>
                    <p className="small opacity-80 mb-4">Select the doctor you would like to design your smile.</p>
                    <div className="row g-3">
                      {specialists.map((doc) => (
                        <div className="col-md-6" key={doc.id}>
                          <button
                            onClick={() => handleSelectDentist(doc.id, doc.name)}
                            className="btn btn-outline-teal w-100 text-start p-3 rounded transition-smooth d-flex align-items-center gap-3 border-copper border-opacity-30"
                            style={{
                              backgroundColor: booking.dentistId === doc.id ? "rgba(47, 109, 115, 0.05)" : "transparent",
                              borderColor: booking.dentistId === doc.id ? "var(--primary-teal)" : "rgba(200, 155, 123, 0.3)"
                            }}
                          >
                            <img
                              src={doc.image}
                              alt={doc.name}
                              className="rounded-circle object-fit-cover"
                              style={{ width: "50px", height: "50px", border: "2px solid var(--accent-copper)" }}
                            />
                            <div>
                              <strong className="d-block text-teal" style={{ fontSize: "0.95rem" }}>{doc.name}</strong>
                              <span className="small opacity-85 text-muted" style={{ fontSize: "0.75rem" }}>{doc.specialization}</span>
                            </div>
                          </button>
                        </div>
                      ))}
                    </div>
                    <button onClick={handleBack} className="btn btn-sm btn-luxury-secondary mt-4">
                      Back
                    </button>
                  </motion.div>
                )}

                {/* STEP 3: Choose Date & Time */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="h3 mb-2 text-teal">Select Schedule</h3>
                    <p className="small opacity-80 mb-4">Choose your preferred date and convenient clinical hour.</p>

                    {/* Date Grid */}
                    <h5 className="fs-6 text-copper mb-2 uppercase-tracking">Available Dates</h5>
                    <div className="row g-2 mb-4">
                      {availableDays.map((d) => (
                        <div className="col-4 col-sm" key={d.raw}>
                          <button
                            onClick={() => setBooking(prev => ({ ...prev, date: d.raw }))}
                            className={`btn w-100 py-2 border rounded font-sans-body text-center ${
                              booking.date === d.raw ? "bg-teal text-white border-teal" : "bg-transparent text-teal border-copper border-opacity-30"
                            }`}
                          >
                            <span className="small d-block text-uppercase" style={{ fontSize: "0.7rem" }}>{d.dayName}</span>
                            <span className="fs-5 fw-bold d-block my-1">{d.dayNum}</span>
                            <span className="small d-block text-uppercase" style={{ fontSize: "0.65rem" }}>{d.monthName}</span>
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Time Slot Grid */}
                    {booking.date && (
                      <>
                        <h5 className="fs-6 text-copper mb-2 uppercase-tracking">Available Hours</h5>
                        <div className="row g-2 mb-4">
                          {timeSlots.map((slot) => (
                            <div className="col-4" key={slot}>
                              <button
                                onClick={() => handleSelectDateTime(booking.date, slot)}
                                className={`btn w-100 py-2 border rounded font-sans-body small ${
                                  booking.timeSlot === slot ? "bg-teal text-white border-teal" : "bg-transparent text-teal border-copper border-opacity-30"
                                }`}
                              >
                                {slot}
                              </button>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    <button onClick={handleBack} className="btn btn-sm btn-luxury-secondary mt-2">
                      Back
                    </button>
                  </motion.div>
                )}

                {/* STEP 4: Patient Details */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="h3 mb-2 text-teal">Patient Details</h3>
                    <p className="small opacity-80 mb-4">Complete your contact parameters to anchor the reservation.</p>

                    <form onSubmit={handleFormSubmit}>
                      <div className="row g-3 mb-4">
                        <div className="col-md-6">
                          <label className="form-label font-sans-body small fw-medium mb-1">Full Name</label>
                          <input
                            type="text"
                            name="patientName"
                            className="form-control rounded p-2"
                            placeholder="Elizabeth Montgomery"
                            value={booking.patientName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label font-sans-body small fw-medium mb-1">Email Address</label>
                          <input
                            type="email"
                            name="patientEmail"
                            className="form-control rounded p-2"
                            placeholder="elizabeth@example.com"
                            value={booking.patientEmail}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="col-md-12">
                          <label className="form-label font-sans-body small fw-medium mb-1">Phone Number</label>
                          <input
                            type="tel"
                            name="patientPhone"
                            className="form-control rounded p-2"
                            placeholder="+1 (555) 0199"
                            value={booking.patientPhone}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="col-md-12">
                          <label className="form-label font-sans-body small fw-medium mb-1">Special Comfort Requests (Optional)</label>
                          <textarea
                            name="notes"
                            rows="3"
                            className="form-control rounded p-2"
                            placeholder="e.g. Sedation preference, soft acoustics, neck pillow cushion support..."
                            value={booking.notes}
                            onChange={handleInputChange}
                          ></textarea>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between">
                        <button type="button" onClick={handleBack} className="btn btn-luxury-secondary">
                          Back
                        </button>
                        <button type="submit" className="btn btn-luxury btn-luxury-primary">
                          Secure Appointment
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {/* STEP 5: Booking Confirmation */}
                {step === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <span className="fs-1 text-success"><i className="bi bi-check-circle-fill"></i></span>
                    <h2 className="display-6 mt-3 mb-2 text-teal">Appointment Confirmed</h2>
                    <p className="text-copper font-sans-body small fw-semibold tracking-widest mb-4">
                      BOOKING REFERENCE: #IVY-{Math.floor(100000 + Math.random() * 900000)}
                    </p>

                    <div className="p-4 rounded border bg-ivory text-start mb-4 max-width-500 mx-auto">
                      <div className="row g-2 font-sans-body text-teal">
                        <div className="col-4 small fw-semibold">Patient:</div>
                        <div className="col-8 small">{booking.patientName}</div>
                        
                        <div className="col-4 small fw-semibold">Treatment:</div>
                        <div className="col-8 small">{booking.treatmentName}</div>
                        
                        <div className="col-4 small fw-semibold">Specialist:</div>
                        <div className="col-8 small">{booking.dentistName}</div>
                        
                        <div className="col-4 small fw-semibold">Date & Time:</div>
                        <div className="col-8 small">{booking.date} at {booking.timeSlot}</div>
                      </div>
                    </div>

                    <p className="small opacity-80 mb-5">
                      A digital ticket card has been sent to your email with check-in instructions. We look forward to welcoming you into our wellness lounge.
                    </p>

                    <button
                      onClick={() => {
                        // Reset
                        setStep(1);
                        setBooking({
                          treatmentId: "",
                          treatmentName: "",
                          dentistId: "",
                          dentistName: "",
                          date: "",
                          timeSlot: "",
                          patientName: "",
                          patientEmail: "",
                          patientPhone: "",
                          notes: ""
                        });
                      }}
                      className="btn btn-luxury btn-luxury-primary"
                    >
                      Book Another Appointment
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
