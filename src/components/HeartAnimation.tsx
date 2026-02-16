import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface HeartAnimationProps {
  onComplete: () => void;
}

export function HeartAnimation({ onComplete }: HeartAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = 15;
    const numLayers = 10;

    // Heart parametric equations
    const getHeartPoint = (t: number, layerScale: number) => {
      const s = scale * layerScale;
      const x = s * (16 * Math.pow(Math.sin(t), 3));
      const y = -s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      return { x: centerX + x, y: centerY + y };
    };

    let progress = 0;
    const duration = 6000; // 6 seconds for drawing animation
    const startTime = Date.now();
    const layers: { points: { x: number; y: number }[]; scale: number; opacity: number; color: string }[] = [];

    // Initialize layers with different scales and pink colors
    for (let i = 0; i < numLayers; i++) {
      const layerScale = 0.3 + (i / numLayers) * 0.7; // Scale from 30% to 100%
      const hue = 330 + (i * 5); // Pink gradient
      const lightness = 45 + i * 3;
      layers.push({
        points: [],
        scale: layerScale,
        opacity: 0.2 + (i / numLayers) * 0.6,
        color: `hsl(${hue}, 90%, ${lightness}%)`
      });
    }

    const animate = () => {
      const elapsed = Date.now() - startTime;
      progress = Math.min(elapsed / duration, 1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Calculate current position on heart path
      const t = progress * Math.PI * 2;

      // Draw all layers
      for (let layerIndex = 0; layerIndex < numLayers; layerIndex++) {
        const layer = layers[layerIndex];
        const layerProgress = Math.max(0, (progress - layerIndex * 0.05) * 1.2);
        
        if (layerProgress > 0) {
          const currentT = layerProgress * Math.PI * 2;
          const currentPoint = getHeartPoint(currentT, layer.scale);
          layer.points.push(currentPoint);

          // Draw the trail for this layer
          if (layer.points.length > 1) {
            ctx.strokeStyle = layer.color;
            ctx.lineWidth = 2 + (layerIndex * 0.3);
            ctx.shadowBlur = 15 + (layerIndex * 2);
            ctx.shadowColor = layer.color;
            ctx.globalAlpha = layer.opacity;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            ctx.beginPath();
            ctx.moveTo(layer.points[0].x, layer.points[0].y);
            for (let i = 1; i < layer.points.length; i++) {
              ctx.lineTo(layer.points[i].x, layer.points[i].y);
            }
            ctx.stroke();
          }
        }
      }

      // Draw the main glowing dot at the outermost layer
      const outerLayer = layers[numLayers - 1];
      if (outerLayer.points.length > 0) {
        const currentPoint = outerLayer.points[outerLayer.points.length - 1];
        
        // Outer glow - pink themed
        const gradient = ctx.createRadialGradient(
          currentPoint.x,
          currentPoint.y,
          0,
          currentPoint.x,
          currentPoint.y,
          20
        );
        gradient.addColorStop(0, '#fce7f3');
        gradient.addColorStop(0.3, '#ec4899');
        gradient.addColorStop(0.6, '#db2777');
        gradient.addColorStop(1, 'rgba(236, 72, 153, 0)');

        ctx.globalAlpha = 1;
        ctx.fillStyle = gradient;
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#ec4899';
        ctx.beginPath();
        ctx.arc(currentPoint.x, currentPoint.y, 20, 0, Math.PI * 2);
        ctx.fill();

        // Bright center dot
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#fce7f3';
        ctx.beginPath();
        ctx.arc(currentPoint.x, currentPoint.y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing ring
        const pulseScale = 1 + Math.sin(elapsed / 200) * 0.3;
        ctx.strokeStyle = 'rgba(252, 231, 243, 0.6)';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(currentPoint.x, currentPoint.y, 8 * pulseScale, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Hold the completed heart for 5 seconds with a pulsing animation
        setTimeout(() => {
          onComplete();
        }, 5000); // Changed from 1200ms to 5000ms (5 seconds)
      }
    };

    animate();
  }, [onComplete]);

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative"
    >
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        className="max-w-full h-auto"
      />
      {/* Multiple layered glows - pink themed */}
      <div className="absolute inset-0 bg-gradient-radial from-pink-500/20 via-pink-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-pink-400/10 via-transparent to-transparent blur-[100px] pointer-events-none animate-pulse" />
    </motion.div>
  );
}