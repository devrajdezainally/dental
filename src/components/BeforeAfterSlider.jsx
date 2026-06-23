import React, { useState, useRef, useEffect } from "react";

export default function BeforeAfterSlider({ beforeImg, afterImg, height = "400px" }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="before-after-container"
      style={{ height, position: "relative" }}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* Before Image */}
      <img
        src={beforeImg}
        alt="Before Treatment"
        className="before-image w-100 h-100 object-fit-cover"
      />
      <div
        className="position-absolute bg-teal text-white px-3 py-1 font-sans-body rounded"
        style={{ top: "15px", left: "15px", fontSize: "0.8rem", letterSpacing: "1px", zIndex: 5 }}
      >
        BEFORE
      </div>

      {/* After Image (clipped) */}
      <div
        className="after-image"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
        }}
      >
        <img
          src={afterImg}
          alt="After Treatment"
          className="w-100 h-100 object-fit-cover"
        />
        <div
          className="position-absolute bg-copper text-white px-3 py-1 font-sans-body rounded"
          style={{ top: "15px", right: "15px", fontSize: "0.8rem", letterSpacing: "1px", zIndex: 5 }}
        >
          AFTER
        </div>
      </div>

      {/* Slider Bar & Handle */}
      <div
        className="slider-handle"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        <div className="slider-button">
          <i className="bi bi-arrows-expand" style={{ transform: "rotate(90deg)" }}></i>
        </div>
      </div>
    </div>
  );
}
