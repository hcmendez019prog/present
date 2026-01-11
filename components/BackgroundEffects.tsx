
import React, { useEffect, useState } from 'react';
import { FloatingElement } from '../types';

const BackgroundEffects: React.FC = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const type = Math.random();
      const newElement: FloatingElement = {
        id: Date.now() + Math.random(),
        left: `${Math.random() * 100}%`,
        duration: `${15 + Math.random() * 20}s`,
        size: type > 0.6 ? `${15 + Math.random() * 20}px` : `${8 + Math.random() * 12}px`,
        color: ['#E9D5FF', '#D8B4FE', '#A855F7', '#7E22CE', '#FAF5FF', '#FCE7F3'][Math.floor(Math.random() * 6)],
      };
      setElements(prev => [...prev.slice(-40), newElement]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {elements.map(el => {
        const isPetal = parseFloat(el.left) % 2 > 1;
        const isStar = !isPetal && parseInt(el.size) < 12;

        return (
          <div
            key={el.id}
            className="heart opacity-40 select-none"
            style={{
              left: el.left,
              bottom: '-50px',
              animationDuration: el.duration,
              width: el.size,
              height: el.size,
            }}
          >
            {isPetal ? (
              <svg viewBox="0 0 24 24" fill={el.color} className="rotate-45">
                <path d="M12,2C12,2 15,7 15,11C15,14 13.5,16 12,16C10.5,16 9,14 9,11C9,7 12,2 12,2Z" />
              </svg>
            ) : isStar ? (
              <svg viewBox="0 0 24 24" fill={el.color} className="animate-pulse">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill={el.color}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BackgroundEffects;
