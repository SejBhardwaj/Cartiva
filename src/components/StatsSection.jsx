import { useEffect, useRef, useState } from 'react';
import { Banana, Mango, Lime } from './FruitSVG';
import { Canvas } from '@react-three/fiber';
import WoodenCrateModel from './WoodenCrateModel';

function CrateIllustration() {
  return (
    <svg width="320" height="240" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="crate-front" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C8A870"/>
          <stop offset="100%" stopColor="#8B6A35"/>
        </linearGradient>
        <linearGradient id="crate-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E5C88A"/>
          <stop offset="100%" stopColor="#C8A870"/>
        </linearGradient>
        <linearGradient id="crate-side" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#8B6A35"/>
          <stop offset="100%" stopColor="#6B4E22"/>
        </linearGradient>
      </defs>

      {/* Crate - side face */}
      <path d="M 220,75 L 300,100 L 300,195 L 220,170 Z" fill="url(#crate-side)"/>

      {/* Crate - front face */}
      <path d="M 20,100 L 220,75 L 220,170 L 20,195 Z" fill="url(#crate-front)"/>

      {/* Crate - top face */}
      <path d="M 20,100 L 220,75 L 300,100 L 100,125 Z" fill="url(#crate-top)"/>

      {/* Front slat lines */}
      {[0, 1, 2, 3].map(i => (
        <path key={i}
          d={`M ${20 + i*50},${100 + i*1.5} L ${20 + i*50},${195 + i*1.5}`}
          stroke="rgba(0,0,0,0.15)" strokeWidth="1.5"/>
      ))}
      {[0, 1, 2].map(i => (
        <path key={i}
          d={`M 20,${118 + i*25} L 220,${93 + i*25}`}
          stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
      ))}

      {/* Side slat lines */}
      {[0, 1, 2].map(i => (
        <path key={i}
          d={`M 220,${88 + i*28} L 300,${113 + i*28}`}
          stroke="rgba(0,0,0,0.15)" strokeWidth="1"/>
      ))}

      {/* Top slat lines */}
      <path d="M 55,122 L 135,98 M 90,120 L 175,95 M 155,116 L 240,91"
        stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>

      {/* Wood grain highlights */}
      <path d="M 25,105 L 215,80" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
      <path d="M 25,130 L 215,105" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>

      {/* Crate label */}
      <rect x="60" y="115" width="110" height="55" rx="1" fill="rgba(244,241,233,0.9)" stroke="rgba(47,93,70,0.3)" strokeWidth="1"/>
      <text x="115" y="134" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="8" fontWeight="700" fill="#2F5D46" letterSpacing="2">GREEN</text>
      <text x="115" y="148" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="8" fontWeight="700" fill="#2F5D46" letterSpacing="2">BARGOSA</text>
      <rect x="70" y="153" width="90" height="1" fill="rgba(47,93,70,0.3)"/>
      <text x="115" y="163" textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#2F5D46" opacity="0.5">LOT: 2024-A · EXPORT</text>

      {/* Fruits peeking out top */}
      <circle cx="85" cy="82" r="22" fill="#FF9020"/>
      <circle cx="85" cy="82" r="22" fill="none" stroke="rgba(150,50,0,0.2)" strokeWidth="1"/>
      <ellipse cx="78" cy="72" rx="7" ry="9" fill="rgba(255,255,255,0.3)" transform="rotate(-20,78,72)"/>

      <circle cx="135" cy="72" r="20" fill="#FF9020"/>
      <ellipse cx="128" cy="63" rx="6" ry="8" fill="rgba(255,255,255,0.3)" transform="rotate(-20,128,63)"/>

      <circle cx="180" cy="80" r="18" fill="#FFE033"/>
      <ellipse cx="174" cy="71" rx="5" ry="7" fill="rgba(255,255,255,0.35)" transform="rotate(-20,174,71)"/>

      {/* Shadow under crate */}
      <ellipse cx="160" cy="210" rx="130" ry="12" fill="rgba(47,93,70,0.08)"/>
    </svg>
  );
}

