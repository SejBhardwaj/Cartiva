import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOnGreenSection, setIsOnGreenSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('nav');
      if (!navbar) return;

      const navbarRect = navbar.getBoundingClientRect();
      const navbarCenter = navbarRect.top + navbarRect.height / 2;

      // Check if navbar is over green sections (ManifestoSection or Footer)
      const greenSections = document.querySelectorAll('section, footer');
      let isOverGreen = false;

      greenSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const bgColor = window.getComputedStyle(section).backgroundColor;
        
        // Check if section has green background (#2F5D46)
        if (bgColor === 'rgb(47, 93, 70)' || bgColor === '#2F5D46') {
          if (navbarCenter >= rect.top && navbarCenter <= rect.bottom) {
            isOverGreen = true;
          }
        }
      });

      setIsOnGreenSection(isOverGreen);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColor = isOnGreenSection ? '#F4F1E9' : '#335742';

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'transparent',
        height: '70px',
        transition: 'color 0.3s ease',
      }}
    >
      {/* Left - US */}
      <div style={{
        flex: 1,
        textAlign: 'left',
        paddingLeft: '20px',
      }}>
        <a href="#" style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '22px',
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textColor,
          textDecoration: 'none',
          WebkitTextStroke: `1px ${textColor}`,
          paintOrder: 'stroke fill',
          transition: 'color 0.3s ease, -webkit-text-stroke 0.3s ease',
        }}>
          US
        </a>
      </div>

      {/* Center Left - SERVICES */}
      <div style={{
        flex: 1,
        textAlign: 'center',
      }}>
        <a href="#" style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '22px',
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textColor,
          textDecoration: 'none',
          WebkitTextStroke: `1px ${textColor}`,
          paintOrder: 'stroke fill',
          transition: 'color 0.3s ease, -webkit-text-stroke 0.3s ease',
        }}>
          SERVICES
        </a>
      </div>

      {/* Center - GREEN BARGOSA */}
      <div style={{
        flex: 2,
        textAlign: 'center',
      }}>
        <span style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontWeight: 600,
          fontSize: '24px',
          letterSpacing: '0.2em',
          color: textColor,
          textTransform: 'uppercase',
          WebkitTextStroke: `1px ${textColor}`,
          paintOrder: 'stroke fill',
          transition: 'color 0.3s ease, -webkit-text-stroke 0.3s ease',
        }}>
          GREEN BARGOSA
        </span>
      </div>

      {/* Center Right - ECOLOGICAL */}
      <div style={{
        flex: 1,
        textAlign: 'center',
      }}>
        <a href="#" style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '22px',
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textColor,
          textDecoration: 'none',
          WebkitTextStroke: `1px ${textColor}`,
          paintOrder: 'stroke fill',
          transition: 'color 0.3s ease, -webkit-text-stroke 0.3s ease',
        }}>
          ECOLOGICAL
        </a>
      </div>

      {/* Right - BRANDS */}
      <div style={{
        flex: 1,
        textAlign: 'right',
        paddingRight: '20px',
      }}>
        <a href="#" style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '22px',
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textColor,
          textDecoration: 'none',
          WebkitTextStroke: `1px ${textColor}`,
          paintOrder: 'stroke fill',
          transition: 'color 0.3s ease, -webkit-text-stroke 0.3s ease',
        }}>
          BRANDS
        </a>
      </div>
    </nav>
  );
}
