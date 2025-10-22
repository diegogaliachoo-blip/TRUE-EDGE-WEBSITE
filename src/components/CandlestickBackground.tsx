import { useEffect, useRef } from "react";

interface Candlestick {
  x: number;
  y: number;
  height: number;
  isGreen: boolean;
  speed: number;
  opacity: number;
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

    const candlesticks: Candlestick[] = [];
    const candlestickCount = 15;
    const candlestickWidth = 8;

    // Initialize candlesticks
    for (let i = 0; i < candlestickCount; i++) {
      candlesticks.push({
        x: (canvas.width / candlestickCount) * i + Math.random() * 50,
        y: Math.random() * canvas.height,
        height: 30 + Math.random() * 80,
        isGreen: Math.random() > 0.5,
        speed: 0.2 + Math.random() * 0.5,
        opacity: 0.15 + Math.random() * 0.25,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      candlesticks.forEach((candle) => {
        // Draw candlestick body
        ctx.fillStyle = candle.isGreen
          ? `rgba(16, 185, 129, ${candle.opacity})`
          : `rgba(239, 68, 68, ${candle.opacity})`;
        ctx.fillRect(candle.x, candle.y, candlestickWidth, candle.height);

        // Draw wick (thin line above and below)
        ctx.strokeStyle = candle.isGreen
          ? `rgba(16, 185, 129, ${candle.opacity * 0.7})`
          : `rgba(239, 68, 68, ${candle.opacity * 0.7})`;
        ctx.lineWidth = 2;
        
        // Upper wick
        ctx.beginPath();
        ctx.moveTo(candle.x + candlestickWidth / 2, candle.y);
        ctx.lineTo(candle.x + candlestickWidth / 2, candle.y - 15);
        ctx.stroke();
        
        // Lower wick
        ctx.beginPath();
        ctx.moveTo(candle.x + candlestickWidth / 2, candle.y + candle.height);
        ctx.lineTo(candle.x + candlestickWidth / 2, candle.y + candle.height + 15);
        ctx.stroke();

        // Move candlestick
        candle.x += candle.speed;

        // Reset position when off screen
        if (candle.x > canvas.width + 50) {
          candle.x = -50;
          candle.y = Math.random() * canvas.height;
          candle.height = 30 + Math.random() * 80;
          candle.isGreen = Math.random() > 0.5;
        }
      });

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
      className="absolute inset-0 w-full h-full opacity-40"
    />
  );
};

export default CandlestickBackground;
