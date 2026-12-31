import anime from "animejs";

export function animateDrawerReveal(element: HTMLElement | null): void {
  if (!element) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  anime.remove(element);
  anime({
    targets: element,
    opacity: [0, 1],
    translateY: [10, 0],
    duration: 240,
    easing: "easeOutQuad",
  });
}

export function animateStaggeredRows(container: HTMLElement | null, selector = ".constellation-row"): void {
  if (!container) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nodes = Array.from(container.querySelectorAll(selector)).slice(0, 24);
  if (nodes.length === 0) return;
  anime.remove(nodes);
  anime({
    targets: nodes,
    opacity: [0, 1],
    translateY: [6, 0],
    delay: anime.stagger(18),
    duration: 220,
    easing: "easeOutQuad",
  });
}
