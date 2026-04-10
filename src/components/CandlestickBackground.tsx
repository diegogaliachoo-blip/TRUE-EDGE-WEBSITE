import { useEffect, useRef } from "react";

interface GoldLine {
  points: { x: number; y: number }[];
  speed: number;
  opacity: number;
  phase: number;
  amplitude: number;
  frequency: number;
  yBase: number;
}

const CandlestickBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create flowing gold lines
    const lineCount = 12;
    const lines: GoldLine[] = [];

    for (let i = 0; i < lineCount; i++) {
      lines.push({
        points: [],
        speed: 0.3 + Math.random() * 0.6,
        opacity: 0.08 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2,
        amplitude: 30 + Math.random() * 80,
        frequency: 0.002 + Math.random() * 0.004,
        yBase: (canvas.height / (lineCount + 1)) * (i + 1) + (Math.random() - 0.5) * 60,
      });
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.008;

      lines.forEach((line) => {
        // Update yBase on resize
        const segmentCount = 120;

        ctx.beginPath();
        for (let i = 0; i <= segmentCount; i++) {
          const x = (canvas.width / segmentCount) * i;
          const y =
            line.yBase +
            Math.sin(x * line.frequency + time * line.speed + line.phase) * line.amplitude +
            Math.sin(x * line.frequency * 2.3 + time * line.speed * 0.7) * (line.amplitude * 0.3);

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        // Gold gradient along the line
        const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
        grad.addColorStop(0, `rgba(179, 146, 87, 0)`);
        grad.addColorStop(0.2, `rgba(179, 146, 87, ${line.opacity})`);
        grad.addColorStop(0.5, `rgba(200, 170, 110, ${line.opacity * 1.2})`);
        grad.addColorStop(0.8, `rgba(179, 146, 87, ${line.opacity})`);
        grad.addColorStop(1, `rgba(179, 146, 87, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Add a few floating gold particles
      for (let i = 0; i < 20; i++) {
        const px = (Math.sin(time * 0.5 + i * 1.7) * 0.5 + 0.5) * canvas.width;
        const py = (Math.cos(time * 0.3 + i * 2.1) * 0.5 + 0.5) * canvas.height;
        const size = 1 + Math.sin(time + i) * 0.5;
        const alpha = 0.1 + Math.sin(time * 2 + i * 0.8) * 0.08;

        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(179, 146, 87, ${alpha})`;
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70"
    />
  );
};

export default CandlestickBackground;
