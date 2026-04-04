// Ultra-detailed SVG fruit illustrations

export function Avocado({ size = 200, className = '' }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="avocado-outer" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#4a7c5c"/>
          <stop offset="40%" stopColor="#2d5e36"/>
          <stop offset="100%" stopColor="#1a3a20"/>
        </radialGradient>
        <radialGradient id="avocado-inner" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#f5e6a3"/>
          <stop offset="35%" stopColor="#d4b84a"/>
          <stop offset="75%" stopColor="#b8942a"/>
          <stop offset="100%" stopColor="#8c6c1a"/>
        </radialGradient>
        <radialGradient id="avocado-flesh" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#e8f5c0"/>
          <stop offset="40%" stopColor="#c8e87a"/>
          <stop offset="75%" stopColor="#a0c840"/>
          <stop offset="100%" stopColor="#7aaa28"/>
        </radialGradient>
        <radialGradient id="avocado-seed" cx="40%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#c8905a"/>
          <stop offset="50%" stopColor="#8b5e30"/>
          <stop offset="100%" stopColor="#5a3a18"/>
        </radialGradient>
        <filter id="avocado-shadow">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      {/* Outer skin */}
      <ellipse cx="100" cy="145" rx="72" ry="88" fill="url(#avocado-outer)"/>
      {/* Top narrow part */}
      <path d="M 78 100 Q 85 30 100 15 Q 115 30 122 100" fill="url(#avocado-outer)" stroke="none"/>
      <ellipse cx="100" cy="145" rx="72" ry="88" fill="url(#avocado-outer)"/>
      <path d="M75,130 Q100,30 100,18 Q100,30 125,130" fill="url(#avocado-outer)"/>

      {/* Skin texture bumps */}
      <ellipse cx="80" cy="110" rx="4" ry="3" fill="rgba(0,0,0,0.08)"/>
      <ellipse cx="120" cy="105" rx="3" ry="2.5" fill="rgba(0,0,0,0.07)"/>
      <ellipse cx="70" cy="145" rx="3.5" ry="2.5" fill="rgba(0,0,0,0.07)"/>
      <ellipse cx="130" cy="155" rx="3" ry="2.5" fill="rgba(0,0,0,0.07)"/>
      <ellipse cx="85" cy="175" rx="3" ry="2.5" fill="rgba(0,0,0,0.07)"/>
      <ellipse cx="115" cy="180" rx="3" ry="2.5" fill="rgba(0,0,0,0.07)"/>
      <ellipse cx="100" cy="200" rx="3.5" ry="2.5" fill="rgba(0,0,0,0.07)"/>
      <ellipse cx="75" cy="190" rx="3" ry="2.5" fill="rgba(0,0,0,0.06)"/>
      <ellipse cx="125" cy="140" rx="3" ry="2.5" fill="rgba(0,0,0,0.06)"/>

      {/* Inner flesh - cut half */}
      <ellipse cx="100" cy="148" rx="55" ry="68" fill="url(#avocado-flesh)"/>
      <path d="M 68,120 Q 100,45 100,25 Q 100,45 132,120" fill="url(#avocado-flesh)"/>

      {/* Flesh highlight */}
      <ellipse cx="88" cy="120" rx="12" ry="18" fill="rgba(255,255,255,0.25)" transform="rotate(-10, 88, 120)"/>

      {/* Seed */}
      <ellipse cx="100" cy="155" rx="28" ry="33" fill="url(#avocado-seed)"/>
      {/* Seed highlight */}
      <ellipse cx="91" cy="143" rx="8" ry="10" fill="rgba(255,255,255,0.2)" transform="rotate(-15, 91, 143)"/>
      {/* Seed shadow line */}
      <path d="M 82 165 Q 100 175 118 165" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none"/>

      {/* Skin shine */}
      <ellipse cx="82" cy="90" rx="10" ry="18" fill="rgba(255,255,255,0.12)" transform="rotate(-15, 82, 90)"/>

      {/* Stem */}
      <path d="M 96,18 Q 98,8 100,5 Q 102,8 104,18" fill="#5a4a2a" stroke="none"/>
    </svg>
  );
}

