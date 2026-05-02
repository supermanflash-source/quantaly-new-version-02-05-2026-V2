"use client";

import React, { useEffect, useState } from 'react';

export function BackgroundParticles() {
  const [particles, setParticles] = useState<{ top: string; left: string; duration: string; delay: string }[]>([]);

  useEffect(() => {
    // Generiamo le particelle solo sul client per evitare errori di idratazione
    const newParticles = [...Array(20)].map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: `${5 + Math.random() * 10}s`,
      delay: `${Math.random() * 5}s`
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {particles.map((p, i) => (
        <div 
          key={i} 
          className="absolute w-1 h-1 bg-primary/20 rounded-full"
          style={{
            top: p.top,
            left: p.left,
            animation: `float-particle ${p.duration} linear infinite`,
            animationDelay: p.delay
          }}
        />
      ))}
    </div>
  );
}