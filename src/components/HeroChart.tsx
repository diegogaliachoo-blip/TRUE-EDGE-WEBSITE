import { useEffect, useRef } from "react";

function generatePriceSeries(n: number): number[] {
  const pts: number[] = [0.5];
  let trend = 0;
  for (let i = 1; i < n; i++) {
    if (Math.random() < 0.07) trend = (Math.random() - 0.5) * 0.15;
    const noise = (Math.random() - 0.5) * 0.025;
    pts.push(Math.max(0.05, Math.min(0.95, pts[i - 1] + trend + noise)));
  }
  return pts;
}

const HeroChart = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const totalPoints = 300;
    const visible = 90;
    const series1 = generatePriceSeries(totalPoints);
    const series2 = generatePriceSeries(totalPoints);
    let offset = 0;
    let animId = 0;

    const setup = () => {
      const W = canvas.parentElement?.offsetWidth || window.innerWidth;
      const H = canvas.parentElement?.offsetHeight || 90;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.resetTransform();
      ctx.scale(dpr, dpr);
      return { W, H };
    };

    const drawLine = (
      W: number, H: number,
      series: number[],
      yScale: number, yOffset: number,
      opacity: number, lineW: number
    ) => {
      ctx.beginPath();
      for (let i = 0; i < visible; i++) {
        const idx = (Math.floor(offset) + i) % totalPoints;
        const next = (Math.floor(offset) + i + 1) % totalPoints;
        const t = offset - Math.floor(offset);
        const val = series[idx] * (1 - t) + series[next] * t;
        const x = (i / (visible - 1)) * W;
        const y = yOffset + (1 - val) * yScale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, `rgba(190,155,70,0)`);
      grad.addColorStop(0.15, `rgba(205,170,80,${opacity})`);
      grad.addColorStop(0.5, `rgba(215,182,90,${opacity * 1.15})`);
      grad.addColorStop(0.85, `rgba(205,170,80,${opacity})`);
      grad.addColorStop(1, `rgba(190,155,70,0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = lineW;
      ctx.lineJoin = "round";
      ctx.stroke();
    };

    let dims = setup();

    const draw = () => {
      const { W, H } = dims;
      ctx.clearRect(0, 0, W, H);
      drawLine(W, H, series2, H * 0.75, H * 0.12, 0.28, 0.7);
      drawLine(W, H, series1, H * 0.65, H * 0.18, 0.55, 1.0);
      offset += 0.20;
      animId = requestAnimationFrame(draw);
    };

    // Small delay to ensure parent has layout dimensions
    const timer = setTimeout(() => {
      dims = setup();
      draw();
    }, 80);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ display: "block" }} />;
};

export default HeroChart;
