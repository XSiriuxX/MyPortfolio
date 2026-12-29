import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "./motion";

const CountUp = ({ value }) => {
  const ref = useRef();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const time = Math.min(Math.max((now - start) / 1500, 0), 1);
        setProgress(1 - (1 - time) ** 3);
        if (time < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <strong ref={ref}>
      <span className="visually-hidden">{value}</span>
      <span className="count" aria-hidden="true">
        {value.replace(/\d+/g, (number) => Math.round(number * progress))}
      </span>
    </strong>
  );
};

export default CountUp;
