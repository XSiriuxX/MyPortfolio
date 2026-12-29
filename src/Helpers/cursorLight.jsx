import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "./motion";

// Luz que sigue al cursor; también le pasa su posición a la tarjeta de proyecto que tiene debajo.
const CursorLight = () => {
  const ref = useRef();
  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) return undefined;

    const light = ref.current;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    const follow = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      light.style.transform = `translate(${current.x}px, ${current.y}px)`;
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5;
      frame = moving ? requestAnimationFrame(follow) : 0;
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        Object.assign(current, target);
        light.style.opacity = 1;
      }
      if (!frame) frame = requestAnimationFrame(follow);

      const card = e.target.closest?.(".work-card");
      if (card) {
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
        card.style.setProperty("--turn-y", `${(x / box.width - 0.5) * 9}deg`);
        card.style.setProperty("--turn-x", `${(0.5 - y / box.height) * 9}deg`);
      }
    };

    const onLeave = () => {
      visible = false;
      light.style.opacity = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return enabled ? <div ref={ref} className="cursor-light" aria-hidden="true" /> : null;
};

export default CursorLight;
