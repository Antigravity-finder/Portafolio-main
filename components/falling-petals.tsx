"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float, Sparkles, MeshDistortMaterial, Sphere, PointMaterial, Points } from "@react-three/drei"
import { useEffect, useRef, useState, useMemo } from "react"
import * as THREE from "three"

function RosePetal({ position, rotation, speed, scale, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime
      meshRef.current.position.y -= speed * (0.02 + Math.sin(t * 0.5 + position[0]) * 0.005)
      meshRef.current.position.x += Math.sin(t * 0.5 + position[1]) * 0.01 * speed
      meshRef.current.position.z += Math.cos(t * 0.5 + position[2]) * 0.01 * speed
      
      meshRef.current.rotation.x += speed * 0.005 + Math.sin(t) * 0.002
      meshRef.current.rotation.y += speed * 0.008 + Math.cos(t) * 0.002
      meshRef.current.rotation.z += speed * 0.006
      
      if (meshRef.current.position.y < -15) {
        meshRef.current.position.y = 15
        meshRef.current.position.x = (Math.random() - 0.5) * 35
        meshRef.current.position.z = (Math.random() - 0.5) * 20
      }
    }
  })

  const petalGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(1, 1.5, 32, 32)
    const posAttribute = geometry.attributes.position
    const v = new THREE.Vector3()
    
    for (let i = 0; i < posAttribute.count; i++) {
        v.fromBufferAttribute(posAttribute, i)
        const ny = (v.y + 0.75) / 1.5
        const widthScale = Math.sin(ny * Math.PI * 0.8 + 0.2)
        v.x *= widthScale
        
        const curl = Math.pow(v.x, 2) * 1.5 + (Math.sin(ny * Math.PI) * -0.4)
        const ripple = Math.sin(v.x * 10) * 0.05
        v.z = curl + ripple
        
        posAttribute.setXYZ(i, v.x, v.y, v.z)
    }
    
    geometry.computeVertexNormals()
    return geometry
  }, [])
  
  return (
    <Float speed={2} rotationIntensity={3} floatIntensity={2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} geometry={petalGeometry}>
        <meshPhysicalMaterial
          color="#ff0f26"
          emissive="#7a0010"
          emissiveIntensity={0.6}
          side={THREE.DoubleSide}
          roughness={0.7}
          metalness={0.1}
          clearcoat={0.1}
          clearcoatRoughness={0.8}
        />
      </mesh>
    </Float>
  )
}

function PetalField() {
  const petals = useMemo(() => {
    const items = []
    const colors = ["#b0001a", "#780010", "#52000b", "#960015", "#6b0010"]
    for (let i = 0; i < 60; i++) {
      items.push({
        id: i,
        position: [
          (Math.random() - 0.5) * 35,
          (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 20,
        ],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ],
        speed: 0.2 + Math.random() * 0.8,
        scale: 0.4 + Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }
    return items
  }, [])
  
  return (
    <>
      {petals.map((petal) => (
        <RosePetal key={petal.id} {...petal} />
      ))}
    </>
  )
}

function InteractiveLight() {
  const lightRef = useRef<THREE.PointLight>(null)
  const { viewport } = useThree()

  useFrame((state) => {
    if (lightRef.current) {
      const targetX = (state.pointer.x * viewport.width) / 2
      const targetY = (state.pointer.y * viewport.height) / 2
      
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, targetX, 0.05)
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, targetY, 0.05)
    }
  })

  return (
    <pointLight 
      ref={lightRef}
      distance={15}
      intensity={8} 
      color="#ff2a3c" 
    />
  )
}

function ParallaxCamera() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 2, 0.02)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 2, 0.02)
    state.camera.lookAt(0, 0, 0)
  })

  return null
}

function DistortedCore() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[2.5, 32, 32]} position={[0, 0, -5]}>
        <MeshDistortMaterial
          color="#ff0022"
          emissive="#4a000a"
          emissiveIntensity={0.2}
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={1}
          wireframe={true}
          transparent
          opacity={0.3}
        />
      </Sphere>
      
      <Sphere args={[1.5, 16, 16]} position={[0, 0, -5]}>
        <MeshDistortMaterial
          color="#050001"
          emissive="#2a0005"
          emissiveIntensity={0.4}
          distort={0.6}
          speed={2}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
    </Float>
  )
}

function SwirlingParticles() {
  const count = 500
  const pointsRef = useRef<THREE.Points>(null)
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const colorObj = new THREE.Color()
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const radius = 3 + Math.random() * 15
      const y = (Math.random() - 0.5) * 25
      
      positions[i * 3] = Math.cos(theta) * radius
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = Math.sin(theta) * radius
      
      const mix = Math.random()
      colorObj.setHex(mix > 0.8 ? 0xff2a3c : 0x4a000a)
      colors[i * 3] = colorObj.r
      colors[i * 3 + 1] = colorObj.g
      colors[i * 3 + 2] = colorObj.b
    }
    
    return [positions, colors]
  }, [count])
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03
      pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
    }
  })
  
  return (
    <Points ref={pointsRef} positions={positions} colors={colors}>
      <PointMaterial
        transparent
        vertexColors
        size={0.06}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}

export function FallingPetals() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) {
    return <div className="fixed inset-0 z-0 bg-[#020202]" />
  }
  
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#030000"]} />
        <fog attach="fog" args={["#030000", 15, 35]} />
        
        <ambientLight intensity={0.6} color="#4a000a" />
        <spotLight position={[0, 20, 5]} penumbra={1} intensity={2} color="#ff3b4b" angle={1} />
        <spotLight position={[-10, 5, -5]} penumbra={1} intensity={1} color="#61000b" />
        
        <InteractiveLight />
        <ParallaxCamera />
        
        <DistortedCore />
        <SwirlingParticles />
        <PetalField />
        
        <Sparkles count={100} scale={30} size={1.8} speed={0.4} opacity={0.5} color="#ff2a3c" />
      </Canvas>
    </div>
  )
}
