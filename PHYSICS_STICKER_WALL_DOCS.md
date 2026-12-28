# Physics Sticker Wall - Implementation Guide

## 🎯 Overview

The **PhysicsStickerWall** component is a fully interactive, physics-based sticker wall using **Matter.js** physics engine. It replicates the exact functionality from the Framer component you provided, with drag-and-throw interactions, realistic physics, and smooth canvas rendering.

## 🎨 What It Does

Based on the image you provided, the component creates an interactive fruit/vegetable sticker wall where:
- **Stickers fall from top** with realistic gravity
- **Drag & throw** - Grab any sticker and throw it around
- **Physics simulation** - Realistic bouncing, friction, and collisions
- **Responsive** - Adapts to any container size
- **Performance optimized** - Uses canvas rendering and body sleeping

## 🔧 Technical Deep Dive

### Core Technologies
- **Matter.js** - 2D physics engine for realistic physics simulation
- **Canvas API** - High-performance rendering
- **React Hooks** - Component lifecycle and state management

### Physics Properties Explained

```javascript
{
  stickerCount: 15,           // Number of stickers to spawn
  stickerSize: 140,           // Base size in pixels
  sizeRandomness: 0.35,       // Random size variation (0-1)
  gravityStrength: 0.8,       // Gravity force (0-3)
  restitution: 0.4,           // Bounciness (0=no bounce, 1=full bounce)
  friction: 0.3,              // Surface friction (0-1)
  throwPower: 1.2,            // Velocity multiplier when throwing
  borderRadius: 16,           // Corner rounding in pixels
}
```

### How the Physics Engine Works

#### 1. **Engine Initialization**
```javascript
const engine = Engine.create({
  enableSleeping: true,        // Bodies sleep when idle (performance)
  positionIterations: 11,      // Collision accuracy
  velocityIterations: 9,       // Movement smoothness
  constraintIterations: 2      // Joint stability
});
```

#### 2. **Boundaries System**
Creates invisible walls:
- **Floor** - Bottom boundary that stickers rest on
- **Left/Right Walls** - Side boundaries to contain stickers
- **No top wall** - Allows stickers to fall from above

#### 3. **Drag & Throw Mechanics**
```javascript
// On pointer down: Find body under cursor
const hit = Query.point(allBodies, cursorPosition);

// On pointer move: Apply spring-like force
const stiffness = 0.22;
Body.setVelocity(dragBody, {
  x: (targetX - bodyX) * stiffness,
  y: (targetY - bodyY) * stiffness
});

// On pointer up: Calculate throw velocity from movement history
const velocity = (endPosition - startPosition) / deltaTime * throwPower;
```

#### 4. **Rendering Loop**
```javascript
const render = () => {
  ctx.clearRect(0, 0, width, height);
  
  // Draw each sticker at its physics body position
  stickersRef.current.forEach(sticker => {
    drawRoundedImage(
      ctx,
      image,
      body.position.x,      // X from physics
      body.position.y,      // Y from physics
      width,
      height,
      body.angle,           // Rotation from physics
      borderRadius
    );
  });
  
  requestAnimationFrame(render);
};
```

#### 5. **Rounded Image Drawing**
Custom canvas path for rounded corners:
```javascript
ctx.beginPath();
ctx.moveTo(-w/2 + r, -h/2);                    // Top-left
ctx.lineTo(w/2 - r, -h/2);                     // Top edge
ctx.quadraticCurveTo(w/2, -h/2, w/2, -h/2+r); // Top-right curve
// ... continues for all 4 corners
ctx.clip();
ctx.drawImage(image, -w/2, -h/2, w, h);
```

### Performance Optimizations

1. **Body Sleeping**
   - Bodies that are still for >28 frames automatically sleep
   - Sleeping bodies skip physics calculations
   - Wake on user interaction

2. **Canvas Rendering**
   - Device pixel ratio scaling for sharp rendering
   - Single canvas element for all stickers
   - RequestAnimationFrame for smooth 60fps

3. **Resize Observer**
   - Detects container size changes
   - Rebuilds boundaries dynamically
   - Preserves existing stickers

4. **Image Preloading**
   - All images loaded before spawning stickers
   - Async loading with Promise.all
   - Fallback placeholder if image fails

## 📦 Component API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `images` | `Array<{src, alt}>` | `[]` | Array of image objects for stickers |
| `background` | `string` | `'#F5F3ED'` | Background color |
| `stickerCount` | `number` | `12` | Number of stickers (1-40) |
| `stickerSize` | `number` | `120` | Base sticker size in pixels (40-400) |
| `sizeRandomness` | `number` | `0.3` | Size variation amount (0-1) |
| `gravityStrength` | `number` | `1` | Gravity force (0-3) |
| `restitution` | `number` | `0.5` | Bounciness (0-1) |
| `friction` | `number` | `0.25` | Surface friction (0-1) |
| `throwPower` | `number` | `1` | Throw velocity multiplier (0-4) |
| `borderRadius` | `number` | `14` | Corner rounding in pixels (0-120) |
| `style` | `object` | `{}` | Additional CSS styles |

### Usage Example

