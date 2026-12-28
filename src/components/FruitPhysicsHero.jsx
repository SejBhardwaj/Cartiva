import PhysicsStickerWall from './PhysicsStickerWall';

export default function FruitPhysicsHero() {
  // Fruit pod images - these wrap around 3D cubes
  const fruitImages = [
    { src: '/9ca58245-8f34-49fd-bc5f-f265da2a0c0a-Photoroom.png', alt: 'Banana Pod' },
    { src: '/6d4e0761-a014-42cc-8090-5a26c33e8cee-Photoroom.png', alt: 'Pineapple Pod' },
    { src: '/bunch-red-cherries-white-background-Photoroom.png', alt: 'Strawberry Pod' },
    { src: '/brown-coco-fresh-ripe-sliced-nut-Photoroom.png', alt: 'Coconut Pod' },
    { src: '/f531ac74-19ea-45d7-ad8c-cf2d8444e0a6-Photoroom.png', alt: 'Dragon Fruit Pod' },
    { src: '/32da2a2c-c289-4a47-aa1a-eb15dfe7d6b1-Photoroom.png', alt: 'Mango Pod' },
    { src: '/eee3a750-bcbe-4066-ad34-eee0a7e3e2d1-Photoroom.png', alt: 'Blueberry Pod' },
    { src: '/9ca58245-8f34-49fd-bc5f-f265da2a0c0a-Photoroom.png', alt: 'Banana Pod 2' },
    { src: '/6d4e0761-a014-42cc-8090-5a26c33e8cee-Photoroom.png', alt: 'Pineapple Pod 2' },
    { src: '/bunch-red-cherries-white-background-Photoroom.png', alt: 'Cherry Pod' },
    { src: '/brown-coco-fresh-ripe-sliced-nut-Photoroom.png', alt: 'Watermelon Pod' },
    { src: '/f531ac74-19ea-45d7-ad8c-cf2d8444e0a6-Photoroom.png', alt: 'Pomegranate Pod' },
    { src: '/32da2a2c-c289-4a47-aa1a-eb15dfe7d6b1-Photoroom.png', alt: 'Peach Pod' },
    { src: '/eee3a750-bcbe-4066-ad34-eee0a7e3e2d1-Photoroom.png', alt: 'Kiwi Pod' },
    { src: '/9ca58245-8f34-49fd-bc5f-f265da2a0c0a-Photoroom.png', alt: 'Lemon Pod' },
  ];

  return (
    <section style={{
      minHeight: '100vh',
      background: '#F5F3ED',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 20px',
    }}>
      
      {/* Top Badge */}
      <div style={{
        position: 'absolute',
        top: '60px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'transparent',
      }}>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#4CAF50',
        }} />
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '14px',
          fontWeight: 400,
          color: '#335742',
          letterSpacing: '0.02em',
        }}>
          Weekly harvest, straight to your door
        </span>
      </div>

      {/* Main Heading */}
      <div style={{
        position: 'relative',
        zIndex: 20,
        textAlign: 'center',
        marginBottom: '30px',
        maxWidth: '900px',
      }}>
        <h1 style={{
          fontFamily: "'Monopol', 'Impact', sans-serif",
          fontSize: 'clamp(48px, 8vw, 120px)',
          fontWeight: 300,
          lineHeight: 1.1,
          color: '#1a1a1a',
          margin: 0,
          letterSpacing: '-0.02em',
        }}>
          Fresh from the farm.
        </h1>
        <h2 style={{
          fontFamily: "'Monopol', 'Impact', sans-serif",
          fontSize: 'clamp(48px, 8vw, 120px)',
          fontWeight: 300,
          lineHeight: 1.1,
          color: '#1a1a1a',
          margin: 0,
          letterSpacing: '-0.02em',
        }}>
          Shaped <span style={{ fontStyle: 'italic' }}>for your</span> fridge
        </h2>
      </div>

      {/* Subtitle */}
      <p style={{
        position: 'relative',
        zIndex: 20,
        fontFamily: "'Inter', sans-serif",
        fontSize: '16px',
        fontWeight: 400,
        lineHeight: 1.6,
        color: '#335742',
        maxWidth: '600px',
        textAlign: 'center',
        margin: '0 auto 60px',
        letterSpacing: '0.01em',
      }}>
        A weekly box of farm-fresh fruits and vegetables, packed<br />
        neatly, delivered quickly.
      </p>

      {/* Physics Fruit Pods - Full Width */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '55vh',
        zIndex: 10,
        pointerEvents: 'all',
      }}>
        <PhysicsStickerWall
          images={fruitImages}
          background="transparent"
          stickerCount={15}
          stickerSize={120}
          sizeRandomness={0.3}
          gravityStrength={1}
          restitution={0.5}
          friction={0.25}
          throwPower={1}
          borderRadius={14}
        />
      </div>

      {/* "Made in Framer" Badge - Bottom Right */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        right: '30px',
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'white',
        padding: '8px 16px',
        borderRadius: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 0L10.5 5.5L16 8L10.5 10.5L8 16L5.5 10.5L0 8L5.5 5.5L8 0Z" fill="#0099FF"/>
        </svg>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '13px',
          fontWeight: 500,
          color: '#1a1a1a',
        }}>
          Made in Framer
        </span>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
      }}>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '12px',
          fontWeight: 500,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#335742',
          opacity: 0.5,
        }}>
          Drag & Throw
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path 
            d="M8 4 L8 20 M8 20 L4 16 M8 20 L12 16" 
            stroke="#335742" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            opacity="0.5"
          />
        </svg>
      </div>
    </section>
  );
}
