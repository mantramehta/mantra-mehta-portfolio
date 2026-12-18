import { useEffect, useRef } from "react";

const SIZE = 560; // px diameter of the glow
const EASE = 0.14; // fraction of the remaining distance covered per frame

/**
 * A faint warm glow that trails the pointer, behind page content.
 *
 * - Desktop only: mounts its listeners only for a fine, hovering pointer.
 * - Off when the visitor prefers reduced motion (re-checked if that changes).
 * - The native cursor is untouched; the layer has pointer-events: none and sits
 *   under the content (z-0 beneath z-[1] main), so it never covers text or links.
 * - No React state: position lives in refs and is written straight to `transform`.
 *   The animation loop runs only while the glow is catching up, then stops.
 */
export function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    let frame = 0;
    let visible = false;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };

    const place = () => {
      el.style.transform = `translate3d(${pos.x - SIZE / 2}px, ${pos.y - SIZE / 2}px, 0)`;
    };

    const tick = () => {
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      pos.x += dx * EASE;
      pos.y += dy * EASE;
      place();
      frame = Math.abs(dx) + Math.abs(dy) > 0.5 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        // Appear where the pointer is instead of sliding in from a corner.
        pos.x = target.x;
        pos.y = target.y;
        place();
        el.style.opacity = "1";
        visible = true;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const hide = () => {
      el.style.opacity = "0";
      visible = false;
    };

    const onLeave = (e: PointerEvent) => {
      if (!e.relatedTarget) hide();
    };

    const start = () => {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onLeave, { passive: true });
      window.addEventListener("blur", hide);
    };
    const stop = () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
      window.removeEventListener("blur", hide);
      cancelAnimationFrame(frame);
      frame = 0;
      hide();
    };

    const sync = () => (query.matches ? start() : stop());
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={ref}
        className="absolute top-0 left-0 rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          width: SIZE,
          height: SIZE,
          background: "radial-gradient(closest-side, rgb(169 135 79 / 0.13), rgb(169 135 79 / 0.05) 55%, transparent)",
        }}
      />
    </div>
  );
}