export function Mango({ size = 200, className = '' }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="mango-main" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFE066"/>
          <stop offset="30%" stopColor="#FFB627"/>
          <stop offset="65%" stopColor="#FF8C00"/>
          <stop offset="100%" stopColor="#E05800"/>
        </radialGradient>
        <radialGradient id="mango-blush" cx="65%" cy="25%" r="45%">
          <stop offset="0%" stopColor="#FF4500" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="#FF4500" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="mango-green" cx="35%" cy="20%" r="30%">
          <stop offset="0%" stopColor="#4a9a3a" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#4a9a3a" stopOpacity="0"/>
        </radialGradient>
        <filter id="mango-glow">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      {/* Main mango body */}
      <path d="M 100,195 Q 28,175 22,120 Q 16,65 55,35 Q 75,20 100,22 Q 130,20 150,38 Q 182,65 178,120 Q 174,170 100,195 Z" fill="url(#mango-main)"/>

      {/* Red blush */}
      <path d="M 100,195 Q 28,175 22,120 Q 16,65 55,35 Q 75,20 100,22 Q 130,20 150,38 Q 182,65 178,120 Q 174,170 100,195 Z" fill="url(#mango-blush)"/>

      {/* Green near stem */}
      <path d="M 100,195 Q 28,175 22,120 Q 16,65 55,35 Q 75,20 100,22 Q 130,20 150,38 Q 182,65 178,120 Q 174,170 100,195 Z" fill="url(#mango-green)"/>

      {/* Highlight - main */}
      <ellipse cx="72" cy="70" rx="22" ry="32" fill="rgba(255,255,255,0.3)" transform="rotate(-25, 72, 70)"/>
      {/* Highlight - small */}
      <ellipse cx="58" cy="55" rx="8" ry="12" fill="rgba(255,255,255,0.4)" transform="rotate(-30, 58, 55)"/>

      {/* Skin texture lines */}
      <path d="M 35,90 Q 55,80 65,95" stroke="rgba(200,80,0,0.15)" strokeWidth="1.5" fill="none"/>
      <path d="M 160,85 Q 150,75 140,88" stroke="rgba(200,80,0,0.15)" strokeWidth="1.5" fill="none"/>

      {/* Stem */}
      <path d="M 95,23 Q 92,8 95,4 Q 100,1 105,4 Q 108,8 105,23" fill="#3a5a20"/>
      {/* Leaf */}
      <path d="M 100,8 Q 115,2 125,12 Q 120,20 100,15 Z" fill="#4a7a28"/>
      <path d="M 100,8 Q 85,2 78,14 Q 84,20 100,15 Z" fill="#5a8a30"/>

      {/* Bottom shadow line */}
      <path d="M 55,185 Q 100,200 145,185" stroke="rgba(120,40,0,0.2)" strokeWidth="2" fill="none"/>
    </svg>
  );
}

