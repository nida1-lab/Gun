import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, Stage } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

type Props = {
  mode: 'orbit' | 'zoom' | 'pan'
  resetSignal: number
}

function DisplayPlaceholder() {
  return (
    <group rotation={[0.12, -0.38, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
        <torusGeometry args={[1.02, 0.018, 12, 100]} />
        <meshStandardMaterial color="#66717e" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh castShadow position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.66, 0.66, 0.035, 96]} />
        <meshStandardMaterial color="#252c35" metalness={0.68} roughness={0.38} />
      </mesh>
      <mesh castShadow position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.48, 0.58, 0.65, 64]} />
        <meshStandardMaterial color="#343d48" metalness={0.48} roughness={0.42} />
      </mesh>
      <mesh castShadow position={[0, -0.72, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.07, 64]} />
        <meshStandardMaterial color="#171c23" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.15, 0.04]}>
        <torusGeometry args={[0.34, 0.009, 8, 64]} />
        <meshBasicMaterial color="#a9b8c9" />
      </mesh>
    </group>
  )
}

export default function Scene({ mode, resetSignal }: Props) {
  const controls = useRef<OrbitControlsImpl>(null)
  const lastReset = useRef(resetSignal)
  if (lastReset.current !== resetSignal && controls.current) {
    controls.current.reset()
    lastReset.current = resetSignal
  }

  return (
    <Canvas camera={{ position: [3.2, 2.1, 4.2], fov: 38 }} dpr={[1, 1.7]} shadows gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={['#0b0e13']} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow />
      <Stage environment="city" intensity={0.55} adjustCamera={false}>
        <DisplayPlaceholder />
      </Stage>
      <ContactShadows position={[0, -1.12, 0]} opacity={0.38} scale={5} blur={2.5} far={2} />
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