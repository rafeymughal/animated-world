export function add3DEntrance(timeline, target) {
  timeline.from(
    target,
    {
      scale: 0.94,
      autoAlpha: 0,
      duration: 1.1,
      ease: "power2.out",
    },
    0
  );
}
