export function addButtonEntrance(timeline, target) {
  timeline.from(
    target,
    {
      y: 18,
      scale: 0.92,
      autoAlpha: 0,
      duration: 0.65,
      ease: "back.out(1.7)",
    },
    "-=0.25"
  );
}
