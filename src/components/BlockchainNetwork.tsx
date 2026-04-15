import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Nodes() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 60;

  const { positions, connections } = useMemo(() => {
    const pos: [number, number, number][] = [];
    for (let i = 0; i < count; i++) {
      pos.push([
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
      ]);
    }

    const conns: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i][0] - pos[j][0];
        const dy = pos[i][1] - pos[j][1];
        const dz = pos[i][2] - pos[j][2];
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 3) {
          conns.push([i, j]);
        }
      }
    }

    return { positions: pos, connections: conns };
  }, []);

  const lineGeometry = useMemo(() => {
    const points: number[] = [];
    connections.forEach(([a, b]) => {
      points.push(...positions[a], ...positions[b]);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    return geo;
  }, [positions, connections]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#1ee3ad" transparent opacity={0.8} />
        </mesh>
      ))}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#1ee3ad" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

export default function BlockchainNetwork() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.5]}>
        <fog attach="fog" args={["#0d1117", 6, 16]} />
        <ambientLight intensity={0.5} />
        <Nodes />
      </Canvas>
    </div>
  );
}
