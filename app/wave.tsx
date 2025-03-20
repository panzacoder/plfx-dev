'use client'
import { FC, Suspense } from 'react'
import { OrbitControls, Text } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { MotionCanvas, motion } from 'framer-motion-3d'
import { useMotionValue, useTransform } from 'framer-motion'

export const Wave: FC = () => {
  const x = useMotionValue(0)
  const scaleZ = useTransform(x, (v) => v / 100)

  return (
    <div className="-my-[6.5rem] inline-block h-[14.5rem] w-10">
      <Canvas>
        {/* <OrbitControls /> */}
        {/* <ambientLight intensity={0.5} /> */}
        {/* <directionalLight position={[10, 10, 5]} intensity={1} /> */}

        <Suspense fallback={null}>
          <motion.mesh
            position={[0, 0, 0]}
            scale={[1, 1, scaleZ]}
            onHoverStart={() => x.set(100)}
            // animate={{ x: 100 }}
          >
            <Text
              // font={`/3d-fonts/inter-regular.json`}
              // size={1}
              // height={0.5}
              // castShadow
              color="#FFDC5D"
            >
              👋
              {/* <meshNormalMaterial /> */}
            </Text>
          </motion.mesh>
        </Suspense>
      </Canvas>
    </div>
  )
}
