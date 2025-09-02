'use client';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const AnimatedBackground = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  const particles = Array.from({ length: 50 });

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-background">
      {particles.map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-primary/50"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `move ${10 + Math.random() * 10}s linear infinite`,
            animationDelay: `-${Math.random() * 10}s`,
            boxShadow: '0 0 5px hsl(var(--primary)), 0 0 10px hsl(var(--primary))',
          }}
        />
      ))}
       <style jsx>{`
        @keyframes move {
          0% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(${Math.random() * 20 - 10}vw, ${Math.random() * 20 - 10}vh);
          }
          50% {
            transform: translate(${Math.random() * 20 - 10}vw, ${Math.random() * 20 - 10}vh);
          }
          75% {
            transform: translate(${Math.random() * 20 - 10}vw, ${Math.random() * 20 - 10}vh);
          }
          100% {
            transform: translate(0, 0);
          }
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
