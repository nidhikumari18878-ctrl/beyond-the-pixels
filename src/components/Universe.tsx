
"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

import { Float, Stars } from "@react-three/drei";



function FloatingCore() {
    const ring1 = useRef<Group>(null);
const ring2 = useRef<Group>(null);
const ring3 = useRef<Group>(null);
const satellite = useRef<Group>(null);
const core = useRef<Group>(null);

useFrame((state, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.12;
    if (ring2.current) ring2.current.rotation.z -= delta * 0.09;
    if (ring3.current) ring3.current.rotation.x += delta * 0.08;
  
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
  
    if (core.current) {
      core.current.rotation.y +=
        (pointerX * 0.15 - core.current.rotation.y) * delta * 2;
  
      core.current.rotation.x +=
        (-pointerY * 0.12 - core.current.rotation.x) * delta * 2;
    }
  });
    return (
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={core}>
          {/* Main glowing core */}
          <mesh>
            <icosahedronGeometry args={[0.9, 1]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#7c3aed"
              emissiveIntensity={2.5}
              roughness={0.15}
              metalness={0.5}
              wireframe
              transparent
              opacity={0.9}
            />
          </mesh>
  
          {/* Orbit Ring 1 */}
          <group ref={ring1}>
                <mesh rotation={[0.8, 0.2, 0.3]}>
                    <torusGeometry args={[1.25, 0.008, 8, 120]} />
                    <meshBasicMaterial color="#c084fc" />
                </mesh>
        </group>
  
          {/* Orbit Ring 2 */}
          <group ref={ring2}>
                <mesh rotation={[1.3, 0.8, 0.7]}>
                    <torusGeometry args={[1.4, 0.006, 8, 120]} />
                    <meshBasicMaterial color="#818cf8" />
                </mesh>
          </group>
          
  
          {/* Orbit Ring 3 */}
          <group ref={ring3}>
          <mesh rotation={[0.2, 1.1, 1.4]}>
            <torusGeometry args={[1.55, 0.005, 8, 120]} />
            <meshBasicMaterial color="#e9d5ff" />
          </mesh>
        </group>
        {/* Orbiting Energy Particle */}
            <group ref={satellite}>
            <mesh position={[1.8, 0, 0]}>
                <sphereGeometry args={[0.07, 16, 16]} />
                <meshBasicMaterial
                color="#ffffff"
                toneMapped={false}
                />
            </mesh>
            </group>
        </group>
      </Float>
    );
  }
  
  

export default function Universe() {
  return (
    <div className="universe-canvas">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 3, 3]} intensity={2} />
        <Stars
        radius={100}
        depth={60}
        count={2500}
        factor={5}
        saturation={0}
        fade={false}
        speed={0.3}
        />
        <FloatingCore />
      </Canvas>
    </div>
  );
}
