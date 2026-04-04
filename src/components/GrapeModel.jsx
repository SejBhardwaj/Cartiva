import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Grape() {
  const { scene } = useGLTF('/3d_grape_cluster.glb');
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
      scale={3.2} 
      position={[0, 0, 0]}
      rotation={[0, 0, Math.PI / 5]}
    />
  );
}

// Preload the model
useGLTF.preload('/3d_grape_cluster.glb');

export default function GrapeModel() {
  return (
    <div style={{
      position: 'absolute',
      width: '400px',
      height: '400px',
      top: '-460px',
      left: '-280px',
      pointerEvents: 'none',
      zIndex: 0,
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <directionalLight position={[-5, 5, 5]} intensity={1} />
        <pointLight position={[0, 5, 5]} intensity={1} />
        <Grape />
      </Canvas>
    </div>
  );
}
