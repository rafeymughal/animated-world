import { useRef, useState, useCallback } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ThreeScene from "./ThreeScene";
import "./Hero3D.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Hero3D() {
  const heroRef = useRef(null);

  // Store the Three.js objects
  const [sceneObjects, setSceneObjects] = useState(null);
  const scrollProgressRef = useRef(0);

  // Receive objects from ThreeScene
  const handleSceneReady = useCallback((objects) => {
    setSceneObjects(objects);
  }, []);

  // ==================================
  // 1. HERO TEXT ANIMATION
  // ==================================

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-label", {
        y: 25,
        opacity: 0,
        duration: 0.8,
      });

      tl.from(
        ".hero-heading span",
        {
          y: 100,
          opacity: 0,
          rotateX: -35,
          stagger: 0.18,
          duration: 1,
        },
        "-=0.35"
      );

      tl.from(
        ".hero-description",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.4"
      );

      tl.from(
        ".hero-buttons",
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.4"
      );
    },
    {
      scope: heroRef,
    }
  );

  // ==================================
  // 2. GSAP THREE.JS OBJECT ENTRANCE
  // ==================================

  useGSAP(
    () => {
      if (!sceneObjects) return;

      const {
        sphere,
        torus,
        cone,
        finishEntrance,
      } = sceneObjects;

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        onComplete: finishEntrance,
      });

      // PURPLE SPHERE
      tl.fromTo(
        sphere.position,
        {
          x: -4,
          y: -1.5,
          z: -1,
        },
        {
          x: -1.15,
          y: 0,
          z: 0.5,
          duration: 1.8,
          ease: "back.out(1.4)",
        },
        0
      );

      tl.fromTo(
        sphere.scale,
        {
          x: 0.05,
          y: 0.05,
          z: 0.05,
        },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.6,
          ease: "elastic.out(1, 0.65)",
        },
        0
      );

      tl.fromTo(
        sphere.rotation,
        {
          y: -Math.PI * 2,
        },
        {
          y: 0,
          duration: 1.8,
          ease: "power3.out",
        },
        0
      );

      // PINK TORUS
      tl.fromTo(
        torus.position,
        {
          x: 0.55,
          y: -3,
          z: -1,
        },
        {
          x: 0.55,
          y: 0,
          z: 0,
          duration: 1.6,
          ease: "power3.out",
        },
        0.2
      );

      tl.fromTo(
        torus.scale,
        {
          x: 0.05,
          y: 0.05,
          z: 0.05,
        },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.5,
          ease: "back.out(2)",
        },
        0.2
      );

      tl.fromTo(
        torus.rotation,
        {
          z: -Math.PI * 2,
          x: Math.PI,
        },
        {
          z: 0,
          x: 0,
          duration: 1.8,
          ease: "power3.out",
        },
        0.2
      );

      // CYAN CONE
      tl.fromTo(
        cone.position,
        {
          x: 4,
          y: -1,
          z: -2,
        },
        {
          x: 1.8,
          y: 0,
          z: -0.5,
          duration: 1.7,
          ease: "power3.out",
        },
        0.45
      );

      tl.fromTo(
        cone.scale,
        {
          x: 0.05,
          y: 0.05,
          z: 0.05,
        },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.5,
          ease: "back.out(1.8)",
        },
        0.45
      );

      tl.fromTo(
        cone.rotation,
        {
          y: Math.PI * 1.5,
        },
        {
          y: 0,
          duration: 1.7,
          ease: "power3.out",
        },
        0.45
      );
    },
    {
      scope: heroRef,
      dependencies: [sceneObjects],
      revertOnUpdate: true,
    }
  );

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "+=1200",
        scrub: 1,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section className="hero3d" ref={heroRef}>
      {/* THREE.JS BACKGROUND */}
      <div className="hero-3d-background">
        <ThreeScene
          onSceneReady={handleSceneReady}
          scrollProgressRef={scrollProgressRef}
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="hero-overlay"></div>

      {/* NAVBAR */}
      <nav className="hero-navbar">
        <a href="#home" className="hero-logo">
          CDW<span>.</span>
        </a>

        <div className="hero-nav-links">
          <a href="#home">Home</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk <span>↗</span>
        </a>
      </nav>

      {/* HERO CONTENT */}
      <div className="hero-content">
        <div className="hero-label">
          <span className="hero-dot"></span>
          CREATIVE DEVELOPMENT STUDIO
        </div>

        <h1 className="hero-heading">
          <span>CREATIVE</span>
          <span className="gradient-text">DIGITAL</span>
          <span>WORLD.</span>
        </h1>

        <p className="hero-description">
          We create immersive digital experiences
          through creative design, powerful animation
          and modern technology.
        </p>

        <div className="hero-buttons">
          <a href="#work" className="primary-btn">
            Explore Projects <span>↗</span>
          </a>

          <a href="#about" className="secondary-btn">
            Discover More
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero3D;
