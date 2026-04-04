import { Avocado, Mango, Banana } from './FruitSVG';
import Model3D from './Model3D';
import MangoModel from './MangoModel';
import BananaModel from './BananaModel';

export default function HeroSection() {
  return (
    <section style={{
      minHeight: '110vh',
      background: '#F5F3ED',
      position: 'relative',
      overflow: 'visible',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '40px',
      paddingBottom: '100px',
    }}>

      {/* 3D Avocado - left side */}
      <div style={{
        position: 'absolute',
        top: '-5%',
        left: '-5%',
        width: '800px',
        height: '800px',
        zIndex: 5,
      }}>
        <Model3D />
      </div>

      {/* 3D Mango - right side */}
      <div style={{
        position: 'absolute',
        top: '0%',
        right: '0%',
        width: '800px',
        height: '800px',
        zIndex: 5,
      }}>
        <MangoModel />
      </div>

      {/* Text above banana */}
      <div style={{
        position: 'absolute',
        bottom: '28%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: "'Vogue Sans', 'Inter', sans-serif",
          fontSize: '18px',
          fontWeight: 400,
          lineHeight: 1.3,
          color: '#335742',
          maxWidth: '900px',
          margin: '0 auto',
          letterSpacing: '0.03em',
          textTransform: 'uppercase',
        }}>
          <span style={{
            borderBottom: '3px solid #FFE66D',
            paddingBottom: '2px',
          }}>WE ARE EXPERTS IN THE IMPORT</span> AND DISTRIBUTION OF FRESH FRUITS AND<br/>
          VEGETABLES, CONNECTING LOCAL AND INTERNATIONAL PRODUCERS WITH<br/>
          THE MOST DEMANDING MARKETS.
        </p>
      </div>

      {/* 3D Banana - bottom center */}
      <div style={{
        position: 'absolute',
        bottom: '-15%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        height: '500px',
        zIndex: 5,
      }}>
        <BananaModel />
      </div>

      {/* Main content */}
      <div style={{
        position: 'absolute',
        top: '45%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        width: '100%',
        maxWidth: '1200px',
        textAlign: 'center',
      }}>

        {/* Giant curved hero text */}
        <div style={{
          marginBottom: '60px',
        }}>
          <svg viewBox="0 0 1200 400" width="min(1200px, 95vw)" style={{ overflow: 'visible', margin: '0 auto', display: 'block' }}>
            <defs>
              <path id="curve-hero" d="M 150,395 Q 600,145 1050,395"/>
            </defs>
            <text style={{
              fontFamily: "'Monopol', 'Impact', sans-serif",
              fontSize: '230px',
              fontWeight: 300,
              fill: '#335742',
              letterSpacing: '0.03em',
            }}>
              <textPath href="#curve-hero" startOffset="50%" textAnchor="middle">
                ¡DISTRIBUIMOS
              </textPath>
            </text>
          </svg>
          <svg viewBox="0 0 1200 350" width="min(1200px, 95vw)" style={{ overflow: 'visible', margin: '-80px auto 0', display: 'block' }}>
            <defs>
              <path id="curve-hero-2" d="M 150,250 Q 600,40 1050,250"/>
            </defs>
            <text style={{
              fontFamily: "'Monopol', 'Impact', sans-serif",
              fontSize: '230px',
              fontWeight: 300,
              fill: '#335742',
              letterSpacing: '0.05em',
            }}>
              <textPath href="#curve-hero-2" startOffset="50%" textAnchor="middle">
                FRESCURA!
              </textPath>
            </text>
          </svg>
        </div>

        {/* Sub headline */}
        <div style={{
          marginTop: '40px',
        }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.8,
            color: '#335742',
            maxWidth: '600px',
            margin: '0 auto',
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
          }}>
            
          </p>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '-120px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}>
          <span style={{
            fontFamily: "'Vogue Sans', 'Inter', sans-serif",
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#335742',
            opacity: 0.6,
          }}>SCROLL</span>
          <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
            <path d="M10 5 L10 25 M10 25 L5 20 M10 25 L15 20" stroke="#335742" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
