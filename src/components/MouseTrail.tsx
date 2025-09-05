'use client';

import { useEffect, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  id: number;
}

export default function MouseTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([]);

  useEffect(() => {
    let animationFrame: number;
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        id: trailId++,
      };

      setTrail(prevTrail => {
        const newTrail = [newPoint, ...prevTrail.slice(0, 15)];
        return newTrail;
      });
    };

    const fadeTrail = () => {
      setTrail(prevTrail => 
        prevTrail.filter((_, index) => index < 10)
      );
      animationFrame = requestAnimationFrame(fadeTrail);
    };

    document.addEventListener('mousemove', handleMouseMove);
    animationFrame = requestAnimationFrame(fadeTrail);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="mouse-trail"
          style={{
            left: point.x - 3,
            top: point.y - 3,
            opacity: (1 - index / trail.length) * 0.8,
            transform: `scale(${1 - index / trail.length})`,
            transition: 'opacity 0.1s ease-out, transform 0.1s ease-out',
          }}
        />
      ))}
    </>
  );
}
