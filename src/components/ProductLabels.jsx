import { useEffect, useRef } from 'react';
import Barcode from './Barcode';
import AppleModel from './AppleModel';
import BlueberriesModel from './BlueberriesModel';
import DragonFruitModel from './DragonFruitModel';
import GrapeModel from './GrapeModel';

function RecyclingIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7 19H4.5C3.1 19 2 17.9 2 16.5v-2C2 13.1 3.1 12 4.5 12H6l2-3.5L10 12h1.5" stroke="#2F5D46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
      <path d="M17 5h2.5C20.9 5 22 6.1 22 7.5v2C22 10.9 20.9 12 19.5 12H18l-2 3.5L14 12h-1.5" stroke="#2F5D46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
      <path d="M12 2l2.5 4H9.5L12 2z" stroke="#2F5D46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
      <path d="M12 22l-2.5-4h5L12 22z" stroke="#2F5D46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
    </svg>
  );
}

function LeafIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 13 C3 13 4 6 10 4 C13 3 14 3 14 3 C14 3 14 4 13 7 C11 13 5 14 3 13Z" fill="none" stroke="#2F5D46" strokeWidth="1.2" opacity="0.6"/>
      <path d="M3 13 L8 8" stroke="#2F5D46" strokeWidth="1.2" opacity="0.6"/>
    </svg>
  );
}

const products = [
  {
    name: 'Canary Islands Banana',
    code: 'BAN-CI-001',
  },
  {
    name: 'Red Pepper',
    code: 'PEP-RD-002',
  },
  {
    name: 'Mango F',
    code: 'MNG-F-003',
  },
  {
    name: 'Avocado',
    code: 'AVD-004',
  },
];

function LabelCard({ product, index }) {
  const { name, code } = product;

  return (
    <div
      className="reveal label-card"
      style={{
        transitionDelay: `${index * 0.12}s`,
        background: 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(25px) saturate(180%)',
        WebkitBackdropFilter: 'blur(25px) saturate(180%)',
        border: '2px solid rgba(47, 93, 70, 0.3)',
        borderRadius: 16,
        padding: '24px 28px',
        position: 'relative',
        cursor: 'pointer',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        minHeight: 'auto',
        maxWidth: '260px',
        width: '100%',
        aspectRatio: '1 / 1',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0',
        boxShadow: '0 8px 32px 0 rgba(47, 93, 70, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.5)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(47,93,70,0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.6)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(47, 93, 70, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.5)';
      }}
    >
      {/* GB Logo */}
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 64,
        fontWeight: 400,
        color: '#2F5D46',
        letterSpacing: '0.02em',
        borderBottom: '1.5px solid #2F5D46',
        paddingBottom: 16,
        marginBottom: 16,
        lineHeight: 1,
      }}>
        GB
      </div>

      {/* Product Name */}
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        color: '#2F5D46',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderBottom: '1.5px solid #2F5D46',
        paddingBottom: 16,
        marginBottom: 16,
        lineHeight: 1.3,
      }}>
        {name}
      </div>

      {/* Barcode */}
      <div style={{
        borderBottom: '1.5px solid #2F5D46',
        paddingBottom: 16,
        marginBottom: 16,
        display: 'flex',
        justifyContent: 'center',
      }}>
        <Barcode width={160} height={60}/>
      </div>

      {/* Bottom icons row */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 20,
        paddingTop: 4,
      }}>
        <RecyclingIcon size={40}/>
        <LeafIcon size={32}/>
      </div>
    </div>
  );
}

export default function ProductLabels() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach(el => {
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

  return (
    <section ref={sectionRef} style={{
      background: '#F5F3ED',
      padding: '120px 80px 200px',
      position: 'relative',
      minHeight: '120vh',
    }}>
      <div style={{ 
        maxWidth: 1600, 
        margin: '0 auto',
        position: 'relative',
        height: '100%',
      }}>
        {/* Product cards - custom positioned layout */}
        <div style={{
          position: 'relative',
          height: '100%',
          minHeight: '1000px',
        }}>
          {/* Card 1 - Top Center (Banana) with Apple behind */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2,
          }}>
            <LabelCard product={products[0]} index={0}/>
          </div>
          
          {/* Apple Model behind first card */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1,
          }}>
            <AppleModel />
          </div>

          {/* Card 2 - Left Middle (Red Pepper) */}
          <div style={{
            position: 'absolute',
            top: '300px',
            left: '0',
            zIndex: 2,
          }}>
            <LabelCard product={products[1]} index={1}/>
          </div>
          
          {/* Blueberries Model behind second card */}
          <div style={{
            position: 'absolute',
            top: '300px',
            left: '0',
            zIndex: 1,
          }}>
            <BlueberriesModel />
          </div>

          {/* Card 3 - Right Middle (Mango) */}
          <div style={{
            position: 'absolute',
            top: '280px',
            right: '0',
            zIndex: 2,
          }}>
            <LabelCard product={products[2]} index={2}/>
          </div>
          
          {/* Dragon Fruit Model behind third card */}
          <div style={{
            position: 'absolute',
            top: '280px',
            right: '0',
            zIndex: 1,
          }}>
            <DragonFruitModel />
          </div>

          {/* Card 4 - Bottom Center-Right (Avocado) */}
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '50%',
            transform: 'translateX(-20%)',
            zIndex: 2,
          }}>
            <LabelCard product={products[3]} index={3}/>
          </div>
          
          {/* Grape Model behind fourth card */}
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '50%',
            transform: 'translateX(-20%)',
            zIndex: 1,
          }}>
            <GrapeModel />
          </div>
        </div>
      </div>
    </section>
  );
}
