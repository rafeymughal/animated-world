import gsap from "gsap";

export function createTimeline(options = {}) {
  return gsap.timeline(options);
}

export function toggleTimeline(timeline) {
  if (!timeline) return false;

  if (timeline.paused()) {
    timeline.play();
    return false;
  }

  timeline.pause();
  return true;
}

export function restartTimeline(timeline) {
  if (timeline) timeline.restart();
}
