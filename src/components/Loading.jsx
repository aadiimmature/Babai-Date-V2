import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

export default function Loading({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 600)
          return 100
        }
        return prev + 2
      })
    }, 40)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingHearts count={8} />

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        className="relative mb-10"
      >
        <motion.div
          className="w-28 h-28 md:w-36 md:h-36 rounded-full glass-strong flex items-center justify-center glow-pink"
          animate={{
            boxShadow: [
              '0 0 30px rgba(244,63,94,0.4)',
              '0 0 60px rgba(244,63,94,0.7)',
              '0 0 30px rgba(244,63,94,0.4)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.span
            className="text-5xl md:text-6xl"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="font-display text-3xl md:text-4xl font-bold text-glow mb-2"
      >
        For Babai
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-rose-200/70 text-sm mb-8"
      >
        Loading something special...
      </motion.p>

      <motion.div
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: '12rem' }}
        transition={{ delay: 1 }}
        className="w-48 h-1.5 rounded-full bg-white/10 overflow-hidden"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-rose-400 to-pink-500"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </motion.div>

      <motion.p
        className="text-rose-300/50 text-xs mt-3"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {progress}%
      </motion.p>
    </motion.div>
  )
}
