import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { useRef } from 'react'
import type { Group } from 'three'

export function OrbitalEmblem() {
  const group = useRef<Group>(null)
  const emblem = useTexture('/cst-emblem-t.png')

  useFrame((_, delta) => {
    if (!group.current) {
      return
    }

    group.current.rotation.y += delta * 0.22
    group.current.rotation.x = Math.sin(Date.now() * 0.00035) * 0.08
  })

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[1.25, 0.884]} />
        <meshBasicMaterial
          alphaTest={0.05}
          map={emblem}
          opacity={0.98}
          transparent
          toneMapped={false}
        />
      </mesh>

      <mesh rotation={[0.6, 0.3, 0.2]}>
        <torusGeometry args={[1.05, 0.018, 16, 128]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <mesh rotation={[1.1, -0.25, 0.75]}>
        <torusGeometry args={[1.18, 0.012, 16, 128]} />
        <meshBasicMaterial color="#1e7bff" toneMapped={false} />
      </mesh>
      <mesh rotation={[0.1, 1.2, -0.4]}>
        <torusGeometry args={[1.35, 0.008, 16, 128]} />
        <meshBasicMaterial color="#73b9ff" toneMapped={false} />
      </mesh>
    </group>
  )
}
