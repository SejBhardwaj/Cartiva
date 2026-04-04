import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Pomegranate() {
  const { scene } = useGLTF('/pomegranate.glb');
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
      scale={0.3} 
      position={[2, 0, 0]}
      rotation={[0, Math.PI / 4, 0]}
    />
  );
}

// Preload the model
useGLTF.preload('/pomegranate.glb');

export default function PomegranateModel() {
  return (
    <div style={{
      position: 'absolute',
      width: '400px',
      height: '400px',
      top: '100px',
      left: '200px',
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
        <Pomegranate />
      </Canvas>
    </div>
  );
}
