import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "../../lib/scrollState";

// Flowing particles representing product flow / logistic routes.
export const FlowParticles = ({ count = 1200, accent = "#005ce6" }) => {
  const ref = useRef();

  const { positions, speeds, radii } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const radii = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 5;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(a) * r;
      speeds[i] = 0.2 + Math.random() * 0.8;
      radii[i] = r;
    }
    return { positions, speeds, radii };
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const flow = 0.4 + scrollState.journeyProgress * 2.2;
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const a = Math.atan2(arr[idx + 2], arr[idx]) + delta * speeds[i] * 0.15 * flow;
      const r = radii[i];
      arr[idx] = Math.cos(a) * r;
      arr[idx + 2] = Math.sin(a) * r;
      arr[idx + 1] += Math.sin(t * speeds[i] + i) * 0.002;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = t * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color={accent}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};
