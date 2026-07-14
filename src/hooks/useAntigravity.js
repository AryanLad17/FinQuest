import { useEffect, useRef } from "react";

export function useAntigravity(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const {
      amplitude = 20,      // max float distance px
      speed = 0.003,       // float speed
      rotateAmount = 5,    // tilt degrees
      delay = 0,           // stagger offset
    } = options;

    let frame;
    let start = null;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const t = (timestamp - start + delay * 1000) * speed;

      const y = Math.sin(t) * amplitude;
      const x = Math.sin(t * 0.7) * (amplitude * 0.3);
      const rotate = Math.sin(t * 0.5) * rotateAmount;

      el.style.transform = `translateY(${y}px) translateX(${x}px) rotate(${rotate}deg)`;
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [options.amplitude, options.speed, options.delay, options.rotateAmount]);

  return ref;
}
