
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

import ThreeScene from "./ThreeScene";
import "./ExploreSection.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function ExploreSection() {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1600",
          scrub: 1,
          pin: true,
          anticipatePin: 1,

          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      // Small label
      tl.from(".explore-label", {
        opacity: 0,
        y: 30,
        duration: 0.5,
      });

      // Main heading
      tl.from(
        ".explore-heading",
        {
          opacity: 0,
          y: 100,
          scale: 0.85,
          duration: 1,
        },
        "-=0.2"
      );

      // Description
      tl.from(
        ".explore-description",
        {
          opacity: 0,
          y: 40,
          duration: 0.7,
        },
        "-=0.3"
      );

      // Bottom information
      tl.from(
        ".explore-footer",
        {
          opacity: 0,
          y: 30,
          duration: 0.7,
        },
        "-=0.2"
      );

      // Cinematic exit
      tl.to(
        ".explore-content",
        {
          opacity: 0,
          y: -70,
          duration: 0.8,
        },
        "+=0.5"
      );
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section className="explore-section" ref={sectionRef}>

      {/* 3D BACKGROUND */}
      <div className="explore-3d-background">
        <ThreeScene
          scrollProgressRef={scrollProgressRef}
        />
      </div>

      {/* OVERLAY */}
      <div className="explore-overlay"></div>

      {/* CONTENT */}
      <div className="explore-content">

        <div className="explore-label">
          <span className="explore-dot"></span>
          BEYOND THE ORDINARY
        </div>

        <h2 className="explore-heading">
          EXPLORE
          <span> THE FUTURE.</span>
        </h2>

        <p className="explore-description">
          Where imagination meets technology.
          Discover a new dimension of digital
          creativity and immersive experiences.
        </p>

        <div className="explore-footer">
          <span>SCROLL TO EXPERIENCE</span>
          <span className="explore-arrow">↓</span>
          <span>01 — 03</span>
        </div>

      </div>

    </section>
  );
}

export default ExploreSection;
