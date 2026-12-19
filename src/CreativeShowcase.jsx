
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

import "./CreativeShowcase.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function CreativeShowcase() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      // Heading reveal
      gsap.from(".showcase-heading span", {
        y: 120,
        opacity: 0,
        rotateX: -35,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out",

        scrollTrigger: {
          trigger: ".showcase-heading",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Description reveal
      gsap.from(".showcase-description", {
        y: 50,
        opacity: 0,
        duration: 1,

        scrollTrigger: {
          trigger: ".showcase-description",
          start: "top 85%",
        },
      });

      // Image mask reveal
      gsap.fromTo(
        ".showcase-image",
        {
          clipPath: "inset(0 100% 0 0)",
          scale: 1.2,
        },
        {
          clipPath: "inset(0 0% 0 0)",
          scale: 1,
          duration: 1.5,
          ease: "power4.inOut",

          scrollTrigger: {
            trigger: ".showcase-image-wrapper",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Image information
      gsap.from(".showcase-info", {
        y: 40,
        opacity: 0,
        duration: 0.9,

        scrollTrigger: {
          trigger: ".showcase-info",
          start: "top 90%",
        },
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section className="creative-showcase" ref={sectionRef}>

      <div className="showcase-top">
        <span>SELECTED WORK / 2026</span>
        <span>CREATIVE DIGITAL STUDIO</span>
      </div>

      <div className="showcase-heading-wrapper">

        <h2 className="showcase-heading">
          <span>DESIGN.</span>
          <span>CREATE.</span>
          <span className="showcase-gradient">INSPIRE.</span>
        </h2>

      </div>

      <p className="showcase-description">
        We transform bold ideas into unforgettable
        digital experiences. Combining design,
        technology and imagination.
      </p>

      <div className="showcase-image-wrapper">

        <img
          className="showcase-image"
          src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1800&q=85"
          alt="Abstract futuristic digital artwork"
        />

        <div className="showcase-image-overlay">
          <span>01 / CREATIVE EXPERIENCE</span>
          <span>EXPLORE ↗</span>
        </div>

      </div>

      <div className="showcase-info">

        <div>
          <span className="showcase-small-label">
            OUR PHILOSOPHY
          </span>

          <h3>
            Creativity has
            <br />
            no boundaries.
          </h3>
        </div>

        <p>
          Every pixel has a purpose. Every animation
          tells a story. Every interaction creates
          a memorable experience.
        </p>

      </div>

    </section>
  );
}

export default CreativeShowcase;
