import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'

export default function Ending({ onRestart }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 8 + 8,
        size: Math.random() * 12 + 8,
        drift: Math.sin(i) * 80,
      })),
    [],
  )

  const fireflies = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        duration: Math.random() * 4 + 3,
      })),
    [],
  )

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="fixed pointer-events-none text-rose-300/40"
          style={{ left: `${p.x}%`, top: '-5%', fontSize: p.size }}
          animate={{
            y: [0, 1200],
            x: [0, p.drift],
            rotate: [0, 360],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        >
          🌸
        </motion.div>
      ))}

      {fireflies.map((f) => (
        <motion.div
          key={f.id}
          className="fixed w-1.5 h-1.5 rounded-full bg-yellow-200/60 pointer-events-none"
          style={{ left: `${f.x}%`, top: `${f.y}%` }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [0.8, 1.5, 0.8],
            y: [0, -20, 0],
          }}
          transition={{
            duration: f.duration,
            repeat: Infinity,
            delay: f.delay,
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative mb-8"
      >
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            boxShadow: [
              '0 0 40px rgba(244,63,94,0.4)',
              '0 0 80px rgba(244,63,94,0.7)',
              '0 0 40px rgba(244,63,94,0.4)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-32 h-32 md:w-40 md:h-40 rounded-full glass-strong flex items-center justify-center glow-pink"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <FaHeart className="text-5xl md:text-6xl text-rose-500" />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative w-full max-w-sm mb-8"
      >
        <div className="relative rounded-3xl overflow-hidden glass-strong glow-pink">
          <motion.img
            src="/babai.jpg"
            alt="Us forever"
            className="w-full aspect-square object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-950/60 to-transparent" />
        </div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="font-display text-3xl md:text-4xl font-bold text-glow text-center mb-2"
      >
        Forever & Always
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-rose-200/70 text-center mb-10"
      >
        I love you, Babai ❤️
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(244,63,94,0.5)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
        className="px-8 py-3 rounded-full glass text-rose-200 font-medium cursor-pointer border border-rose-300/20 hover:bg-white/5"
      >
        Restart 💫
      </motion.button>
    </div>
  )
}
