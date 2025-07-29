import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Trail } from '@react-three/drei'
import * as THREE from 'three'

type Path = {
  from: [number, number, number],
  to: [number, number, number],
}

const PATHS: Path[] = [
  // Direita para esquerda
  { from: [12, 8, -5], to: [-12, 5, -5] },
  { from: [10, 8.5, -5], to: [-8, 6, -5] },
  { from: [8, 7.8, -5], to: [-10, 5.2, -5] },
  { from: [11, 8.2, -5], to: [-9, 6, -5] },
  { from: [9, 8.7, -5], to: [-11, 5.5, -5] },

  // Esquerda para direita
  { from: [-12, 8, -5], to: [12, 5, -5] },
  { from: [-10, 8.5, -5], to: [8, 6, -5] },
  { from: [-8, 7.8, -5], to: [10, 5.2, -5] },
  { from: [-11, 8.2, -5], to: [9, 6, -5] },
  { from: [-9, 8.7, -5], to: [11, 5.5, -5] },
]

export default function ShootingStar({ onFinish }: { onFinish: () => void }) {
  const ref = useRef<THREE.Mesh>(null!)
  const [active, setActive] = useState(false)
  const [progress, setProgress] = useState(0)
  const [path, setPath] = useState<Path>(PATHS[0])
  const [waiting, setWaiting] = useState(false)
  const duration = useRef(0.5);

  // Lança uma nova estrela
  const launch = () => {
    ref.current?.position.set(0, 50, -10)
    duration.current = 0.25 + Math.random() * 0.5
    const p = PATHS[Math.floor(Math.random() * PATHS.length)]
    setPath(p)
    setProgress(0)
    setActive(true)
    setWaiting(false)
    onFinish?.()
  }

  // Lógica para lançar ocasionalmente
  useEffect(() => {
    if (!active && !waiting) {
      const timeout = setTimeout(launch, 1200 + Math.random() * 2000)
      return () => clearTimeout(timeout)
    }
  }, [active, waiting])

  useFrame((_, delta) => {
    if (active && !waiting) {
        const next = progress + delta / duration.current
      if (next >= 1) {
        setProgress(1)
        setWaiting(true)
        // Espera 0.5s antes de remover a estrela (tempo para o trail desaparecer)
        setTimeout(() => {
          setActive(false)
          setWaiting(false)
        }, 2000)
      } else {
        setProgress(next)
        // Interpolação linear entre from e to
        const x = THREE.MathUtils.lerp(path.from[0], path.to[0], next)
        const y = THREE.MathUtils.lerp(path.from[1], path.to[1], next)
        const z = THREE.MathUtils.lerp(path.from[2], path.to[2], next)
        ref.current.position.set(x, y, z)
      }
    }
    // Mantém a estrela parada no fim durante o "waiting"
    if (active && waiting) {
      const x = path.to[0]
      const y = path.to[1]
      const z = path.to[2]
      ref.current.position.set(x, y, z)
    }
  })

  // Só renderiza quando ativa (inclui o tempo de espera)
  if (!active) return null

  return (
    <>
      <Trail
        target={ref}
        width={0.6}
        length={0.8}
        color={"#fffbe6"}
        attenuation={t => t * t}
      >
        <pointLight
            ref={ref}
            position={ref.current?.position}
            color="#fffbe6"
            intensity={2.5}
            distance={1}
            decay={2}
        />
      </Trail>
    </>
  )
}
