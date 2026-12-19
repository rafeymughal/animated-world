
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./HorizontalSection.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function HorizontalSection() {
  const container = useRef(null);

  useGSAP(() => {
    const track = container.current.querySelector(".horizontal-track");

    const getDistance = () =>
      track.scrollWidth - container.current.clientWidth;

    gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: () => `+=${getDistance()}`,
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true
      }
    });

    gsap.to(".horizontal-heading", {
      y: -60,
      opacity: 0.4,
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: () => `+=${getDistance()}`,
        scrub: 1
      }
    });

  }, { scope: container });

  return (
    <section className="horizontal-section" ref={container}>

      <div className="horizontal-heading">
        <p>EXPLORE OUR WORK</p>
        <h1>BEYOND THE<br />ORDINARY.</h1>
      </div>

      <div className="horizontal-track">

        <div className="horizontal-card card-a">
          <span>01 / DESIGN</span>
          <h2>CREATE<br />SOMETHING<br />NEW.</h2>
        </div>

        <div className="horizontal-card card-b">
          <span>02 / MOTION</span>
          <h2>MAKE<br />IT MOVE.</h2>
        </div>

        <div className="horizontal-card card-c">
          <span>03 / DIGITAL</span>
          <h2>BUILD<br />THE FUTURE.</h2>
        </div>

        <div className="horizontal-card card-d">
          <span>04 / VISION</span>
          <h2>THINK<br />BIGGER.</h2>
        </div>

      </div>

    </section>
  );
}

export default HorizontalSection;
