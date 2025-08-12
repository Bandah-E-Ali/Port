import { useRef, Suspense } from 'react';

// Simple CSS-based 3D fallback that doesn't rely on WebGL
function Simple3DElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating geometric shapes with CSS 3D transforms */}
      <div className="absolute top-1/4 left-1/3 w-32 h-32 border-2 border-neon-cyan rounded-lg opacity-30 animate-float transform-gpu"
           style={{ transform: 'rotateX(15deg) rotateY(25deg)' }}></div>
      
      <div className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full border-2 border-neon-magenta opacity-40 animate-pulse-glow transform-gpu"
           style={{ transform: 'rotateX(-10deg) rotateZ(15deg)' }}></div>
      
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-md opacity-50 animate-rotate-slow transform-gpu"
           style={{ transform: 'rotateY(45deg) rotateX(30deg)' }}></div>
      
      <div className="absolute top-2/3 right-1/3 w-20 h-20 border border-white/20 rounded-full opacity-30 animate-float transform-gpu"
           style={{ animationDelay: '2s', transform: 'rotateY(-20deg) rotateX(45deg)' }}></div>
      
      {/* Animated particle-like dots */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-neon-cyan rounded-full opacity-50 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      {/* CSS-based floating background shapes */}
      <div className="floating-shapes"></div>
      
      {/* Enhanced 3D-like elements using CSS transforms */}
      <Simple3DElements />
    </div>
  );
}
