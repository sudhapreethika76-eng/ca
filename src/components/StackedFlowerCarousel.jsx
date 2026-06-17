import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../assets/style/style.css";

// 1. Flower data deck (Vibrant botanical color palette)
const FLOWERS = [
  {
    id: "rose",
    name: "Rose",
    tag: "Symbol of love and quiet courage",
    accent: "#d63a7a",
    img: "https://cdn.pixabay.com/photo/2015/03/27/21/18/rose-695215_1280.jpg",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    tag: "Turns to face the sun, field of gold",
    accent: "#e3a23a",
    img: "https://cdn.pixabay.com/photo/2019/12/21/16/03/sunflower-4710731_1280.jpg",
  },
  {
    id: "tulip",
    name: "Tulip",
    tag: "Spring's brief and perfect bell",
    accent: "#e2574c",
    img: "https://cdn.pixabay.com/photo/2019/01/30/22/18/red-tulip-3965548_1280.jpg",
  },
  {
    id: "orchid",
    name: "Orchid",
    tag: "Patience, rewarded in petals",
    accent: "#a87ed6",
    img: "https://cdn.pixabay.com/photo/2013/12/24/19/58/orchid-233425_1280.jpg",
  },
  {
    id: "lotus",
    name: "Lotus",
    tag: "Rises clean out of the mud",
    accent: "#e07aa8",
    img: "https://cdn.pixabay.com/photo/2021/03/03/18/06/lotus-6065862_1280.jpg",
  },
  {
    id: "daisy",
    name: "Daisy",
    tag: "Simplicity, stitched in white",
    accent: "#c9a832",
    img: "https://cdn.pixabay.com/photo/2019/07/20/00/28/daisy-4349875_1280.jpg",
  },
];

export default function StackedFlowerCarousel() {
  const [active, setActive] = useState(0);
  const total = FLOWERS.length;

  // Functions to switch active slide
  const goNext = () => setActive((active + 1) % total);
  const goPrev = () => setActive((active - 1 + total) % total);

  // Keyboard navigation (runs on active state updates to ensure latest closures)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="fc-wrap">
      {/* 2. Header */}
      <header className="fc-header">
        <h1 className="fc-title">A Hand of Flowers</h1>
      </header>

      {/* 3. Card Stack Stage */}
      <div className="fc-stage">
        {FLOWERS.map((flower, i) => {
          // Calculate card stack position: 0 = front, 1 = next card behind, etc.
          const pos = (i - active + total) % total;
          const isFront = pos === 0;
          const sign = pos % 2 === 0 ? 1 : -1;

          return (
            <button
              key={flower.id}
              className="fc-card"
              onClick={() => setActive(i)}
              style={{
                "--tx": `${sign * pos * 15}px`,
                "--ty": `${pos * 18}px`,
                "--rot": `${sign * pos * 4.5}deg`,
                "--scale": Math.max(1 - pos * 0.065, 0.7),
                "--bright": Math.max(1 - pos * 0.06, 0.65),
                "--delay": `${pos * 40}ms`,
                "--accent": flower.accent,
                zIndex: total - pos,
              }}
              aria-current={isFront ? "true" : undefined}
            >
              <img src={flower.img} alt={flower.name} className="fc-img" />
              <span className="fc-card-name">{flower.name}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Navigation Controls */}
      <nav className="fc-controls">
        <button className="fc-arrow" onClick={goPrev} aria-label="Previous">
          <ChevronLeft size={18} strokeWidth={2.5} />
        </button>

        <div className="fc-dots">
          {FLOWERS.map((flower, i) => (
            <button
              key={flower.id}
              className={`fc-dot ${i === active ? "fc-dot--active" : ""}`}
              style={{ "--accent": flower.accent }}
              onClick={() => setActive(i)}
              aria-label={`Go to ${flower.name}`}
            />
          ))}
        </div>

        <button className="fc-arrow" onClick={goNext} aria-label="Next">
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      </nav>

      {/* 5. Caption text */}
      <p className="fc-caption" key={active}>
        <span className="fc-caption-name" style={{ color: FLOWERS[active].accent }}>
          {FLOWERS[active].name}
        </span>
        {" — "}
        {FLOWERS[active].tag}
      </p>
    </div>
  );
}
