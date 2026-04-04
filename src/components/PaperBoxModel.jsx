import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function PaperBox({ scrollProgress }) {
  const { scene } = useGLTF('/paper_box.glb');
  const modelRef = useRef();
  const floatRef = useRef(0);

  useFrame(() => {
    if (modelRef.current) {
      floatRef.current += 0.01;
      const floatY = Math.sin(floatRef.current) * 0.2;
      const scrollY = 2 - (scrollProgress * 4); // Start at top (2), move to middle (-2)
      modelRef.current.position.y = scrollY + floatY;
    }
  });

  return (
    <primitive 
      ref={modelRef}
      object={scene} 
      scale={1.1} 
      position={[0, -1, 0]}
      rotation={[Math.PI / 6, 0, 0]}
    />
  );
}

// Preload the model
useGLTF.preload('/paper_box.glb');

export default function PaperBoxModel({ scrollProgress = 0 }) {
  return (
    <div style={{
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: '0',
      left: '0',
      pointerEvents: 'none',
      zIndex: 1,
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <directionalLight position={[-5, 5, 5]} intensity={1} />
        <pointLight position={[0, 5, 5]} intensity={1} />
        <PaperBox scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
