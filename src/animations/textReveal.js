export function addTextReveal(timeline, targets) {
  timeline.from(
    targets,
    {
      y: 36,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
    },
    0.3
  );
}