export function Banana({ size = 200, className = '' }) {
  return (
    <svg width={size * 1.4} height={size} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="banana-main" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0A0"/>
          <stop offset="30%" stopColor="#FFE033"/>
          <stop offset="70%" stopColor="#F5C800"/>
          <stop offset="100%" stopColor="#D4A000"/>
        </linearGradient>
        <linearGradient id="banana-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C8900A" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#C8900A" stopOpacity="0"/>
        </linearGradient>
        <radialGradient id="banana-highlight" cx="45%" cy="25%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>

      {/* Banana body - curved */}
      <path d="M 240,30 Q 270,35 272,55 Q 274,75 255,88 Q 230,102 190,108 Q 150,115 115,120 Q 75,126 50,140 Q 25,155 18,175 Q 12,192 22,195 Q 32,198 38,185 Q 48,165 75,150 Q 105,136 140,128 Q 175,120 212,112 Q 245,104 262,88 Q 280,70 276,48 Q 272,26 255,20 Q 244,15 238,22 Z" fill="url(#banana-main)"/>

      {/* Bottom curve shadow */}
      <path d="M 240,30 Q 270,35 272,55 Q 274,75 255,88 Q 230,102 190,108 Q 150,115 115,120 Q 75,126 50,140 Q 25,155 18,175 Q 12,192 22,195 Q 32,198 38,185 Q 48,165 75,150 Q 105,136 140,128 Q 175,120 212,112 Q 245,104 262,88 Q 280,70 276,48 Q 272,26 255,20 Q 244,15 238,22 Z" fill="url(#banana-shadow)"/>

      {/* Top highlight */}
      <path d="M 238,24 Q 268,32 270,52 Q 271,65 260,75 Q 245,88 220,98" stroke="rgba(255,255,255,0.55)" strokeWidth="6" fill="none" strokeLinecap="round"/>

      {/* Rib lines */}
      <path d="M 200,22 Q 195,50 190,75 Q 185,100 182,110" stroke="rgba(180,130,0,0.35)" strokeWidth="1.5" fill="none"/>
      <path d="M 150,30 Q 145,60 142,85 Q 138,108 136,120" stroke="rgba(180,130,0,0.3)" strokeWidth="1.5" fill="none"/>
      <path d="M 100,50 Q 96,78 93,100 Q 90,118 88,130" stroke="rgba(180,130,0,0.25)" strokeWidth="1.5" fill="none"/>

      {/* Tips */}
      <path d="M 238,22 Q 248,14 252,18 Q 256,22 248,28 Z" fill="#8B7000"/>
      <path d="M 22,195 Q 16,200 12,196 Q 9,190 16,186 Z" fill="#8B7000"/>

      {/* Bottom shine */}
      <path d="M 220,108 Q 200,118 180,124 Q 150,132 120,138" stroke="rgba(255,255,255,0.3)" strokeWidth="4" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function Lemon({ size = 150, className = '' }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 150 128" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="lemon-main" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FFF5A0"/>
          <stop offset="35%" stopColor="#FFE827"/>
          <stop offset="75%" stopColor="#F5C800"/>
          <stop offset="100%" stopColor="#D4A800"/>
        </radialGradient>
        <radialGradient id="lemon-shade" cx="70%" cy="70%" r="50%">
          <stop offset="0%" stopColor="rgba(180,110,0,0.3)"/>
          <stop offset="100%" stopColor="rgba(180,110,0,0)"/>
        </radialGradient>
      </defs>

      {/* Lemon body */}
      <path d="M 75,118 Q 8,110 5,68 Q 2,28 35,12 Q 52,5 75,8 Q 98,5 115,12 Q 148,28 145,68 Q 142,110 75,118 Z" fill="url(#lemon-main)"/>
      <path d="M 75,118 Q 8,110 5,68 Q 2,28 35,12 Q 52,5 75,8 Q 98,5 115,12 Q 148,28 145,68 Q 142,110 75,118 Z" fill="url(#lemon-shade)"/>

      {/* Surface texture - dots */}
      {[...Array(25)].map((_, i) => (
        <circle key={i}
          cx={20 + (i % 5) * 25 + (Math.floor(i/5) % 2) * 12}
          cy={20 + Math.floor(i/5) * 20}
          r="1.2"
          fill="rgba(180,110,0,0.2)"
        />
      ))}

      {/* Highlight */}
      <ellipse cx="52" cy="40" rx="18" ry="22" fill="rgba(255,255,255,0.35)" transform="rotate(-20, 52, 40)"/>

      {/* Tips */}
      <path d="M 75,8 Q 72,0 75,−3 Q 78,0 75,8" fill="#C8A800"/>
      <path d="M 75,118 Q 72,125 70,126 Q 72,122 75,118 Z" fill="#C8A800"/>
      <path d="M 75,118 Q 78,125 80,126 Q 78,122 75,118 Z" fill="#C8A800"/>
    </svg>
  );
}

export function Strawberry({ size = 130, className = '' }) {
  return (
    <svg width={size * 0.85} height={size} viewBox="0 0 110 130" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="straw-main" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FF8A8A"/>
          <stop offset="40%" stopColor="#FF3838"/>
          <stop offset="80%" stopColor="#CC1818"/>
          <stop offset="100%" stopColor="#AA0808"/>
        </radialGradient>
        <radialGradient id="straw-shade" cx="70%" cy="75%" r="45%">
          <stop offset="0%" stopColor="rgba(100,0,0,0.3)"/>
          <stop offset="100%" stopColor="rgba(100,0,0,0)"/>
        </radialGradient>
      </defs>

      {/* Leaves */}
      <path d="M 55,28 Q 38,5 28,18 Q 35,28 55,28 Z" fill="#2a7a30"/>
      <path d="M 55,28 Q 72,5 82,18 Q 75,28 55,28 Z" fill="#348a3a"/>
      <path d="M 55,28 Q 42,10 55,5 Q 68,10 55,28 Z" fill="#2a7a30"/>
      <path d="M 55,28 Q 22,15 20,28 Q 30,32 55,28 Z" fill="#3a9040"/>
      <path d="M 55,28 Q 88,15 90,28 Q 80,32 55,28 Z" fill="#2d8035"/>

      {/* Berry body */}
      <path d="M 55,120 Q 10,100 8,72 Q 6,45 25,32 Q 38,25 55,28 Q 72,25 85,32 Q 104,45 102,72 Q 100,100 55,120 Z" fill="url(#straw-main)"/>
      <path d="M 55,120 Q 10,100 8,72 Q 6,45 25,32 Q 38,25 55,28 Q 72,25 85,32 Q 104,45 102,72 Q 100,100 55,120 Z" fill="url(#straw-shade)"/>

      {/* Seeds */}
      {[
        [45, 48], [65, 44], [55, 60], [38, 62], [72, 62],
        [30, 78], [55, 80], [80, 76], [42, 94], [68, 92],
        [55, 108], [32, 55], [78, 52]
      ].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2.5" ry="3.5" fill="rgba(255,230,180,0.9)" transform={`rotate(-15, ${cx}, ${cy})`}/>
      ))}

      {/* Highlight */}
      <ellipse cx="38" cy="55" rx="12" ry="18" fill="rgba(255,255,255,0.28)" transform="rotate(-20, 38, 55)"/>
    </svg>
  );
}

