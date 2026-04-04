import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function DragonFruit() {
  const { scene } = useGLTF('/dragon_fruit.glb');
  const modelRef = useRef();
  const floatRef = useRef(0);

  useFrame(() => {
    if (modelRef.current) {
      floatRef.current += 0.01;
      modelRef.current.position.y = Math.sin(floatRef.current) * 0.3;
    }
  });

  return (
    <primitive 
      ref={modelRef}
      object={scene} 
      scale={6.2} 
      position={[0, 0, 0]}
      rotation={[0, 0, Math.PI / 6]}
    />
  );
}

// Preload the model
useGLTF.preload('/dragon_fruit.glb');

export default function DragonFruitModel() {
  return (
    <div style={{
      position: 'absolute',
      width: '400px',
      height: '400px',
      top: '0px',
      left: '-440px',
      pointerEvents: 'none',
      zIndex: 0,
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, -5, -5]} intensity={1} />
        <spotLight position={[10, 10, 10]} angle={0.3} intensity={1.5} />
        <DragonFruit />
      </Canvas>
    </div>
  );
}