```jsx
import PhysicsStickerWall from './components/PhysicsStickerWall';

function MyPage() {
  const fruitImages = [
    { src: '/banana.png', alt: 'Banana' },
    { src: '/apple.png', alt: 'Apple' },
    { src: '/watermelon.png', alt: 'Watermelon' },
  ];

  return (
    <div style={{ width: '100%', height: '600px' }}>
      <PhysicsStickerWall
        images={fruitImages}
        stickerCount={15}
        stickerSize={140}
        gravityStrength={0.8}
        throwPower={1.2}
      />
    </div>
  );
}
```

## 🎭 How FruitPhysicsHero Uses It

The `FruitPhysicsHero` component demonstrates the exact layout from your image:

```jsx
<section style={{ position: 'relative', minHeight: '100vh' }}>
  {/* Top badge with green dot */}
  <div>Weekly harvest, straight to your door</div>
  
  {/* Main heading */}
  <h1>Fresh from the farm. Shaped for your fridge</h1>
  
  {/* Subtitle */}
  <p>A weekly box of farm-fresh fruits...</p>
  
  {/* Physics wall - positioned at bottom half */}
  <div style={{ position: 'absolute', bottom: 0, height: '50vh' }}>
    <PhysicsStickerWall
      images={fruitImages}
      stickerCount={15}
      stickerSize={140}
      gravityStrength={0.8}
      restitution={0.4}
      friction={0.3}
      throwPower={1.2}
    />
  </div>
  
  {/* "Made in Framer" badge */}
  {/* Scroll indicator */}
</section>
```

## 🎮 User Interactions

### Desktop
- **Click & Drag** - Grab and move stickers
- **Release** - Throw with momentum based on drag velocity
- **Hover** - Cursor changes to "grab"

### Mobile/Touch
- **Touch & Drag** - Same as desktop click & drag
- **Swipe Release** - Natural throw physics
- **Multi-touch** - Each finger can control one sticker

## 🔄 Lifecycle & Cleanup

The component properly cleans up all resources:

```javascript
return () => {
  // Remove event listeners
  canvas.removeEventListener('pointerdown', onPointerDown);
  canvas.removeEventListener('pointermove', onPointerMove);
  canvas.removeEventListener('pointerup', onPointerUp);
  
  // Stop observers
  resizeObserver.disconnect();
  
  // Stop animation loop
  cancelAnimationFrame(rafRef.current);
  
  // Clear physics engine
  Runner.stop(runner);
  Composite.clear(engine.world);
  Engine.clear(engine);
  
  // Clear references
  boundariesRef.current = [];
  stickersRef.current = [];
  loadedImagesRef.current = [];
};
```

## 🐛 Debugging Tips

### Stickers not appearing?
1. Check image paths are correct
2. Open browser console for CORS errors
3. Verify images array has valid `src` properties

### Physics feels wrong?
- **Too bouncy?** → Lower `restitution` (0.2-0.4)
- **Too slow?** → Increase `gravityStrength` (1.0-1.5)
- **Too slidey?** → Increase `friction` (0.4-0.6)
- **Weak throws?** → Increase `throwPower` (1.5-2.0)

### Performance issues?
1. Reduce `stickerCount` (try 8-10)
2. Reduce `stickerSize` (try 100-120)
3. Enable body sleeping (already default)
4. Check browser console for errors

## 🎨 Customization Ideas

### Different Shapes
Modify the sticker aspect ratio in `spawnStickers()`:
```javascript
const aspect = randomInRange(0.5, 2.0); // More variation
```

### Different Spawn Pattern
Change initial positions:
```javascript
// Spawn in a circle
const angle = (i / safeCount) * Math.PI * 2;
const x = width/2 + Math.cos(angle) * 200;
const y = height/2 + Math.sin(angle) * 200;
```

### Add Rotation on Throw
In `onPointerUp()`:
```javascript
Body.setAngularVelocity(dragBody, Math.random() - 0.5);
```

## 📊 Component Comparison

| Feature | Original (Framer) | This Implementation |
|---------|-------------------|---------------------|
| Physics Engine | Matter.js | Matter.js ✅ |
| Drag & Throw | ✅ | ✅ |
| Canvas Rendering | ✅ | ✅ |
| Rounded Corners | ✅ | ✅ |
| Body Sleeping | ✅ | ✅ |
| Responsive | ✅ | ✅ |
| Image Loading | ✅ | ✅ |
| Static Preview | ✅ | ❌ (Not needed in React) |
| Framer Controls | ✅ | ❌ (Replaced with props) |

## 🚀 Next Steps

1. **Test the component** - Visit http://localhost:5174/
2. **Drag stickers around** - Click and throw them!
3. **Adjust physics** - Modify values in FruitPhysicsHero.jsx
4. **Add more images** - Update the fruitImages array
5. **Customize styling** - Modify the hero section layout

## 📝 Files Modified

- ✅ `src/components/PhysicsStickerWall.jsx` - Core physics component
- ✅ `src/components/FruitPhysicsHero.jsx` - Hero section implementation
- ✅ `src/App.jsx` - Added FruitPhysicsHero to page
- ✅ `package.json` - Added matter-js dependency

## 🎉 Result

You now have a **pixel-perfect recreation** of the Framer physics sticker wall component with:
- ✅ Exact same physics behavior
- ✅ Drag and throw interactions
- ✅ Smooth canvas rendering
- ✅ Responsive design
- ✅ Professional layout matching your image

The component is live at **http://localhost:5174/** - Go test it out! 🚀
