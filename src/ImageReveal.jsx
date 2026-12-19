
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./ImageReveal.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ImageReveal() {
  const container = useRef(null);

  useGSAP(() => {
    const frames = gsap.utils.toArray(".image-frame");

    gsap.from(frames, {
      clipPath: "inset(0 100% 0 0)",
      duration: 1.3,
      stagger: 0.3,
      ease: "power4.inOut",
      scrollTrigger: {
        trigger: ".gallery-grid",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.from(".gallery-image", {
      scale: 1.4,
      duration: 1.5,
      stagger: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".gallery-grid",
        start: "top 75%"
      }
    });

    gsap.from(".gallery-title", {
      y: 70,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: ".gallery-title",
        start: "top 85%"
      }
    });

  }, { scope: container });

  return (
    <section className="image-reveal" ref={container}>

      <div className="gallery-header">
        <p>VISUAL EXPERIENCES / 2026</p>

        <h1 className="gallery-title">
          BEYOND
          <br />
          THE FRAME.
        </h1>
      </div>

      <div className="gallery-grid">

        <div className="image-frame">
          <img
            className="gallery-image"
            src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200"
            alt="Night sky landscape"
          />
          <span>01 — THE UNIVERSE</span>
        </div>

        <div className="image-frame">
          <img
            className="gallery-image"
            src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200"
            alt="Ocean waves"
          />
          <span>02 — THE OCEAN</span>
        </div>

        <div className="image-frame">
          <img
            className="gallery-image"
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200"
            alt="Mountain landscape"
          />
          <span>03 — THE MOUNTAINS</span>
        </div>

      </div>

    </section>
  );
}

export default ImageReveal;
