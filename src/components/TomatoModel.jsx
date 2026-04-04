import { useRef, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, PerspectiveCamera } from '@react-three/drei';

function Tomato3D({ scrollProgress }) {
  const { scene } = useGLTF('/tomato_game_ready_asset.glb');
  const modelRef = useRef();

  useEffect(() => {
    if (modelRef.current) {
      // Rotate based on scroll progress (360 degrees = 2 * Math.PI)
      const rotation = scrollProgress * Math.PI * 2;
      modelRef.current.rotation.x = -Math.PI / 2 + rotation;
    }
  }, [scrollProgress]);

  return <primitive ref={modelRef} object={scene} scale={0.055} position={[5, 2, 0]} rotation={[-Math.PI / 2, 0, 0]} />;
}

// Preload the model immediately
useGLTF.preload('/tomato_game_ready_asset.glb');

export default function TomatoModel({ scrollProgress = 0 }) {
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
      <spotLight position={[5, 5, 5]} intensity={2} angle={0.3} penumbra={1} />
      <Suspense fallback={null}>
        <Tomato3D scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  );
}
