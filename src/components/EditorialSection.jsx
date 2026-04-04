import { useEffect, useRef, useState } from 'react';
import TomatoModel from './TomatoModel';
import PineappleModel from './PineappleModel';

export default function EditorialSection() {
  const sectionRef = useRef(null);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !textRef1.current || !textRef2.current) return;
      
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress (0 to 1) - smoother range
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight * 1.5)));
      setScrollProgress(progress);
      
      // Animate first text (WE HAVE) - smoother easing
      const progress1 = Math.min(progress * 1.5, 1);
      const eased1 = progress1 * progress1 * (3 - 2 * progress1); // Smoothstep easing
      const translateX1 = (1 - eased1) * 100;
      textRef1.current.style.transform = `translateX(${translateX1}%)`;
      textRef1.current.style.opacity = eased1;
      
      // Animate second text (VERY GOOD EYE) - starts later, smoother
      const progress2 = Math.max(0, Math.min((progress - 0.2) * 1.5, 1));
      const eased2 = progress2 * progress2 * (3 - 2 * progress2); // Smoothstep easing
      const translateX2 = (1 - eased2) * 100;
      textRef2.current.style.transform = `translateX(${translateX2}%)`;
      textRef2.current.style.opacity = eased2;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} style={{
      background: '#F5F3ED',
      padding: '0',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Text content */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        textAlign: 'center',
        width: '100%',
      }}>
        {/* Main heading */}
        <h1 ref={textRef1} style={{
          fontFamily: "'Monopol', 'Impact', sans-serif",
          fontSize: 'clamp(100px, 18vw, 240px)',
          fontWeight: 900,
          color: '#335742',
          margin: '0 0 40px 0',
          lineHeight: 0.9,
          letterSpacing: '0.05em',
          transition: 'none',
          willChange: 'transform, opacity',
        }}>
          WE HAVE
        </h1>
        
        {/* Subheading */}
        <p style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '22px',
          fontWeight: 400,
          color: '#335742',
          margin: '0 0 60px 0',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          WE IDENTIFY WHAT YOU WANT AND TRAVEL TO THE ORIGIN TO<br/>
          <span style={{
            borderBottom: '3px solid #FFE66D',
            paddingBottom: '2px',
          }}>SELECT THE BEST FRUITS.</span>
        </p>

        {/* Bottom heading */}
        <h2 ref={textRef2} style={{
          fontFamily: "'Monopol', 'Impact', sans-serif",
          fontSize: 'clamp(100px, 18vw, 240px)',
          fontWeight: 900,
          color: '#335742',
          margin: '0',
          lineHeight: 0.9,
          letterSpacing: '0.05em',
          transition: 'none',
          willChange: 'transform, opacity',
        }}>
          VERY GOOD EYE
        </h2>
      </div>

      {/* 3D Models container */}
      <div style={{
        width: '100%',
        height: '100vh',
        position: 'relative',
      }}>
        <TomatoModel scrollProgress={scrollProgress} />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}>
          <PineappleModel scrollProgress={scrollProgress} />
        </div>
      </div>
    </section>
  );
}