function AnimatedNumber({ target, prefix = '', suffix = '' }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        let start = 0;
        const duration = 2000;
        const startTime = performance.now();

        const animate = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCurrent(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {prefix}{current.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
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
      background: '#F4F1E9',
      padding: '120px 60px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Marquee background text */}
      <div style={{
        position: 'absolute',
        bottom: -7,
        left: 0,
        right: 0,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        <div style={{
          display: 'inline-block',
          animation: 'marquee 30s linear infinite',
        }}>
          {[...Array(3)].map((_, i) => (
            <span key={i}>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: 'clamp(70px, 13vw, 180px)',
                color: '#DAD7CF',
                opacity: 0.3,
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                marginRight: '60px',
              }}>
                GROW
              </span>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: 'clamp(70px, 13vw, 180px)',
                color: '#DAD7CF',
                opacity: 0.3,
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                marginRight: '60px',
              }}>
                HARVEST
              </span>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: 'clamp(70px, 13vw, 180px)',
                color: '#DAD7CF',
                opacity: 0.3,
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                marginRight: '60px',
              }}>
                EXPORT
              </span>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: 'clamp(70px, 13vw, 180px)',
                color: '#DAD7CF',
                opacity: 0.3,
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                marginRight: '60px',
              }}>
                FRESH
              </span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Section label */}
        <div className="reveal" style={{ transitionDelay: '0s', textAlign: 'center', marginBottom: 20 }}>
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#2F5D46',
            opacity: 0.5,
          }}>
            By The Numbers
          </span>
        </div>

        {/* Giant section heading */}
        <div className="reveal" style={{ transitionDelay: '0.1s', textAlign: 'center', marginBottom: 80 }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(50px, 7vw, 90px)',
            fontWeight: 900,
            color: '#2F5D46',
            lineHeight: 1,
            letterSpacing: '-0.03em',
          }}>
            Scale That<br/>
            <em>Speaks Volumes</em>
          </h2>
        </div>

        {/* Main stats layout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 60, justifyContent: 'center' }}>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px 80px' }}>

            {[
              { value: 10, prefix: '+', suffix: '', label: 'Countries\nExported To', note: 'Global Reach' },
              { value: 200, prefix: '+', suffix: '', label: 'Certified Farm\nPartners', note: 'Verified Sources' },
              { value: 90000, prefix: '+', suffix: '', label: 'Tons Shipped\nAnnually', note: 'Export Volume' },
              { value: 15, prefix: '+', suffix: ' yrs', label: 'Years of\nExcellence', note: 'Est. 2009' },
            ].map(({ value, prefix, suffix, label, note }, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${0.1 * i}s` }}>
                {/* Big outlined number */}
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 900,
                  fontSize: 'clamp(70px, 10vw, 140px)',
                  lineHeight: 0.85,
                  WebkitTextStroke: '2px #2F5D46',
                  color: 'transparent',
                  letterSpacing: '-0.04em',
                  marginBottom: 12,
                }}>
                  <AnimatedNumber target={value} prefix={prefix} suffix={suffix}/>
                </div>

                <div style={{
                  width: 30,
                  height: 1,
                  background: '#2F5D46',
                  opacity: 0.3,
                  marginBottom: 10,
                }}/>

                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#2F5D46',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  marginBottom: 4,
                }}>
                  {label}
                </div>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#2F5D46',
                  opacity: 0.4,
                }}>
                  {note}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Wooden Crate - Animated with scroll */}
        <div style={{
          position: 'absolute',
          left: '40%',
          top: `${10 + (scrollProgress * 80)}%`,
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          zIndex: 10,
          pointerEvents: 'none',
        }}>
          <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
            <WoodenCrateModel scrollProgress={scrollProgress} />
          </Canvas>
        </div>

        {/* Horizontal divider with text */}
        <div className="reveal" style={{
          transitionDelay: '0.5s',
          marginTop: 80,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
        }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(47,93,70,0.15)' }}/>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontSize: 16,
            color: '#2F5D46',
            opacity: 0.5,
            whiteSpace: 'nowrap',
          }}>
            Committed to excellence since 2009
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(47,93,70,0.15)' }}/>
        </div>
      </div>
    </section>
  );
}
