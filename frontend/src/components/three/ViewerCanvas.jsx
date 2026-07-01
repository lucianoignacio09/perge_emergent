import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, Edges, Float } from "@react-three/drei";

// Abstract configurable industrial unit (pump/module) used in product + explorer views.
const Unit = ({ accent = "#005ce6", spin = true }) => {
  const g = useRef();
  useFrame((s, d) => {
    if (g.current && spin) g.current.rotation.y += d * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group ref={g} scale={1.1}>
        {/* Base */}
        <mesh position={[0, -1.05, 0]} castShadow>
          <boxGeometry args={[2.1, 0.3, 1.4]} />
          <meshPhysicalMaterial color="#1b1e23" metalness={0.9} roughness={0.4} />
          <Edges threshold={15} color="#3a4350" />
        </mesh>
        {/* Pump body */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.62, 0.62, 1.5, 48]} />
          <meshPhysicalMaterial color="#22262d" metalness={0.95} roughness={0.3} clearcoat={0.5} />
        </mesh>
        {/* Accent collar */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.16, 48]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} metalness={0.6} roughness={0.3} toneMapped={false} />
        </mesh>
        {/* Motor on top */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.7, 0.5, 0.7]} />
          <meshPhysicalMaterial color="#2a2e35" metalness={0.85} roughness={0.45} />
          <Edges threshold={15} color="#454f5c" />
        </mesh>
        {/* Inlet pipe */}
        <mesh position={[0.95, -0.2, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.9, 24]} />
          <meshPhysicalMaterial color="#31363f" metalness={0.9} roughness={0.35} />
        </mesh>
        <mesh position={[1.4, -0.2, 0]}>
          <torusGeometry args={[0.05, 0.18, 12, 24]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} toneMapped={false} />
        </mesh>
        {/* Outlet pipe */}
        <mesh position={[-0.2, 0.75, 0.55]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.7, 24]} />
          <meshPhysicalMaterial color="#31363f" metalness={0.9} roughness={0.35} />
        </mesh>
      </group>
    </Float>
  );
};

export const ViewerCanvas = ({ accent = "#005ce6", autoRotate = true, mobile = false }) => {
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [3.2, 1.6, 3.4], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      data-testid="viewer-canvas"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.25} />
        <spotLight position={[5, 6, 4]} angle={0.5} penumbra={1} intensity={90} color="#cfe2ff" />
        <pointLight position={[-4, 1, -3]} intensity={20} color={accent} />
        <Environment resolution={96}>
          <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 4, -5]} scale={[8, 5, 1]} />
          <Lightformer form="rect" intensity={2.4} color={accent} position={[-4, 0, 3]} scale={[5, 4, 1]} />
        </Environment>
        <Unit accent={accent} spin={autoRotate} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minDistance={3}
          maxDistance={7}
          autoRotate={autoRotate}
          autoRotateSpeed={0.6}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Suspense>
    </Canvas>
  );
};
