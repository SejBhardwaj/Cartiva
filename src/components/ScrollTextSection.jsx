import { useEffect, useRef, useState } from 'react';
import TomatoModel from './TomatoModel';

export default function ScrollTextSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress through this section
      const scrolled = windowHeight - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / (sectionHeight + windowHeight)));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Slower animation - divide by 1 for smoother effect
  const textProgress1 = Math.max(0, Math.min(1, (scrollProgress - 0) * 1));
  const textProgress2 = Math.max(0, Math.min(1, (scrollProgress - 0.5) * 1));

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '200vh',
        background: '#F5F3ED',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'sticky',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '100%',
        textAlign: 'center',
      }}>
        {/* Tomato above WE HAVE */}
        <div style={{
          position: 'absolute',
          top: `${-400 - (textProgress1 * 100)}px`,
          right: '5%',
          width: '600px',
          height: '600px',
        }}>
          <TomatoModel scrollProgress={textProgress1} />
        </div>

        {/* WE HAVE text */}
        <div style={{
          overflow: 'hidden',
          marginBottom: '40px',
        }}>
          <h2 style={{
            fontFamily: "'Monopol', 'Impact', sans-serif",
            fontSize: '180px',
            fontWeight: 700,
            color: '#335742',
            margin: 0,
            letterSpacing: '0.05em',
            transform: `translateX(${100 - (textProgress1 * 100)}%)`,
            transition: 'transform 0.05s linear',
          }}>
            WE HAVE
          </h2>
        </div>

        {/* Small text in middle */}
        <p style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '14px',
          fontWeight: 400,
          color: '#335742',
          textTransform: 'uppercase',
          letterSpacing: '0.03em',
          margin: '30px auto',
          opacity: textProgress1,
          transition: 'opacity 0.3s ease-out',
        }}>
          We identify what you want and travel to the origin to<br/>
          select the best fruits.
        </p>

        {/* VERY GOOD EYE text */}
        <div style={{
          overflow: 'hidden',
          marginTop: '40px',
        }}>
          <h2 style={{
            fontFamily: "'Monopol', 'Impact', sans-serif",
            fontSize: '180px',
            fontWeight: 700,
            color: '#335742',
            margin: 0,
            letterSpacing: '0.05em',
            transform: `translateX(${100 - (textProgress2 * 100)}%)`,
            transition: 'transform 0.05s linear',
          }}>
            VERY GOOD EYE
          </h2>
        </div>
      </div>
    </section>
  );
}
