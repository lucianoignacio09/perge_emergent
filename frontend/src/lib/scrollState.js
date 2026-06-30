// Shared, mutable state read inside the R3F render loop (no React re-renders).
export const scrollState = {
  journeyProgress: 0, // 0..1 over the journey section
  stage: 0, // 0..7 active stage index
  mouseX: 0, // -1..1
  mouseY: 0, // -1..1
};

let initialized = false;
export function initPointerTracking() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      scrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );
}
