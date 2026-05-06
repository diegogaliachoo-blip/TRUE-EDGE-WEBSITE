import { useEffect, useRef } from "react";

const WireframeGlobe = ({ size = 180 }: { size?: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let angle = 0;
    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.42;

      // Gold-tinted glow
      const glow = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.3);
      glow.addColorStop(0, "rgba(180, 155, 80, 0.12)");
      glow.addColorStop(0.5, "rgba(140, 120, 60, 0.06)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      // Latitude lines
      const latCount = 8;
      for (let i = 0; i < latCount; i++) {
        const lat = ((i / (latCount - 1)) * Math.PI) - Math.PI / 2;
        const ry = r * Math.cos(lat);
        const yOff = r * Math.sin(lat);
        ctx.beginPath();
        ctx.ellipse(cx, cy - yOff, ry, ry * 0.3, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(190, 175, 130, 0.30)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Longitude lines (rotating)
      const lonCount = 10;
      for (let i = 0; i < lonCount; i++) {
        const lon = (i / lonCount) * Math.PI + angle;
        ctx.beginPath();
        const segments = 60;
        for (let j = 0; j <= segments; j++) {
          const lat = (j / segments) * Math.PI - Math.PI / 2;
          const x = cx + r * Math.cos(lat) * Math.sin(lon);
          const y = cy - r * Math.sin(lat);
          const z = Math.cos(lat) * Math.cos(lon);
          const alpha = z > -0.1 ? 0.28 + z * 0.20 : 0.04;
          ctx.strokeStyle = `rgba(190, 175, 130, ${alpha})`;
          ctx.lineWidth = 0.7;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Outer circle
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(190, 175, 130, 0.38)";
      ctx.lineWidth = 0.9;
      ctx.stroke();

      angle += 0.004;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className="mx-auto"
    />
  );
};

export default WireframeGlobe;
