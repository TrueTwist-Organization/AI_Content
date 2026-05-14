"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, Sphere } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";

function NebulaParticles() {
  const { theme } = useTheme();
  const count = 40;
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 30;
      p[i * 3 + 1] = (Math.random() - 0.5) * 20;
      p[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return p;
  }, []);

  const meshRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color={theme.primary}
        transparent
        opacity={0.3}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingGlows() {
  const { theme } = useTheme();
  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[2, 32, 32]} position={[-10, 5, -10]}>
          <meshBasicMaterial color={theme.primary} transparent opacity={0.08} />
        </Sphere>
      </Float>
      <Float speed={3} rotationIntensity={0.5} floatIntensity={1.5}>
        <Sphere args={[4, 32, 32]} position={[12, -8, -15]}>
          <meshBasicMaterial color={theme.primary} transparent opacity={0.05} />
        </Sphere>
      </Float>
    </group>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none transition-colors duration-700" style={{ backgroundColor: 'var(--background)' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <NebulaParticles />
        <FloatingGlows />
      </Canvas>
    </div>
  );
}
