import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { checkWebGLSupport, useIsTouchDevice, useReducedMotion } from '../hooks/useCapabilities';

/* ---------- WebGL Error Boundary ---------- */
class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_err: Error, _info: ErrorInfo) {
    // Graceful CSS fallback handles unavailable WebGL contexts silently
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* ---------- 3D Neural Core Scene ---------- */
const NeuralCoreMesh: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 75 : 150;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.32;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY + t * 0.1, 0.05);
    }
    if (outerRef.current) {
      outerRef.current.rotation.y += clampedDelta * 0.16;
      outerRef.current.rotation.z -= clampedDelta * 0.08;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += clampedDelta * 0.3;
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= clampedDelta * 0.24;
      ring2Ref.current.rotation.y = Math.PI / 3 + Math.cos(t * 0.4) * 0.12;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= clampedDelta * 0.04;
    }
  });

  return (
    <group ref={groupRef} scale={isMobile ? 0.78 : 1}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.55}>
        {/* Inner Quantum Sphere */}
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#2563eb"
            emissiveIntensity={0.75}
            roughness={0.22}
            metalness={0.82}
          />
        </mesh>

        {/* Outer Neural Wireframe */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.05, 0.022, 12, 72]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.7} />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.45, 0.018, 12, 72]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.55} />
        </mesh>
      </Float>

      {/* Neural Particle Cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#67e8f9"
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>
    </group>
  );
};

/* ---------- CSS/SVG Fallback When WebGL Is Unavailable ---------- */
const NeuralCssFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
      <div className="absolute inset-0 animate-spin-slow rounded-full border border-cyan-400/35 border-t-cyan-400" />
      <div
        className="absolute inset-6 animate-spin-slow rounded-full border border-purple-500/35 border-b-purple-400"
        style={{ animationDirection: 'reverse', animationDuration: '12s' }}
      />
      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/40 bg-slate-950/80 font-mono text-xs uppercase tracking-widest text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.28)]">
        AI.CORE
      </div>
    </div>
  </div>
);

export const HeroCanvas3D: React.FC = () => {
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [inView, setInView] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setWebglAvailable(checkWebGLSupport());
  }, []);

  // Pause 3D render loop automatically once scrolled past Hero section
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglAvailable || reducedMotion) {
    return <NeuralCssFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<NeuralCssFallback />}>
      <div ref={wrapRef} className="h-full w-full">
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          dpr={isTouch ? 1 : [1, 1.35]}
          gl={{ antialias: !isTouch, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[5, 5, 5]} intensity={2.2} color="#38bdf8" />
          <pointLight position={[-5, -4, 3]} intensity={1.8} color="#a855f7" />
          <Suspense fallback={null}>
            <NeuralCoreMesh isMobile={isTouch} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
