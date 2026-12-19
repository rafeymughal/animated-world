import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./InteractiveSection.css";

gsap.registerPlugin(useGSAP);

function InteractiveSection() {
  const section = useRef(null);
  const cursor = useRef(null);
  const magnetic = useRef(null);

  const moveCursor = useRef(null);
  const moveButtonX = useRef(null);
  const moveButtonY = useRef(null);

  useGSAP(() => {
    gsap.set(cursor.current, {
      xPercent: -50,
      yPercent: -50,
      scale: 0
    });

    moveCursor.current = gsap.quickTo(cursor.current, "x", {
      duration: 0.35,
      ease: "power3"
    });

    const cursorY = gsap.quickTo(cursor.current, "y", {
      duration: 0.35,
      ease: "power3"
    });

    moveCursor.current.y = cursorY;

    moveButtonX.current = gsap.quickTo(
      magnetic.current, "x",
      { duration: 0.5, ease: "power3.out" }
    );

    moveButtonY.current = gsap.quickTo(
      magnetic.current, "y",
      { duration: 0.5, ease: "power3.out" }
    );

    gsap.from(".interactive-heading", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: section.current,
        start: "top 75%"
      }
    });

    gsap.from(".interactive-card", {
      y: 80,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".interactive-grid",
        start: "top 80%"
      }
    });

  }, { scope: section });

  const handleMove = (event) => {
    if (!moveCursor.current) return;

    moveCursor.current(event.clientX);
    moveCursor.current.y(event.clientY);

    const rect = magnetic.current.getBoundingClientRect();

    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);

    moveButtonX.current(x * 0.25);
    moveButtonY.current(y * 0.25);
  };

  const handleLeave = () => {
    if (!moveCursor.current) return;

    moveButtonX.current(0);
    moveButtonY.current(0);

    gsap.to(cursor.current, {
      opacity: 0,
      scale: 0,
      duration: 0.3
    });
  };

  const handleCardEnter = (event) => {
    const image = event.currentTarget.querySelector("img");

    gsap.to(image, {
      scale: 1.12,
      duration: 0.7,
      ease: "power3.out"
    });
  };

  const handleCardLeave = (event) => {
    const image = event.currentTarget.querySelector("img");

    gsap.to(image, {
      scale: 1,
      duration: 0.7,
      ease: "power3.out"
    });
  };

  return (
    <section
      className="interactive-section"
      ref={section}
      onPointerMove={handleMove}
      onPointerEnter={() => {
        gsap.to(cursor.current, {
          opacity: 1,
          duration: 0.3
        });
      }}
      onPointerLeave={handleLeave}
    >

      <div className="custom-cursor" ref={cursor}>
        <span>VIEW</span>
      </div>

      <div className="interactive-header">

        <p>INTERACTION LAB / 2026</p>

        <h1 className="interactive-heading">
          FEEL THE
          <br />
          <span>INTERACTION.</span>
        </h1>

        <p className="interactive-description">
          Digital experiences should not just
          look beautiful. They should feel alive.
        </p>

        <div className="magnetic-wrapper">
          <button
            className="magnetic-button"
            ref={magnetic}
            onPointerEnter={() => {
              gsap.to(cursor.current, {
                scale: 1.5,
                duration: 0.3
              });
            }}
            onPointerLeave={() => {
              gsap.to(cursor.current, {
                scale: 1,
                duration: 0.3
              });
            }}
          >
            EXPLORE EXPERIENCE ↗
          </button>
        </div>

      </div>

      <div className="interactive-grid">

        <div
          className="interactive-card"
          onPointerEnter={handleCardEnter}
          onPointerLeave={handleCardLeave}
        >
          <img
            src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900"
            alt="Night sky"
          />
          <div className="card-overlay">
            <span>01 / EXPLORE</span>
            <h2>DISCOVER.</h2>
          </div>
        </div>

        <div
          className="interactive-card"
          onPointerEnter={handleCardEnter}
          onPointerLeave={handleCardLeave}
        >
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
            alt="Mountain landscape"
          />
          <div className="card-overlay">
            <span>02 / IMAGINE</span>
            <h2>CREATE.</h2>
          </div>
        </div>

      </div>

    </section>
  );
}

export default InteractiveSection;
