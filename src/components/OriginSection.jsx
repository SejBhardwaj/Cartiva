import { useEffect, useRef } from 'react';
import { Mango, Avocado, Lime } from './FruitSVG';

function WorldMap() {
  return (
    <svg viewBox="0 0 800 420" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.12 }}>
      {/* Simplified world map paths */}
      {/* Americas */}
      <path d="M 100,80 L 140,60 L 165,70 L 175,90 L 170,120 L 155,140 L 160,170 L 150,200 L 140,230 L 145,270 L 130,300 L 120,330 L 100,350 L 90,330 L 80,300 L 75,260 L 85,230 L 80,190 L 90,160 L 85,130 L 95,100 Z" fill="#2F5D46"/>
      <path d="M 130,80 L 155,65 L 195,60 L 220,75 L 215,100 L 200,115 L 175,120 L 155,140 L 145,155 L 130,140 L 120,115 L 125,90 Z" fill="#2F5D46"/>

      {/* Europe */}
      <path d="M 340,60 L 370,50 L 410,55 L 440,70 L 445,95 L 425,105 L 405,100 L 385,110 L 365,105 L 345,90 Z" fill="#2F5D46"/>
      <path d="M 370,105 L 400,100 L 420,110 L 415,130 L 395,140 L 370,130 Z" fill="#2F5D46"/>

      {/* Africa */}
      <path d="M 360,145 L 395,140 L 430,150 L 445,175 L 450,210 L 445,250 L 430,290 L 410,320 L 390,330 L 370,320 L 350,285 L 345,245 L 348,205 L 355,170 Z" fill="#2F5D46"/>

      {/* Asia */}
      <path d="M 440,55 L 510,45 L 570,50 L 620,65 L 650,80 L 660,110 L 645,130 L 610,140 L 570,135 L 530,130 L 490,120 L 455,105 L 445,85 Z" fill="#2F5D46"/>
      <path d="M 555,135 L 600,140 L 640,155 L 650,175 L 635,195 L 610,200 L 580,190 L 555,175 L 545,155 Z" fill="#2F5D46"/>

      {/* Australia */}
      <path d="M 600,240 L 645,235 L 685,250 L 695,275 L 685,300 L 660,315 L 630,310 L 605,290 L 595,265 Z" fill="#2F5D46"/>

      {/* Export route lines */}
      <path d="M 145,200 Q 260,160 360,175" stroke="#2F5D46" strokeWidth="1.5" strokeDasharray="4,4"/>
      <path d="M 145,200 Q 220,280 360,200" stroke="#2F5D46" strokeWidth="1.5" strokeDasharray="4,4"/>
      <path d="M 145,200 Q 350,120 490,120" stroke="#2F5D46" strokeWidth="1.5" strokeDasharray="4,4"/>
      <path d="M 145,200 Q 400,200 620,270" stroke="#2F5D46" strokeWidth="1.5" strokeDasharray="4,4"/>

      {/* Origin dot - South America */}
      <circle cx="145" cy="200" r="6" fill="#2F5D46"/>
      <circle cx="145" cy="200" r="12" fill="none" stroke="#2F5D46" strokeWidth="1.5" opacity="0.5"/>

      {/* Destination dots */}
      <circle cx="390" cy="175" r="4" fill="#2F5D46" opacity="0.7"/>
      <circle cx="360" cy="200" r="4" fill="#2F5D46" opacity="0.7"/>
      <circle cx="490" cy="120" r="4" fill="#2F5D46" opacity="0.7"/>
      <circle cx="620" cy="270" r="4" fill="#2F5D46" opacity="0.7"/>
    </svg>
  );
}

