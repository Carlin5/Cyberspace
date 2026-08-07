import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Float } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { OrbitalEmblem } from './OrbitalEmblem'

export function HeroScene() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ fov: 42, position: [0, 0, 4.4] }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? 'demand' : 'always'}
      >
        <ambientLight intensity={0.25} />
        <pointLight color="#22d3ee" intensity={14} position={[2, 2, 3]} />
        <Suspense fallback={null}>
          <Stars
            count={reducedMotion ? 180 : 700}
            depth={22}
            fade
            factor={2.2}
            radius={35}
            saturation={0.8}
            speed={reducedMotion ? 0 : 0.35}
          />
          <Float
            floatIntensity={0.35}
            rotationIntensity={0.08}
            speed={reducedMotion ? 0 : 1.2}
          >
            <OrbitalEmblem />
          </Float>
        </Suspense>
        <OrbitControls
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.4}
          enablePan={false}
          enableRotate={!reducedMotion}
          enableZoom={false}
        />
      </Canvas>
    </div>
  )
}
