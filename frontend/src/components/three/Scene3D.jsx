import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { ModuleObject } from "./ModuleObject";
import { FlowParticles } from "./FlowParticles";
import { scrollState } from "../../lib/scrollState";

const Rig = () => {
  const { camera } = useThree();
  const vec = useRef(new THREE.Vector3());
  useFrame((state, delta) => {
    const p = scrollState.journeyProgress;
    // Dolly out + slight orbit as the journey advances
    const radius = 6.2 + p * 1.4;
    const angle = p * 0.9 - 0.2 + scrollState.mouseX * 0.15;
    const tx = Math.sin(angle) * radius;
    const tz = Math.cos(angle) * radius;
    const ty = 0.5 + Math.sin(p * Math.PI) * 1.2 - scrollState.mouseY * 0.4;
    vec.current.set(tx, ty, tz);
    camera.position.lerp(vec.current, Math.min(1, delta * 1.6));
    camera.lookAt(0, 0, 0);
  });
  return null;
};

export const Scene3D = ({ quality = "high", postfx = true }) => {
  const count = quality === "low" ? 350 : quality === "mid" ? 800 : 1400;
  return (
    <>
      <color attach="background" args={["#0a0a0a"]} />
      <fog attach="fog" args={["#0a0a0a", 9, 20]} />

      <ambientLight intensity={0.18} />
      <spotLight position={[6, 8, 4]} angle={0.5} penumbra={1} intensity={120} color="#cfe2ff" castShadow={quality === "high"} />
      <spotLight position={[-7, -3, -5]} angle={0.6} penumbra={1} intensity={60} color="#005ce6" />
      <pointLight position={[0, 0, 3]} intensity={8} color="#00e6ff" distance={8} />

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 4, -6]} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={3} color="#005ce6" position={[-5, 1, 2]} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#00e6ff" position={[5, -2, 2]} scale={[5, 4, 1]} />
      </Environment>

      <group position={[0, 0, 0]}>
        <ModuleObject quality={quality} />
        <FlowParticles key={count} count={count} />
        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={14} blur={2.6} far={5} color="#000000" />
      </group>

      <Rig />

      {postfx && (
        <EffectComposer disableNormalPass>
          <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.6} luminanceSmoothing={0.3} />
          <Vignette eskil={false} offset={0.25} darkness={0.85} />
        </EffectComposer>
      )}
    </>
  );
};
