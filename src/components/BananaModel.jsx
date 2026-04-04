import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, PerspectiveCamera } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

function Banana3D() {
  const { scene } = useGLTF('/banana_-_take_2.glb');
  const modelRef = useRef();
  const floatRef = useRef(0);

  useFrame((state) => {
    if (modelRef.current) {
      floatRef.current += 0.01;
      modelRef.current.position.y = Math.sin(floatRef.current) * 0.3;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={2} position={[0, 0, 0]} rotation={[0, Math.PI / 6, 0]} />;
}

// Preload the model immediately
useGLTF.preload('/banana_-_take_2.glb');

export default function BananaModel() {
  return (
    <Canvas
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 5]} intensity={1} />
      <Suspense fallback={null}>
        <Banana3D />
      </Suspense>
    </Canvas>
  );
}
