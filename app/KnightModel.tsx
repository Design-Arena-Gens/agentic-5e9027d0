'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function KnightModel() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Body - torso with armor */}
      <mesh castShadow position={[0, 1, 0]}>
        <boxGeometry args={[0.6, 0.8, 0.4]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Chest plate detail */}
      <mesh castShadow position={[0, 1.1, 0.21]}>
        <boxGeometry args={[0.5, 0.6, 0.02]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Head */}
      <mesh castShadow position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#ffd4a3" />
      </mesh>

      {/* White Hair */}
      <mesh castShadow position={[0, 1.85, -0.05]}>
        <sphereGeometry args={[0.28, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[-0.15, 1.65, -0.15]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.08, 0.3, 0.08]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0.15, 1.65, -0.15]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.08, 0.3, 0.08]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 1.6, -0.2]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.08, 0.35, 0.08]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.8} />
      </mesh>

      {/* Helmet */}
      <mesh castShadow position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.28, 0.25, 0.15, 32]} />
        <meshStandardMaterial color="#b0b0b0" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh castShadow position={[0, 1.75, 0.18]}>
        <boxGeometry args={[0.35, 0.15, 0.05]} />
        <meshStandardMaterial color="#a0a0a0" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Arms - left */}
      <group position={[-0.4, 1.2, 0]}>
        <mesh castShadow rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.1, 0.09, 0.6, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh castShadow position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.09, 0.08, 0.15, 16]} />
          <meshStandardMaterial color="#b0b0b0" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Arms - right with sword */}
      <group position={[0.4, 1.2, 0]}>
        <mesh castShadow rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.1, 0.09, 0.6, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh castShadow position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.09, 0.08, 0.15, 16]} />
          <meshStandardMaterial color="#b0b0b0" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Sword */}
        <group position={[0, -0.5, 0]} rotation={[0, 0, -0.3]}>
          {/* Blade */}
          <mesh castShadow position={[0, -0.6, 0]}>
            <boxGeometry args={[0.05, 1.2, 0.02]} />
            <meshStandardMaterial color="#e8e8e8" metalness={1} roughness={0.1} />
          </mesh>
          {/* Handle */}
          <mesh castShadow position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.25, 8]} />
            <meshStandardMaterial color="#4a4a4a" metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Crossguard */}
          <mesh castShadow position={[0, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.3, 0.03, 0.05]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Legs - left */}
      <group position={[-0.18, 0.35, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.11, 0.7, 16]} />
          <meshStandardMaterial color="#a0a0a0" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0, -0.4, 0.05]}>
          <boxGeometry args={[0.15, 0.1, 0.25]} />
          <meshStandardMaterial color="#808080" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* Legs - right */}
      <group position={[0.18, 0.35, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.11, 0.7, 16]} />
          <meshStandardMaterial color="#a0a0a0" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0, -0.4, 0.05]}>
          <boxGeometry args={[0.15, 0.1, 0.25]} />
          <meshStandardMaterial color="#808080" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* Cape */}
      <mesh castShadow position={[0, 1, -0.25]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.6, 0.8, 0.02]} />
        <meshStandardMaterial color="#8b0000" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>

      {/* Belt */}
      <mesh castShadow position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.1, 32]} />
        <meshStandardMaterial color="#4a4a4a" metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0, 0.6, 0.21]}>
        <boxGeometry args={[0.15, 0.12, 0.03]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Shoulder pads */}
      <mesh castShadow position={[-0.38, 1.4, 0]} rotation={[0, 0, -0.3]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#b0b0b0" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh castShadow position={[0.38, 1.4, 0]} rotation={[0, 0, 0.3]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#b0b0b0" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}
