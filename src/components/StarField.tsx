import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; s: number; d: number };

export function StarField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: Star[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = window.innerWidth < 640 ? 70 : 140;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.5 + 0.15,
        s: Math.random() * 0.06 + 0.01,
        d: Math.random() * 0.6 + 0.4,
      }));
    };

    const onMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 18,
        y: (e.clientY / window.innerHeight - 0.5) * 18,
      };
    };

    let t = 0;
    const draw = () => {
      t += 0.01;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const st of stars) {
        st.y -= st.s;
        if (st.y < -2) st.y = window.innerHeight + 2;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 2 + st.x);
        ctx.beginPath();
        ctx.arc(
          st.x + mouse.current.x * st.d,
          st.y + mouse.current.y * st.d,
          st.r,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = `rgba(245, 239, 230, ${st.a * twinkle * 0.6})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 opacity-70 ${className}`}
    />
  );
}
