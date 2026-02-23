import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'

function FloatingShape({ position, color, speed, size }: any) {
  const mesh = useRef<THREE.Mesh>(null!)
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed
    mesh.current.rotation.x = Math.cos(t / 4) / 2
    mesh.current.rotation.y = Math.sin(t / 4) / 2
    mesh.current.position.y = position[1] + Math.sin(t / 1.5) / 2
  })

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={position} ref={mesh}>
        <Icosahedron args={[size, 1]}>
          <meshStandardMaterial color={color} wireframe />
        </Icosahedron>
      </mesh>
    </Float>
  )
}

function Blob() {
  return (
    <mesh position={[2, 0, -2]}>
      <Sphere args={[1, 100, 100]}>
        <MeshDistortMaterial
          color="#4ECDC4"
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0}
        />
      </Sphere>
    </mesh>
  )
}

export default function Scene() {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} />
        <FloatingShape position={[-3, 2, -1]} color="#FF6B6B" speed={1} size={0.5} />
        <FloatingShape position={[3, -2, -2]} color="#FFE66D" speed={1.5} size={0.8} />
        <FloatingShape position={[-4, -2, 0]} color="#4ECDC4" speed={0.8} size={0.4} />
        <Blob />
      </Canvas>
    </div>
  )
}
