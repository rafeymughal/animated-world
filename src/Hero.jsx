
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Hero.css";

gsap.registerPlugin(useGSAP);

function Hero() {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(".navbar", {
      y: -80,
      opacity: 0,
      duration: 1
    })
    .from(".hero-tag", {
      y: 30,
      opacity: 0,
      duration: 0.7
    })
    .from(".hero-title", {
      y: 120,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out"
    }, "-=0.3")
    .from(".hero-description", {
      y: 30,
      opacity: 0,
      duration: 0.8
    }, "-=0.5")
    .from(".hero-button", {
      scale: 0,
      opacity: 0,
      duration: 0.7,
      ease: "back.out(1.7)"
    }, "-=0.3");

  }, { scope: container });

  return (
    <section className="hero" ref={container}>

      <nav className="navbar">
        <h2>STUDIO.</h2>
        <p>CREATIVE DIGITAL EXPERIENCE</p>
      </nav>

      <div className="hero-content">
        <p className="hero-tag">
          DESIGN • CREATE • INSPIRE
        </p>

        <h1 className="hero-title">
          MAKE IT
          <br />
          <span>UNFORGETTABLE.</span>
        </h1>

        <p className="hero-description">
          We create digital experiences that
          turn ordinary ideas into extraordinary
          visual stories.
        </p>

        <button className="hero-button">
          DISCOVER MORE →
        </button>
      </div>

    </section>
  );
}

export default Hero;
