
import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./TextAnimation.css";

gsap.registerPlugin(
  SplitText,
  ScrollTrigger,
  useGSAP
);

function TextAnimation() {
  const container = useRef(null);

  useGSAP(() => {

    const split = SplitText.create(".split-heading", {
      type: "chars, words",
      mask: "chars"
    });

    gsap.from(split.chars, {
      y: 100,
      opacity: 0,
      rotateX: -90,
      stagger: 0.04,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".split-heading",
        start: "top 80%"
      }
    });

    gsap.from(".split-subtitle", {
      y: 40,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      scrollTrigger: {
        trigger: ".split-heading",
        start: "top 80%"
      }
    });

    return () => split.revert();

  }, { scope: container });

  return (
    <section
      className="text-animation"
      ref={container}
    >
      <p className="text-label">
        THE ART OF MOVEMENT
      </p>

      <h1 className="split-heading">
        MAKE EVERY
        <br />
        MOMENT
        <br />
        MATTER.
      </h1>

      <p className="split-subtitle">
        Great design is not just seen.
        It is experienced.
      </p>
    </section>
  );
}

export default TextAnimation;

