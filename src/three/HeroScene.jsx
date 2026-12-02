
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Sparkles,
  Torus,
  OrbitControls,
} from "@react-three/drei";

// 1. Automatically rotating metallic object
function MetallicCore() {
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.x += delta * 0.15;

      // Floating animation
      coreRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.2) * 0.12;
    }
  });

  return (
    <group ref={coreRef}>
      <mesh>
        <torusKnotGeometry args={[1, 0.32, 180, 32, 2, 5]} />

        <meshPhysicalMaterial
          color="#a78bfa"
          metalness={0.95}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive="#32106b"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

// 2. Independently rotating neon rings
function AnimatedRings() {
  const ringsRef = useRef();

  useFrame((state, delta) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.y += delta * 0.12;
      ringsRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group ref={ringsRef}>
      <Torus args={[1.9, 0.012, 16, 120]}>
        <meshBasicMaterial color="#a855f7" />
      </Torus>

      <Torus
        args={[2.2, 0.009, 16, 120]}
        rotation={[1, 0.5, 0]}
      >
        <meshBasicMaterial color="#22d3ee" />
      </Torus>

      <Torus
        args={[2.45, 0.008, 16, 120]}
        rotation={[0.5, 1, 0]}
      >
        <meshBasicMaterial color="#8b5cf6" />
      </Torus>
    </group>
  );
}

// 3. Complete 3D scene
function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />

      <pointLight
        position={[3, 3, 4]}
        intensity={35}
        color="#a855f7"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={30}
        color="#22d3ee"
      />

      <pointLight
        position={[0, 4, -3]}
        intensity={25}
        color="#ffffff"
      />

      <MetallicCore />
      <AnimatedRings />

      <Sparkles
        count={120}
        scale={7}
        size={2}
        speed={0.5}
        color="#c4b5fd"
      />
    </>
  );
}

// 4. Main Hero 3D component
export default function HeroScene() {
  return (
    <div className="hero-scene">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 45,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <Scene />

        {/* Mouse drag controls */}
        <OrbitControls
          makeDefault
          enableRotate={true}
          enableZoom={false}
          enablePan={false}
          enableDamping={true}
          dampingFactor={0.08}
          rotateSpeed={0.8}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
