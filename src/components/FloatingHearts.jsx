import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { FaHeart } from 'react-icons/fa'

export default function FloatingHearts({ count = 12 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 16 + 10,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.4 + 0.2,
        drift: Math.sin(i) * 60,
      })),
    [count],
  )

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-rose-400"
          style={{
            left: `${h.x}%`,
            bottom: '-5%',
            fontSize: h.size,
            opacity: h.opacity,
          }}
          animate={{
            y: [0, -1200],
            x: [0, h.drift],
            rotate: [0, 360],
            opacity: [h.opacity, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'linear',
          }}
        >
          <FaHeart />
        </motion.div>
      ))}
    </div>
  )
}
