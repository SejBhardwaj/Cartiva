export default function FruitBasket({ scrollProgress = 0 }) {
  // Calculate position based on scroll
  const progress = Math.max(0, Math.min(1, scrollProgress));
  const smoothProgress = progress * progress * (3 - 2 * progress);
  
  // Basket moves DOWN (from top to bottom) as you scroll DOWN
  const yPosition = 10 + (smoothProgress * 60); // Start at 10%, move down to 70%
  
  return (
    <div style={{
      position: 'absolute',
      left: '50%',
      top: `${yPosition}%`,
      transform: 'translate(-50%, -50%) rotateX(20deg) rotateZ(-15deg)',
      transformStyle: 'preserve-3d',
      width: '1000px',
      height: '500px',
      zIndex: 2,
    }}>
      {/* Basket illustration - Tilted perspective like in image */}
      <svg width="1000" height="500" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Gradients for 3D depth */}
          <linearGradient id="frontGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f0f0f0" />
          </linearGradient>
          <linearGradient id="leftGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8e8e8" />
            <stop offset="100%" stopColor="#f5f5f5" />
          </linearGradient>
          <linearGradient id="rightGradient" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#e8e8e8" />
            <stop offset="100%" stopColor="#f5f5f5" />
          </linearGradient>
          <linearGradient id="topGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fafafa" />
            <stop offset="100%" stopColor="#f0f0f0" />
          </linearGradient>
          <linearGradient id="bottomGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0e0e0" />
            <stop offset="100%" stopColor="#d0d0d0" />
          </linearGradient>
          <linearGradient id="innerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f8f8f8" />
            <stop offset="100%" stopColor="#ececec" />
          </linearGradient>
        </defs>
        
        {/* Bottom base - with 3D bevel */}
        <path d="M 220 420 L 780 420 L 820 450 L 180 450 Z" fill="#e8e8e8" stroke="#b0b0b0" strokeWidth="1.5"/>
        
        {/* Bottom front edge bevel */}
        <path d="M 220 420 L 780 420 L 780 425 L 220 425 Z" fill="#d0d0d0"/>
        
        {/* Front panel */}
        <path d="M 220 250 L 780 250 L 780 420 L 220 420 Z" fill="#ffffff" stroke="#b0b0b0" strokeWidth="1.5"/>
        
        {/* Front panel left edge bevel */}
        <path d="M 220 250 L 225 252 L 225 422 L 220 420 Z" fill="#f0f0f0"/>
        
        {/* Front panel right edge bevel */}
        <path d="M 780 250 L 775 252 L 775 422 L 780 420 Z" fill="#f0f0f0"/>
        
        {/* Left side panel */}
        <path d="M 220 250 L 180 270 L 180 450 L 220 420 Z" fill="#e8e8e8" stroke="#b0b0b0" strokeWidth="1.5"/>
        
        {/* Left side top bevel */}
        <path d="M 220 250 L 180 270 L 180 275 L 220 255 Z" fill="#f5f5f5"/>
        
        {/* Right side panel */}
        <path d="M 780 250 L 820 270 L 820 450 L 780 420 Z" fill="#e8e8e8" stroke="#b0b0b0" strokeWidth="1.5"/>
        
        {/* Right side top bevel */}
        <path d="M 780 250 L 820 270 L 820 275 L 780 255 Z" fill="#f5f5f5"/>
        
        {/* Top opening surface */}
        <path d="M 220 250 L 180 230 L 820 230 L 780 250 Z" fill="#f8f8f8" stroke="#b0b0b0" strokeWidth="1.5"/>
        
        {/* Top surface front bevel */}
        <path d="M 220 250 L 225 252 L 775 252 L 780 250 Z" fill="#ffffff"/>
        
        {/* Inner back wall */}
        <path d="M 180 230 L 820 230 L 820 270 L 180 270 Z" fill="#ececec" stroke="#b0b0b0" strokeWidth="1"/>
        
        {/* Inner back wall bottom bevel */}
        <path d="M 180 270 L 820 270 L 820 275 L 180 275 Z" fill="#e0e0e0"/>
        
        {/* Horizontal slats on front */}
        <line x1="220" y1="300" x2="780" y2="300" stroke="#a0a0a0" strokeWidth="2"/>
        <line x1="220" y1="350" x2="780" y2="350" stroke="#a0a0a0" strokeWidth="2"/>
        <line x1="220" y1="385" x2="780" y2="385" stroke="#a0a0a0" strokeWidth="2"/>
        
        {/* Vertical dividers */}
        <line x1="407" y1="230" x2="407" y2="420" stroke="#a0a0a0" strokeWidth="2"/>
        <line x1="593" y1="230" x2="593" y2="420" stroke="#a0a0a0" strokeWidth="2"/>
        
        {/* Handle cutouts */}
        <ellipse cx="200" cy="335" rx="8" ry="20" fill="#a0a0a0"/>
        <ellipse cx="199" cy="334" rx="7" ry="18" fill="#888888"/>
        
        <ellipse cx="800" cy="335" rx="8" ry="20" fill="#a0a0a0"/>
        <ellipse cx="801" cy="334" rx="7" ry="18" fill="#888888"/>
        
        {/* Wood grain */}
        <line x1="220" y1="275" x2="780" y2="275" stroke="#d0d0d0" strokeWidth="0.5" opacity="0.5"/>
        <line x1="220" y1="325" x2="780" y2="325" stroke="#d0d0d0" strokeWidth="0.5" opacity="0.5"/>
        <line x1="220" y1="370" x2="780" y2="370" stroke="#d0d0d0" strokeWidth="0.5" opacity="0.5"/>
        
        {/* Bottom slats */}
        <line x1="180" y1="440" x2="820" y2="440" stroke="#a0a0a0" strokeWidth="1.5" opacity="0.7"/>
      </svg>
      
      {/* Shadow */}
      <div style={{
        position: 'absolute',
        bottom: '-30px',
        left: '10%',
        width: '80%',
        height: '30px',
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
        filter: 'blur(15px)',
      }}/>
    </div>
  );
}
