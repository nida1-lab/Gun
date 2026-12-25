import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, Stage } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

type Props = {
  mode: 'orbit' | 'zoom' | 'pan'
  resetSignal: number
  model: 'hk416' | 'display'
  yaw: number
  pitch: number
  zoom: number
}

function Metal({ color = '#303943', metalness = 0.72, roughness = 0.38 }: { color?: string; metalness?: number; roughness?: number }) {
  return <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
}

function HK416Model({ yaw, pitch, zoom }: { yaw: number; pitch: number; zoom: number }) {
  return (
    <group rotation={[pitch, yaw, 0]} scale={zoom} position={[0, 0.08, 0]}>
      {/* Static, non-functional display geometry: overall silhouette and exterior surfaces only. */}
      <group rotation={[0, 0, 0]}>
        {/* Main receiver and upper rail */}
        <mesh castShadow receiveShadow position={[0.02, 0.08, 0]} scale={[1.45, 0.23, 0.25]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#303943" />
        </mesh>
        <mesh castShadow position={[-0.02, 0.225, 0]} scale={[1.36, 0.045, 0.17]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#171d24" />
        </mesh>
        {/* Handguard */}
        <mesh castShadow receiveShadow position={[-0.92, 0.1, 0]} scale={[0.95, 0.27, 0.31]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#252d36" />
        </mesh>
        {/* Exterior handguard ribs */}
        {Array.from({ length: 13 }, (_, i) => (
          <mesh key={i} castShadow position={[-1.36 + i * 0.073, 0.1, 0.163]}>
            <boxGeometry args={[0.026, 0.22, 0.018]} /><Metal color="#48515b" metalness={0.55} />
          </mesh>
        ))}
        {/* Barrel and muzzle */}
        <mesh castShadow position={[-1.83, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.78, 20]} /><Metal color="#171d23" />
        </mesh>
        <mesh castShadow position={[-2.24, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.13, 20]} /><Metal color="#11161c" />
        </mesh>
        {/* Fixed stock */}
        <mesh castShadow position={[1.16, 0.06, 0]} scale={[0.8, 0.24, 0.22]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#252c34" metalness={0.35} />
        </mesh>
        <mesh castShadow position={[1.55, 0.06, 0]} scale={[0.12, 0.32, 0.25]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#11161b" metalness={0.2} />
        </mesh>
        {/* Grip */}
        <mesh castShadow position={[0.47, -0.34, 0]} rotation={[0, 0, -0.22]} scale={[0.22, 0.62, 0.22]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#171d23" metalness={0.2} roughness={0.68} />
        </mesh>
        {/* Magazine: solid exterior display block */}
        <mesh castShadow position={[-0.12, -0.48, 0]} rotation={[0, 0, -0.04]} scale={[0.29, 0.76, 0.2]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#202830" metalness={0.3} roughness={0.62} />
        </mesh>
        {/* Sights and top-mounted optic silhouette */}
        <mesh castShadow position={[-0.83, 0.34, 0]} scale={[0.12, 0.2, 0.13]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#11171d" />
        </mesh>
        <mesh castShadow position={[0.5, 0.39, 0]} scale={[0.34, 0.22, 0.22]}>
          <boxGeometry args={[1, 1, 1]} /><Metal color="#141a20" />
        </mesh>
        <mesh castShadow position={[0.5, 0.39, 0.115]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.075, 0.018, 24]} /><meshStandardMaterial color="#536b72" metalness={0.4} roughness={0.18} />
        </mesh>
        {/* Simple exterior control shapes; no moving or functional internals */}
        <mesh castShadow position={[0.18, -0.13, 0.15]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.035, 0.16, 0.025]} /><Metal color="#a1aab3" metalness={0.75} />
        </mesh>
        <mesh castShadow position={[0.02, 0.08, 0.14]}>
          <boxGeometry args={[0.34, 0.12, 0.025]} /><Metal color="#1c232b" />
        </mesh>
      </group>
    </group>
  )
}

function DisplayPlaceholder() {
  return (
    <group rotation={[0.12, -0.38, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
        <torusGeometry args={[1.02, 0.018, 12, 100]} /><Metal color="#66717e" />
      </mesh>
      <mesh castShadow position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.66, 0.66, 0.035, 96]} /><Metal color="#252c35" />
      </mesh>
      <mesh castShadow position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.48, 0.58, 0.65, 64]} /><Metal color="#343d48" />
      </mesh>
      <mesh castShadow position={[0, -0.72, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.07, 64]} /><Metal color="#171c23" />
      </mesh>
    </group>
  )
}

export default function Scene({ mode, resetSignal, model, yaw, pitch, zoom }: Props) {
  const controls = useRef<OrbitControlsImpl>(null)
  const lastReset = useRef(resetSignal)
  if (lastReset.current !== resetSignal && controls.current) {
    controls.current.reset()
    lastReset.current = resetSignal
  }

  return (
    <Canvas camera={{ position: [4.1, 2.35, 4.9], fov: 38 }} dpr={[1, 1.7]} shadows gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={['#0b0e13']} />
      <ambientLight intensity={0.72} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow />
      <Stage environment="city" intensity={0.55} adjustCamera={false}>
        {model === 'hk416' ? <HK416Model yaw={yaw} pitch={pitch} zoom={zoom} /> : <DisplayPlaceholder />}
      </Stage>
      <ContactShadows position={[0, -1.12, 0]} opacity={0.38} scale={6} blur={2.5} far={2} />
      <Environment preset="city" />
      <OrbitControls
        ref={controls}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        enableRotate={mode === 'orbit'}
        enableZoom={mode === 'zoom'}
        enablePan={mode === 'pan'}
        minDistance={2.2}
        maxDistance={8}
      />
    </Canvas>
  )
}