export function Lime({ size = 130, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="lime-main" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#c8f060"/>
          <stop offset="40%" stopColor="#88cc20"/>
          <stop offset="80%" stopColor="#5aaa18"/>
          <stop offset="100%" stopColor="#388a08"/>
        </radialGradient>
        <radialGradient id="lime-shade" cx="68%" cy="68%" r="48%">
          <stop offset="0%" stopColor="rgba(20,80,0,0.3)"/>
          <stop offset="100%" stopColor="rgba(20,80,0,0)"/>
        </radialGradient>
      </defs>
      <circle cx="65" cy="65" r="58" fill="url(#lime-main)"/>
      <circle cx="65" cy="65" r="58" fill="url(#lime-shade)"/>

      {/* Surface texture */}
      {[...Array(30)].map((_, i) => (
        <circle key={i}
          cx={15 + (i % 6) * 18 + (Math.floor(i/6) % 2) * 9}
          cy={15 + Math.floor(i/6) * 18}
          r="1"
          fill="rgba(20,80,0,0.18)"
        />
      ))}

      {/* Highlight */}
      <ellipse cx="44" cy="38" rx="16" ry="20" fill="rgba(255,255,255,0.3)" transform="rotate(-20, 44, 38)"/>

      {/* Stem mark */}
      <circle cx="65" cy="10" r="4" fill="#2a6a10"/>
    </svg>
  );
}

