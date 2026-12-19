
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./ScrollSection.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ScrollSection() {
  const container = useRef(null);

  useGSAP(() => {

    gsap.from(".reveal-title", {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".reveal-title",
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.from(".reveal-card", {
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.25,

      scrollTrigger: {
        trigger: ".cards-container",
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

  }, { scope: container });

  return (
    <section className="scroll-section" ref={container}>

      <div className="scroll-heading">
        <p>OUR CREATIVE WORLD</p>

        <h1 className="reveal-title">
          SCROLL TO
          <br />
          <span>DISCOVER.</span>
        </h1>
      </div>

      <div className="cards-container">

        <div className="reveal-card card-one">
          <span>01</span>
          <h2>CREATIVITY</h2>
          <p>Ideas become experiences.</p>
        </div>

        <div className="reveal-card card-two">
          <span>02</span>
          <h2>MOTION</h2>
          <p>Movement creates emotion.</p>
        </div>

        <div className="reveal-card card-three">
          <span>03</span>
          <h2>INNOVATION</h2>
          <p>Think beyond boundaries.</p>
        </div>

      </div>

    </section>
  );
}

export default ScrollSection;
