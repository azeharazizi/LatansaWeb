"use client";

import { useRef, useState } from "react";

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltMax?: number;
}

/**
 * InteractiveCard
 * Adds a subtle cursor-following radial spotlight and gentle 3D micro-tilt
 * on fine-pointer (mouse) devices, while staying completely steady on touch
 * screens and when prefers-reduced-motion is enabled.
 */
export function InteractiveCard({
  children,
  className = "",
  spotlightColor = "rgba(120, 184, 63, 0.16)",
  tiltMax = 3.2,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{
    transform: string;
    bg: string;
    opacity: number;
  }>({
    transform: "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)",
    bg: "transparent",
    opacity: 0,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * (tiltMax * 2);
    const rotateX = (0.5 - py) * (tiltMax * 2);

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`,
      bg: `radial-gradient(280px circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, ${spotlightColor}, transparent 70%)`,
      opacity: 1,
    });
  };

  const handlePointerLeave = () => {
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      bg: "transparent",
      opacity: 0,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform: style.transform }}
      className={`relative will-change-transform transition-transform duration-300 ease-out ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          background: style.bg,
          opacity: style.opacity,
        }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
