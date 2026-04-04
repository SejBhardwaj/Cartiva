import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Blueberries() {
  const { scene } = useGLTF('/blueberries.glb');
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
      scale={3.7} 
      position={[0, 0, 0]}
      rotation={[Math.PI / 3, -Math.PI / 1.5, 0]}
    />
  );
}

// Preload the model
useGLTF.preload('/blueberries.glb');

export default function BlueberriesModel() {
  return (
    <div style={{
      position: 'absolute',
      width: '400px',
      height: '400px',
      top: '20px',
      left: '40px',
      pointerEvents: 'none',
      zIndex: 0,
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={1.3} />
        <directionalLight position={[-5, 5, 5]} intensity={0.8} />
        <pointLight position={[0, 5, 5]} intensity={0.8} />
        <Blueberries />
      </Canvas>
    </div>
  );
}
