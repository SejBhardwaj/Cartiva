import { useEffect, useRef, useState } from 'react';
import PaperBoxModel from './PaperBoxModel';
import FallingFruits from './FallingFruits';
import FruitBasket from './FruitBasket';

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress based on section position
      const start = rect.top;
      const end = rect.bottom - windowHeight;
      
      let progress = 0;
      if (start < windowHeight && rect.bottom > 0) {
        progress = Math.max(0, Math.min(1, (windowHeight - start) / (rect.height + windowHeight)));
      }
      
      // Smoothstep easing
      const smoothProgress = progress * progress * (3 - 2 * progress);
      
      setScrollProgress(smoothProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} style={{
      background: '#2F5D46',
      padding: '120px 60px',
      position: 'relative',
      overflow: 'visible',
      minHeight: '100vh',
    }}>
      {/* Animated Marquee - Behind basket */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: 0,
        width: '100%',
        transform: 'translateY(-50%)',
        zIndex: 1,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}>
        <div style={{
          display: 'inline-block',
          animation: 'marqueeScroll 20s linear infinite',
        }}>
          <span style={{
            fontFamily: 'Monopol, sans-serif',
            fontSize: 'clamp(80px, 12vw, 150px)',
            fontWeight: 900,
            color: 'transparent',
            WebkitTextStroke: '2px rgba(255, 255, 255, 0.3)',
            textStroke: '2px rgba(255, 255, 255, 0.3)',
            letterSpacing: '0.05em',
            marginRight: '100px',
          }}>
            GO - BANANA - AVOCADO - GO - BANANA - AVOCADO - GO - BANANA - AVOCADO - 
          </span>
        </div>
      </div>

      {/* Top Left Text - Slide in from left */}
      <div style={{
        position: 'absolute',
        top: '80px',
        left: '80px',
        maxWidth: '350px',
        zIndex: 4,
        transform: `translateX(${-100 + (scrollProgress * 100)}px)`,
        opacity: scrollProgress,
        transition: 'none',
      }}>
        <p style={{
          fontFamily: 'Vogue Sans, sans-serif',
          fontSize: '20px',
          color: '#ffffff',
          lineHeight: '1.6',
          letterSpacing: '0.05em',
          margin: 0,
        }}>
          WE IMPORT UNDER THE BEST CONDITIONS<br />
          FROM MORE THAN 50 COUNTRIES<br />
          <span style={{
            position: 'relative',
            display: 'inline-block',
          }}>
            GUARANTEEING
            <span style={{
              position: 'absolute',
              bottom: '-3px',
              left: 0,
              width: '100%',
              height: '2px',
              background: '#FFE66D',
            }}/>
          </span> THE QUALITY OF THE GENRE.
        </p>
      </div>

      {/* Bottom Right Text - Slide in from right */}
      <div style={{
        position: 'absolute',
        bottom: '80px',
        right: '80px',
        maxWidth: '350px',
        zIndex: 4,
        transform: `translateX(${100 - (scrollProgress * 100)}px)`,
        opacity: scrollProgress,
        transition: 'none',
      }}>
        <p style={{
          fontFamily: 'Vogue Sans, sans-serif',
          fontSize: '18px',
          color: '#ffffff',
          lineHeight: '1.6',
          letterSpacing: '0.05em',
          margin: 0,
          textAlign: 'right',
        }}>
          TELL US HOW YOU WANT TO SELL IT AND WE WILL ADVISE YOU TO HIT THE NAIL ON THE HEAD. WE COMPLETELY CUSTOMIZE THE PACKAGING WITH THE FORMATS YOU NEED.
        </p>
      </div>
      
      {/* White Fruit Basket */}
      <FruitBasket scrollProgress={scrollProgress} />
      
      {/* Falling Fruits */}
      <FallingFruits scrollProgress={scrollProgress} />
      
      {/* Keyframes for marquee animation */}
      <style>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
