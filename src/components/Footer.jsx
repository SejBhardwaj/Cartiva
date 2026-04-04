import { useEffect, useRef, useState } from 'react';

export default function Footer() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(true); // Changed to true by default
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress: 0 when footer enters, 1 when footer is halfway in view (faster animation)
      let progress = 0;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const totalScrollDistance = rect.height * 0.5 + windowHeight * 0.5; // Reduced distance for faster animation
        const scrolled = windowHeight - rect.top;
        progress = Math.max(0, Math.min(1, scrolled / totalScrollDistance));
      }
      
      // Apply smoothstep easing for smoother animation
      const smoothProgress = progress * progress * (3 - 2 * progress);
      
      setScrollProgress(smoothProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer ref={ref} style={{
      background: '#2F5D46',
      padding: '60px 60px 10px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      <style>{`
        @keyframes floatRotate {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(5deg);
          }
          50% {
            transform: translateY(0) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(-5deg);
          }
        }

        .fruit-float {
          animation: floatRotate 4s ease-in-out infinite;
        }

        .fruit-float-1 { animation-delay: 0s; }
        .fruit-float-2 { animation-delay: 0.5s; }
        .fruit-float-3 { animation-delay: 1s; }
        .fruit-float-4 { animation-delay: 1.5s; }
        .fruit-float-5 { animation-delay: 2s; }
      `}</style>

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2, paddingTop: 40 }}>

        {/* Giant text with fruits */}
        <div style={{
          position: 'relative',
          textAlign: 'center',
          marginBottom: 60,
        }}>
          {/* Dragon fruit - top left */}
          <img 
            src="/9ca58245-8f34-49fd-bc5f-f265da2a0c0a-Photoroom.png"
            alt="Dragon fruit"
            className={scrollProgress >= 1 ? 'fruit-float fruit-float-1' : ''}
            style={{
              position: 'absolute',
              top: -40,
              left: '5%',
              width: '340px',
              height: 'auto',
              zIndex: 5,
              transform: scrollProgress < 1 ? `translateY(${-100 + (scrollProgress * 100)}vh) rotate(${scrollProgress * 360}deg)` : 'none',
              opacity: scrollProgress,
              transition: 'none',
            }}
          />
          
          {/* Mango - center */}
          <img 
            src="/32da2a2c-c289-4a47-aa1a-eb15dfe7d6b1-Photoroom.png"
            alt="Mango"
            className={scrollProgress >= 1 ? 'fruit-float fruit-float-2' : ''}
            style={{
              position: 'absolute',
              top: 220,
              left: '50%',
              marginLeft: '-150px',
              width: '300px',
              height: 'auto',
              zIndex: 5,
              transform: scrollProgress < 1 ? `translateY(${-100 + (scrollProgress * 100)}vh) rotate(${scrollProgress * -360}deg)` : 'none',
              opacity: scrollProgress,
              transition: 'none',
            }}
          />
          
          {/* Avocado - top right */}
          <img 
            src="/eee3a750-bcbe-4066-ad34-eee0a7e3e2d1-Photoroom.png"
            alt="Avocado"
            className={scrollProgress >= 1 ? 'fruit-float fruit-float-3' : ''}
            style={{
              position: 'absolute',
              top: -20,
              right: '5%',
              width: '240px',
              height: 'auto',
              zIndex: 5,
              transform: scrollProgress < 1 ? `translateY(${-100 + (scrollProgress * 100)}vh) rotate(${scrollProgress * 270}deg)` : 'none',
              opacity: scrollProgress,
              transition: 'none',
            }}
          />
          
          {/* Banana - bottom left */}
          <img 
            src="/f531ac74-19ea-45d7-ad8c-cf2d8444e0a6-Photoroom.png"
            alt="Banana"
            className={scrollProgress >= 1 ? 'fruit-float fruit-float-4' : ''}
            style={{
              position: 'absolute',
              bottom: 40,
              left: '25%',
              width: '260px',
              height: 'auto',
              zIndex: 5,
              transform: scrollProgress < 1 ? `translateY(${-100 + (scrollProgress * 100)}vh) rotate(${scrollProgress * -270}deg)` : 'none',
              opacity: scrollProgress,
              transition: 'none',
            }}
          />
          
          {/* Tomato - bottom right */}
          <img 
            src="/bunch-red-cherries-white-background-Photoroom.png"
            alt="Cherries"
            className={scrollProgress >= 1 ? 'fruit-float fruit-float-5' : ''}
            style={{
              position: 'absolute',
              bottom: -20,
              right: '25%',
              width: '280px',
              height: 'auto',
              zIndex: 5,
              transform: scrollProgress < 1 ? `translateY(${-100 + (scrollProgress * 100)}vh) rotate(${scrollProgress * 180}deg) scaleY(-1)` : 'scaleY(-1)',
              opacity: scrollProgress,
              transition: 'none',
            }}
          />
          
          <h1 style={{
            fontFamily: "'Monopol', 'Playfair Display', serif",
            fontSize: 'clamp(80px, 15vw, 200px)',
            fontWeight: 900,
            color: '#F4F1E9',
            lineHeight: 0.95,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            position: 'relative',
            zIndex: 3,
          }}>
            US DO YOU<br/>ACCOMPANY?
          </h1>
        </div>

        {/* Contact info */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 80,
          marginBottom: 50,
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Vogue Sans', 'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: '#F4F1E9',
              opacity: 0.9,
              marginBottom: 4,
            }}>
              C/ LONGITUDINAL 9, NORI MERCABARNA,
            </div>
            <div style={{
              fontFamily: "'Vogue Sans', 'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: '#F4F1E9',
              opacity: 0.9,
            }}>
              08040 BARCELONA
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Vogue Sans', 'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: '#F4F1E9',
              opacity: 0.9,
              marginBottom: 4,
            }}>
              935 564 042
            </div>
            <div style={{
              fontFamily: "'Vogue Sans', 'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: '#F4F1E9',
              opacity: 0.9,
            }}>
              INFO@GREENBARGOSA.COM
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(244,241,233,0.2)', marginBottom: 20 }}/>

        {/* Bottom row */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr 1fr 1fr', 
          gap: 40,
          alignItems: 'start',
          marginBottom: 10,
        }}>
          {/* Column 1 - Copyright */}
          <div>
            <div style={{
              fontFamily: "'Vogue Sans', 'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: '#F4F1E9',
              opacity: 0.9,
              marginBottom: 20,
            }}>
              © 2025 GREEN BARGOSA
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {['IG', 'IN'].map(social => (
                <div key={social} style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  border: '1px solid rgba(244,241,233,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: "'Vogue Sans', 'Inter', sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: '#F4F1E9',
                  opacity: 0.6,
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.borderColor = '#F4F1E9'; e.currentTarget.style.background = 'rgba(244,241,233,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = 0.6; e.currentTarget.style.borderColor = 'rgba(244,241,233,0.3)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  {social}
                </div>
              ))}
            </div>
          </div>

          {/* Column 2 - Social Links */}
          <div>
            {['LINKEDIN', '@GREENBARGOSA', '@ARLBARFRUITS'].map(item => (
              <a key={item} href="#" style={{
                display: 'block',
                fontFamily: "'Vogue Sans', 'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#F4F1E9',
                opacity: 0.85,
                textDecoration: 'none',
                transition: 'opacity 0.2s',
                marginBottom: 8,
              }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.85}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Column 3 - Work Links */}
          <div>
            {['ETHICAL CHANNEL', 'EMPLOYEE PORTAL', 'WORK WITH US'].map(item => (
              <a key={item} href="#" style={{
                display: 'block',
                fontFamily: "'Vogue Sans', 'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#F4F1E9',
                opacity: 0.85,
                textDecoration: 'none',
                transition: 'opacity 0.2s',
                marginBottom: 8,
              }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.85}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Column 4 - Legal Links */}
          <div>
            {['PRIVACY POLICY', 'COOKIES', 'LEGAL NOTICE', 'DATA PROTECTION'].map(item => (
              <a key={item} href="#" style={{
                display: 'block',
                fontFamily: "'Vogue Sans', 'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#F4F1E9',
                opacity: 0.85,
                textDecoration: 'none',
                transition: 'opacity 0.2s',
                marginBottom: 8,
              }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.85}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