export default function OriginSection() {
  const sectionRef = useRef(null);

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

  const origins = [
    { country: 'Peru', products: 'Avocado, Mango, Lucuma', flag: '🇵🇪', area: 'South America' },
    { country: 'Mexico', products: 'Mango, Lime, Papaya', flag: '🇲🇽', area: 'North America' },
    { country: 'Brazil', products: 'Orange, Papaya, Passion Fruit', flag: '🇧🇷', area: 'South America' },
    { country: 'Ecuador', products: 'Banana, Pineapple, Mango', flag: '🇪🇨', area: 'South America' },
    { country: 'Colombia', products: 'Banana, Guava, Tamarind', flag: '🇨🇴', area: 'South America' },
  ];

  return (
    <section ref={sectionRef} style={{
      background: '#F4F1E9',
      padding: '100px 60px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Floating fruits */}
      <div style={{ position: 'absolute', bottom: 80, right: 40, zIndex: 1 }}>
        <div className="animate-float-slow fruit-shadow-sm" style={{ '--rot': '-22deg' }}>
          <Mango size={130}/>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 100, left: 20, zIndex: 1 }}>
        <div className="animate-float-fast fruit-shadow-sm" style={{ '--rot': '18deg' }}>
          <Lime size={90}/>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2 }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

          {/* Left: text & origins list */}
          <div>
            <div className="reveal-left" style={{ transitionDelay: '0s', marginBottom: 8 }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#2F5D46',
                opacity: 0.5,
              }}>
                Source Origins
              </span>
            </div>

            <div className="reveal-left" style={{ transitionDelay: '0.1s', marginBottom: 48 }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(44px, 5.5vw, 72px)',
                fontWeight: 900,
                color: '#2F5D46',
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
              }}>
                Rooted in<br/>
                <em>Latin America</em>
              </h2>
            </div>

            <div className="reveal-left" style={{ transitionDelay: '0.2s', marginBottom: 40 }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                lineHeight: 1.75,
                color: '#2F5D46',
                opacity: 0.6,
                maxWidth: 400,
              }}>
                Our sourcing network spans five Latin American nations, each chosen for their unique microclimates, soil richness, and expert agricultural traditions.
              </p>
            </div>

            {/* Origins list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {origins.map((origin, i) => (
                <div
                  key={origin.country}
                  className="reveal"
                  style={{
                    transitionDelay: `${0.1 + i * 0.08}s`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 0',
                    borderBottom: '1px solid rgba(47,93,70,0.1)',
                    cursor: 'pointer',
                    transition: 'padding-left 0.3s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.paddingLeft = '8px'}
                  onMouseLeave={e => e.currentTarget.style.paddingLeft = '0'}
                >
                  <span style={{ fontSize: 22 }}>{origin.flag}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#2F5D46',
                      }}>
                        {origin.country}
                      </span>
                      <span style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 9,
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#2F5D46',
                        opacity: 0.35,
                      }}>
                        {origin.area}
                      </span>
                    </div>
                    <div style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      color: '#2F5D46',
                      opacity: 0.5,
                      marginTop: 3,
                    }}>
                      {origin.products}
                    </div>
                  </div>
                  <div style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    border: '1.5px solid rgba(47,93,70,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M 1 4 L 7 4 M 4 1 L 7 4 L 4 7" stroke="#2F5D46" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map */}
          <div className="reveal-right" style={{ transitionDelay: '0.2s' }}>
            <div style={{
              border: '1px solid rgba(47,93,70,0.12)',
              borderRadius: 4,
              padding: 24,
              position: 'relative',
              background: 'rgba(47,93,70,0.02)',
            }}>
              <div style={{
                position: 'absolute',
                top: 16,
                left: 16,
                fontFamily: "'Inter', sans-serif",
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#2F5D46',
                opacity: 0.4,
              }}>
                Export Network · 2024
              </div>
              <WorldMap/>
              <div style={{
                display: 'flex',
                gap: 20,
                marginTop: 16,
                justifyContent: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#2F5D46', border: '1.5px solid #2F5D46' }}/>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: '#2F5D46', opacity: 0.5, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Origin</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 24, height: 1, background: '#2F5D46', opacity: 0.4 }}/>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: '#2F5D46', opacity: 0.5, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Export Route</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