export function Pineapple({ size = 200, className = '' }) {
  return (
    <svg width={size * 0.7} height={size} viewBox="0 0 140 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="pine-main" cx="38%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#FFE070"/>
          <stop offset="40%" stopColor="#FFB520"/>
          <stop offset="80%" stopColor="#E09010"/>
          <stop offset="100%" stopColor="#C07000"/>
        </radialGradient>
        <linearGradient id="pine-shadow" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(150,70,0,0.2)"/>
          <stop offset="100%" stopColor="rgba(150,70,0,0.4)"/>
        </linearGradient>
      </defs>

      {/* Crown leaves */}
      <path d="M 70,52 Q 55,18 48,5 Q 60,20 70,52 Z" fill="#1a7a20"/>
      <path d="M 70,52 Q 82,15 88,3 Q 78,18 70,52 Z" fill="#228a2a"/>
      <path d="M 70,52 Q 60,22 52,12 Q 63,25 70,52 Z" fill="#1a7a20"/>
      <path d="M 70,52 Q 80,25 92,18 Q 80,28 70,52 Z" fill="#1e8424"/>
      <path d="M 70,52 Q 68,18 65,8 Q 68,22 70,52 Z" fill="#228a2a"/>
      <path d="M 70,52 Q 72,18 75,8 Q 72,22 70,52 Z" fill="#1a7a20"/>
      <path d="M 70,52 Q 42,25 38,15 Q 52,28 70,52 Z" fill="#1e8424"/>
      <path d="M 70,52 Q 98,28 102,18 Q 88,32 70,52 Z" fill="#228a2a"/>

      {/* Pineapple body */}
      <ellipse cx="70" cy="130" rx="50" ry="65" fill="url(#pine-main)"/>
      <ellipse cx="70" cy="130" rx="50" ry="65" fill="url(#pine-shadow)"/>

      {/* Diamond pattern */}
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 5 }, (_, col) => {
          const x = 28 + col * 22 + (row % 2) * 11;
          const y = 70 + row * 18;
          return (
            <path key={`${row}-${col}`}
              d={`M ${x},${y} L ${x+9},${y+8} L ${x},${y+16} L ${x-9},${y+8} Z`}
              fill="none"
              stroke="rgba(150,80,0,0.3)"
              strokeWidth="1.2"
            />
          );
        })
      )}

      {/* Scales/eyes */}
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 5 }, (_, col) => {
          const x = 28 + col * 22 + (row % 2) * 11;
          const y = 70 + row * 18;
          if (x > 22 && x < 118 && y < 190) {
            return <ellipse key={`e-${row}-${col}`} cx={x} cy={y+2} rx="3.5" ry="2" fill="rgba(180,100,0,0.25)"/>;
          }
          return null;
        })
      )}

      {/* Highlight */}
      <ellipse cx="50" cy="95" rx="14" ry="22" fill="rgba(255,255,255,0.22)" transform="rotate(-15, 50, 95)"/>
    </svg>
  );
}

export function Orange({ size = 150, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="orange-main" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FFD080"/>
          <stop offset="35%" stopColor="#FF9020"/>
          <stop offset="75%" stopColor="#E86010"/>
          <stop offset="100%" stopColor="#C04800"/>
        </radialGradient>
        <radialGradient id="orange-shade" cx="70%" cy="70%" r="48%">
          <stop offset="0%" stopColor="rgba(150,50,0,0.3)"/>
          <stop offset="100%" stopColor="rgba(150,50,0,0)"/>
        </radialGradient>
      </defs>
      <circle cx="75" cy="75" r="67" fill="url(#orange-main)"/>
      <circle cx="75" cy="75" r="67" fill="url(#orange-shade)"/>

      {/* Peel texture */}
      {[...Array(35)].map((_, i) => (
        <circle key={i}
          cx={12 + (i % 7) * 18 + (Math.floor(i/7) % 2) * 9}
          cy={12 + Math.floor(i/7) * 18}
          r="1.3"
          fill="rgba(150,50,0,0.18)"
        />
      ))}

      {/* Highlight */}
      <ellipse cx="50" cy="42" rx="18" ry="22" fill="rgba(255,255,255,0.32)" transform="rotate(-20, 50, 42)"/>

      {/* Navel */}
      <circle cx="75" cy="130" r="8" fill="rgba(150,50,0,0.2)" stroke="rgba(150,50,0,0.3)" strokeWidth="1"/>
      <circle cx="75" cy="130" r="4" fill="rgba(150,50,0,0.3)"/>

      {/* Stem */}
      <path d="M 70,10 Q 72,4 75,3 Q 78,4 80,10" fill="#3a6a20"/>
      <path d="M 75,8 Q 80,2 85,5 Q 88,10 75,12 Z" fill="#4a7a28"/>
    </svg>
  );
}
