import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useParallax() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const layers = el.querySelectorAll("[data-depth]");

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;   // -0.5 to 0.5
      const dy = (e.clientY - cy) / rect.height;

      layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth) || 1;
        gsap.to(layer, {
          x: dx * depth * 40,
          y: dy * depth * 40,
          rotateY: dx * depth * 8,
          rotateX: -dy * depth * 8,
          duration: 0.8,
          ease: "power2.out",
        });
      });
    };

    const onLeave = () => {
      layers.forEach((layer) => {
        gsap.to(layer, { x: 0, y: 0, rotateY: 0, rotateX: 0, duration: 1.2 });
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return containerRef;
}
