import { useEffect, useRef } from 'react';

interface LaserFlowProps {
  className?: string;
  lineColor?: string;
  lineWidth?: number;
  lineCount?: number;
  speed?: number;
}

const LaserFlow: React.FC<LaserFlowProps> = ({
  className = '',
  lineColor = 'rgba(74, 222, 128, 0.6)',
  lineWidth = 2,
  lineCount = 15,
  speed = 0.5,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lines: {
      x: number;
      y: number;
      length: number;
      angle: number;
      speed: number;
      opacity: number;
    }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const initLines = () => {
      lines = [];
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      for (let i = 0; i < lineCount; i++) {
        lines.push({
          x: Math.random() * width,
          y: Math.random() * height,
          length: 50 + Math.random() * 150,
          angle: Math.random() * Math.PI * 2,
          speed: (0.2 + Math.random() * 0.8) * speed,
          opacity: 0.2 + Math.random() * 0.6,
        });
      }
    };

    const drawLine = (line: typeof lines[0]) => {
      const endX = line.x + Math.cos(line.angle) * line.length;
      const endY = line.y + Math.sin(line.angle) * line.length;

      const gradient = ctx.createLinearGradient(line.x, line.y, endX, endY);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(0.3, lineColor.replace(/[\d.]+\)$/, `${line.opacity})`));
      gradient.addColorStop(0.7, lineColor.replace(/[\d.]+\)$/, `${line.opacity})`));
      gradient.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.strokeStyle = gradient;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.moveTo(line.x, line.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Glow effect
      ctx.shadowColor = lineColor;
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const animate = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      lines.forEach((line) => {
        // Update position
        line.x += Math.cos(line.angle) * line.speed;
        line.y += Math.sin(line.angle) * line.speed;

        // Wrap around screen
        if (line.x < -line.length) line.x = width + line.length;
        if (line.x > width + line.length) line.x = -line.length;
        if (line.y < -line.length) line.y = height + line.length;
        if (line.y > height + line.length) line.y = -line.length;

        // Slowly change direction
        line.angle += (Math.random() - 0.5) * 0.02;

        drawLine(line);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    initLines();
    animate();

    window.addEventListener('resize', () => {
      resize();
      initLines();
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [lineColor, lineWidth, lineCount, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
};

export default LaserFlow;
