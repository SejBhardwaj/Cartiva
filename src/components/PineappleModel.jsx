import { useRef, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, PerspectiveCamera } from '@react-three/drei';

function Pineapple3D({ scrollProgress }) {
  const { scene } = useGLTF('/pineapple_model_dslr.glb');
  const modelRef = useRef();

  useEffect(() => {
    if (modelRef.current) {
      // Start moving only after 20% scroll progress (when second text appears)
      const delayedProgress = Math.max(0, (scrollProgress - 0.2) / 0.8);
      // Move diagonally left and upwards as scroll progresses - slower movement
      const moveX = -delayedProgress * 0.8; // Move left slowly
      const moveY = delayedProgress * 0.5; // Move up slowly
      modelRef.current.position.set(0 + moveX, 4.2 + moveY, 0);
    }
  }, [scrollProgress]);

  return <primitive ref={modelRef} object={scene} scale={0.52} position={[0, 4.2, 0]} rotation={[0, 0, 0]} />;
}

// Preload the model immediately
useGLTF.preload('/pineapple_model_dslr.glb');

export default function PineappleModel({ scrollProgress = 0 }) {
  return (
    <Canvas
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
      <ambientLight intensity={2} />
      <directionalLight position={[10, 10, 5]} intensity={3} />
      <directionalLight position={[-10, -10, -5]} intensity={1} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#ffffff" />
      <spotLight position={[-5, 5, 5]} intensity={2} angle={0.3} penumbra={1} />
      <Suspense fallback={null}>
        <Pineapple3D scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  );
}
