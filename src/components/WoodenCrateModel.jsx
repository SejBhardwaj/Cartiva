import { useRef, useState } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function WoodenCrateModel({ scrollProgress = 0 }) {
  const { scene } = useGLTF('/ikea_wooden_crate.glb');
  const groupRef = useRef();
  const rollRotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  
  // Load fruit textures
  const cherryTexture = useTexture('/bunch-red-cherries-white-background-Photoroom.png');
  const fruit2Texture = useTexture('/f531ac74-19ea-45d7-ad8c-cf2d8444e0a6-Photoroom.png');
  const fruit3Texture = useTexture('/eee3a750-bcbe-4066-ad34-eee0a7e3e2d1-Photoroom.png');

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Floating animation
    const floatOffset = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    groupRef.current.position.y = floatOffset;

    // Smooth SWIRL animation - 360 degrees spin when scrollProgress reaches 0.7-0.95
    if (scrollProgress >= 0.7) {
      const rollProgress = Math.min((scrollProgress - 0.7) / 0.25, 1); // 0 to 1 over 0.7 to 0.95 range (longer duration)
      // Smoothstep easing for butter-smooth animation
      const smoothProgress = rollProgress * rollProgress * (3 - 2 * rollProgress);
      targetRotationRef.current = smoothProgress * Math.PI * 2; // Full 360 degree swirl
    } else {
      targetRotationRef.current = 0;
    }

    // Lerp for extra smoothness
    rollRotationRef.current += (targetRotationRef.current - rollRotationRef.current) * 0.1;
    groupRef.current.rotation.y = rollRotationRef.current; // Swirl around Y-axis (vertical spin)
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene.clone()} scale={0.0148} position={[0, 0, 0]} rotation={[Math.PI / 8, 0, Math.PI / 16]} />
      
      {/* TOP ROW - Random positions and sizes */}
      <mesh position={[-0.7, 1.5, 0.3]} rotation={[0, 0, 0.2]}>
        <planeGeometry args={[2.3, 2.3]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[0.1, 1.6, 0.1]} rotation={[0, 0, -0.3]}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshBasicMaterial 
          map={fruit2Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[0.6, 1.4, 0.25]} rotation={[0, 0, 0.15]}>
        <planeGeometry args={[2.1, 2.1]} />
        <meshBasicMaterial 
          map={fruit3Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[-0.2, 1.55, -0.15]} rotation={[0, 0, -0.2]}>
        <planeGeometry args={[1.8, 1.8]} />
        <meshBasicMaterial 
          map={fruit2Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.85}
        />
      </mesh>
      
      <mesh position={[0.45, 1.5, -0.25]} rotation={[0, 0, 0.25]}>
        <planeGeometry args={[2.0, 2.0]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.85}
        />
      </mesh>
      
      {/* MIDDLE ROW - Random positions */}
      <mesh position={[-0.5, 1.1, 0.2]} rotation={[0, 0, -0.15]}>
        <planeGeometry args={[2.0, 2.0]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[0.3, 1.05, 0.15]} rotation={[0, 0, 0.2]}>
        <planeGeometry args={[1.7, 1.7]} />
        <meshBasicMaterial 
          map={fruit2Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[-0.65, 0.95, 0.25]} rotation={[0, 0, 0.1]}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshBasicMaterial 
          map={fruit3Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[0.55, 1.0, -0.2]} rotation={[0, 0, -0.25]}>
        <planeGeometry args={[1.8, 1.8]} />
        <meshBasicMaterial 
          map={fruit3Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.9}
        />
      </mesh>
      
      <mesh position={[0, 1.08, -0.18]} rotation={[0, 0, 0.18]}>
        <planeGeometry args={[1.85, 1.85]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.9}
        />
      </mesh>
      
      <mesh position={[-0.25, 1.12, -0.1]} rotation={[0, 0, -0.12]}>
        <planeGeometry args={[1.6, 1.6]} />
        <meshBasicMaterial 
          map={fruit2Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.88}
        />
      </mesh>
      
      {/* BOTTOM ROW - Random positions */}
      <mesh position={[-0.6, 0.7, 0.22]} rotation={[0, 0, 0.15]}>
        <planeGeometry args={[1.7, 1.7]} />
        <meshBasicMaterial 
          map={fruit2Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[0.35, 0.65, 0.18]} rotation={[0, 0, -0.2]}>
        <planeGeometry args={[1.75, 1.75]} />
        <meshBasicMaterial 
          map={fruit3Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[-0.15, 0.68, 0.25]} rotation={[0, 0, 0.1]}>
        <planeGeometry args={[1.65, 1.65]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <mesh position={[0.1, 0.72, -0.22]} rotation={[0, 0, -0.18]}>
        <planeGeometry args={[1.6, 1.6]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.9}
        />
      </mesh>
      
      <mesh position={[0.5, 0.7, -0.15]} rotation={[0, 0, 0.22]}>
        <planeGeometry args={[1.55, 1.55]} />
        <meshBasicMaterial 
          map={fruit2Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.88}
        />
      </mesh>
      
      <mesh position={[-0.4, 0.75, -0.2]} rotation={[0, 0, -0.15]}>
        <planeGeometry args={[1.7, 1.7]} />
        <meshBasicMaterial 
          map={fruit3Texture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
          opacity={0.85}
        />
      </mesh>
      
      {/* NEW cherry on the left */}
      <mesh position={[-0.85, 1.45, 0.18]} rotation={[0, 0, 0.15]}>
        <planeGeometry args={[2.1, 2.1]} />
        <meshBasicMaterial 
          map={cherryTexture} 
          transparent={true} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <directionalLight position={[-5, 3, -5]} intensity={1} />
      <pointLight position={[0, 5, 0]} intensity={1} />
    </group>
  );
}

// Preload the model
useGLTF.preload('/ikea_wooden_crate.glb');
