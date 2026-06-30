import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Edges } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "../../lib/scrollState";

// A stylized industrial module that assembles/transforms across journey stages.
export const ModuleObject = ({ accent = "#005ce6", interactive = true, quality = "high" }) => {
  const group = useRef();
  const core = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const greebles = useRef([]);
  const emissiveMat = useRef();

  const greeblePositions = [
    [0.0, 0.62, 0.62, 0.9, 0.18, 0.45],
    [0.55, -0.4, 0.62, 0.35, 0.35, 0.35],
    [-0.55, 0.2, 0.62, 0.4, 0.7, 0.3],
    [0.62, 0.45, -0.2, 0.18, 0.18, 0.5],
    [-0.62, -0.45, 0.2, 0.18, 0.5, 0.5],
    [0.0, -0.62, -0.4, 0.6, 0.18, 0.4],
  ];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollState.journeyProgress;
    if (!group.current) return;

    // Mouse parallax
    const mx = interactive ? scrollState.mouseX : 0;
    const my = interactive ? scrollState.mouseY : 0;

    // Continuous rotation + scroll-driven orbit
    const targetRotY = t * 0.12 + p * Math.PI * 2.2 + mx * 0.4;
    const targetRotX = Math.sin(t * 0.3) * 0.06 - my * 0.25 + p * 0.4;
    group.current.rotation.y += (targetRotY - group.current.rotation.y) * Math.min(1, delta * 3);
    group.current.rotation.x += (targetRotX - group.current.rotation.x) * Math.min(1, delta * 3);

    // Float
    group.current.position.y = Math.sin(t * 0.8) * 0.08;

    // Assembly: greebles extrude based on progress (stages 02-05)
    const assemble = THREE.MathUtils.clamp((p - 0.15) / 0.55, 0, 1);
    greebles.current.forEach((g, i) => {
      if (!g) return;
      const dir = greeblePositions[i];
      const base = 0.45;
      const offset = base + assemble * 0.35;
      g.position.set(dir[0] * offset, dir[1] * offset, dir[2] * offset);
      g.scale.setScalar(0.5 + assemble * 0.6);
    });

    // Emissive pulse intensifies toward delivery
    if (emissiveMat.current) {
      emissiveMat.current.emissiveIntensity = 0.6 + Math.sin(t * 2) * 0.25 + p * 2.2;
    }

    if (ringA.current) ringA.current.rotation.z += delta * 0.4;
    if (ringB.current) ringB.current.rotation.x += delta * 0.25;
  });

  const metalProps = {
    metalness: 0.92,
    roughness: 0.34,
    envMapIntensity: 1.1,
  };

  return (
    <group ref={group} dispose={null} scale={1.15}>
      {/* Core block */}
      <RoundedBox ref={core} args={[1.2, 1.2, 1.2]} radius={0.06} smoothness={4} castShadow>
        <meshPhysicalMaterial color="#1c1f24" {...metalProps} clearcoat={0.4} clearcoatRoughness={0.5} />
        <Edges threshold={15} color={accent} />
      </RoundedBox>

      {/* Emissive seam strip */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.24, 0.07, 1.24]} />
        <meshStandardMaterial
          ref={emissiveMat}
          color={accent}
          emissive={accent}
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>

      {/* Greeble modules */}
      {greeblePositions.map((g, i) => (
        <mesh key={i} ref={(el) => (greebles.current[i] = el)} castShadow>
          <boxGeometry args={[g[3], g[4], g[5]]} />
          <meshPhysicalMaterial color="#2a2e35" metalness={0.85} roughness={0.4} />
          <Edges threshold={15} color="#3a4350" />
        </mesh>
      ))}

      {/* Orbiting technical rings (skip on low quality) */}
      {quality !== "low" && (
        <>
          <mesh ref={ringA} rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[1.55, 0.012, 8, 96]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
          <mesh ref={ringB} rotation={[0, Math.PI / 3, 0]}>
            <torusGeometry args={[1.75, 0.008, 8, 96]} />
            <meshStandardMaterial color="#ffffff" emissive="#9ec5ff" emissiveIntensity={0.6} toneMapped={false} />
          </mesh>
        </>
      )}
    </group>
  );
};
