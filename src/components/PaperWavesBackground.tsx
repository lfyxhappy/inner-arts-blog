import { useEffect, useRef } from "react";

const layers = [
  { color: "#030014", offset: 1.0 },
  { color: "#11052c", offset: 0.35 },
  { color: "#220b4a", offset: 0.15 },
  { color: "#17204f", offset: -0.05 },
  { color: "#0e2b47", offset: -0.25 },
  { color: "#060f1c", offset: -0.45 },
];

export default function PaperWavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let time = 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = () => {
      if (!prefersReducedMotion) {
        time += 0.005;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;
      const diagonal = Math.sqrt(width * width + height * height);
      const startX = -diagonal;
      const endX = diagonal;
      const startY = -diagonal;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(-Math.PI / 4);

      ctx.fillStyle = layers[0].color;
      ctx.fillRect(startX, startY, diagonal * 2, diagonal * 2);

      ctx.shadowColor = "rgba(2, 0, 10, 0.9)";
      ctx.shadowBlur = 70;
      ctx.shadowOffsetY = 20;

      for (let i = 1; i < layers.length; i += 1) {
        const layer = layers[i];
        const baseY = diagonal * layer.offset;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, startY);
        ctx.lineTo(endX, baseY);

        for (let x = endX; x >= startX; x -= 40) {
          const wave1 = Math.sin(x * 0.001 + time * 1.1 + i * 1.5) * 90;
          const wave2 = Math.sin(x * 0.002 + time * 0.6 - i * 0.5) * 60;
          const wave3 = Math.sin(x * 0.0005 - time * 0.4 + i) * 150;

          ctx.lineTo(x, baseY + wave1 + wave2 + wave3);
        }

        ctx.lineTo(startX, startY);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      />
    </>
  );
}
