"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useMemo, useRef, useEffect, useState } from "react"
import * as THREE from "three"
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Environment } from "@react-three/drei"

function ParticleField() {
  const count = 500
  const mesh = useRef<THREE.Points>(null)
  
  const [positions, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
      sizes[i] = Math.random() * 2
    }
    
    return [positions, sizes]
  }, [])
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1
    }
  })
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function FloatingShapes() {
  const torusRef = useRef<THREE.Mesh>(null)
  const boxRef = useRef<THREE.Mesh>(null)
  const sphereRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    const t = state.clock.elapsedTime
    
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.3
      torusRef.current.rotation.y = t * 0.2
      torusRef.current.position.y = Math.sin(t * 0.5) * 0.5 + 2
    }
    
    if (boxRef.current) {
      boxRef.current.rotation.x = t * 0.2
      boxRef.current.rotation.z = t * 0.3
      boxRef.current.position.y = Math.cos(t * 0.4) * 0.5 - 1
    }
    
    if (sphereRef.current) {
      sphereRef.current.position.x = Math.sin(t * 0.3) * 2 - 4
      sphereRef.current.position.y = Math.cos(t * 0.4) * 1
    }
  })
  
  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Torus ref={torusRef} args={[1, 0.3, 16, 32]} position={[4, 2, -5]}>
          <meshStandardMaterial color="#ffffff" wireframe />
        </Torus>
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <Box ref={boxRef} args={[1.5, 1.5, 1.5]} position={[-3, -1, -3]}>
          <meshStandardMaterial color="#ffffff" wireframe />
        </Box>
      </Float>
      
      <Float speed={1} rotationIntensity={0.2} floatIntensity={1.2}>
        <Sphere ref={sphereRef} args={[1, 32, 32]} position={[-4, 0, -4]}>
          <MeshDistortMaterial
            color="#ffffff"
            attach="material"
            distort={0.3}
            speed={2}
            roughness={0}
            metalness={0.8}
          />
        </Sphere>
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
        <mesh position={[5, -2, -6]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#ffffff" wireframe />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.9}>
        <mesh position={[0, 3, -8]}>
          <octahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial color="#ffffff" wireframe />
        </mesh>
      </Float>
    </>
  )
}

function MouseFollower() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        (mouse.x * viewport.width) / 2,
        0.05
      )
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        (mouse.y * viewport.height) / 2,
        0.05
      )
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
    }
  })
  
  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <dodecahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial 
        color="#ffffff" 
        emissive="#ffffff"
        emissiveIntensity={0.2}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  )
}

function GridFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <planeGeometry args={[100, 100, 100, 100]} />
      <meshBasicMaterial
        color="#ffffff"
        wireframe
        transparent
        opacity={0.05}
      />
    </mesh>
  )
}

export function ThreeScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 10, 50]} />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
        <spotLight
          position={[0, 20, 0]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          color="#ffffff"
        />
        
        <ParticleField />
        <FloatingShapes />
        <MouseFollower />
        <GridFloor />
        
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}
