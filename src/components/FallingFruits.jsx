import { useState } from 'react';

export default function FallingFruits({ scrollProgress = 0 }) {
  const [fruits] = useState([
    {
      id: 1,
      image: '/32da2a2c-c289-4a47-aa1a-eb15dfe7d6b1-Photoroom.png',
      startDelay: 0,
      xPosition: '40%', // Left section of basket
      finalY: 70, // Final position at bottom of the basket
      size: 200, // Size in pixels
    },
    {
      id: 2,
      image: '/brown-coco-fresh-ripe-sliced-nut-Photoroom.png',
      startDelay: 0.1,
      xPosition: '52%', // Middle section of basket, right of first fruit
      finalY: 65, // Final position at bottom of the basket
      size: 250, // Larger size
    },
    {
      id: 3,
      image: '/6d4e0761-a014-42cc-8090-5a26c33e8cee-Photoroom.png',
      startDelay: 0.2,
      xPosition: '65%', // Right section of basket, right of coconut
      finalY: 60, // Final position at bottom of the basket
      size: 200, // Size in pixels
    },
  ]);

  return (
    <div style={{
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      pointerEvents: 'none',
      zIndex: 3, // Above the box
      overflow: 'visible',
    }}>
      {fruits.map((fruit) => {
        // Calculate Y position based on scroll progress
        const progress = Math.max(0, Math.min(1, scrollProgress / 0.7));
        const smoothProgress = progress * progress * (3 - 2 * progress); // Smoothstep
        
        // Y position: start at -30% (above), end at finalY (on box edge)
        const yPosition = -30 + (smoothProgress * (fruit.finalY + 30));
        
        // Scale: start normal, stay same size
        const scale = 1;
        
        // Rotation: slight rotation as it falls
        const rotation = smoothProgress * 15;
        
        // Opacity: fade in quickly
        const opacity = Math.min(1, smoothProgress * 3);
        
        return (
          <div
            key={fruit.id}
            style={{
              position: 'absolute',
              left: fruit.xPosition,
              top: `${yPosition}%`,
              transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`,
              opacity: opacity,
              transition: 'none',
              width: `${fruit.size || 200}px`,
              height: `${fruit.size || 200}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={fruit.image}
              alt="Fruit"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3)) contrast(1.1) saturate(1.15) brightness(1.05)',
                imageRendering: 'high-quality',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
