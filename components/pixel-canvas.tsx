
"use client"
import { useEffect, useRef } from "react";

interface PixelCanvasProps {
  src: string;
  scale?: number;
}

export default function PixelCanvas({
  src,
  scale = 3,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const image = new Image();

    image.src = src;

    image.onload = () => {
      // Resolusi asli gambar
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      // Nonaktifkan smoothing
      ctx.imageSmoothingEnabled = false;

      // Render gambar
      ctx.drawImage(image, 0, 0);
    };

    return () => {
      image.onload = null;
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto"
      style={{
        imageRendering: "pixelated",
        display: "block",
      }}
    />
  );
}
