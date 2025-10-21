import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Box, Torus } from "@react-three/drei";
import * as THREE from "three";

const FloatingShape = ({ position, color, type = "sphere" }: { position: [number, number, number], color: string, type?: "sphere" | "box" | "torus" }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.5;
    
    // Rotation
    meshRef.current.rotation.x = time * 0.3;
    meshRef.current.rotation.y = time * 0.2;
  });

  if (type === "box") {
    return (
      <Box ref={meshRef} position={position} args={[1, 1, 1]}>
        <MeshDistortMaterial color={color} speed={2} distort={0.3} radius={1} />
      </Box>
    );
  }

  if (type === "torus") {
    return (
      <Torus ref={meshRef} position={position} args={[0.7, 0.3, 16, 32]}>
        <MeshDistortMaterial color={color} speed={2} distort={0.3} radius={1} />
      </Torus>
    );
  }

  return (
    <Sphere ref={meshRef} position={position} args={[1, 32, 32]}>
      <MeshDistortMaterial color={color} speed={2} distort={0.4} radius={1} />
    </Sphere>
  );
};

const Scene3D = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a78bfa" />
      
      <FloatingShape position={[-3, 0, 0]} color="#3b82f6" type="sphere" />
      <FloatingShape position={[3, 0, 0]} color="#8b5cf6" type="box" />
      <FloatingShape position={[0, 2, -2]} color="#06b6d4" type="torus" />
      <FloatingShape position={[0, -2, -1]} color="#6366f1" type="sphere" />
    </>
  );
};

export default Scene3D;
