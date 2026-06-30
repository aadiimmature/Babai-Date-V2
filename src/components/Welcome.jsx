import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

export default function Welcome({ onOpenHeart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative">
      <FloatingHearts count={10} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="relative w-full max-w-md"
      >
        <div className="relative rounded-3xl overflow-hidden glass-strong glow-pink">
          <motion.img
            src="/babai.jpg"
            alt="Us"
            className="w-full aspect-[4/5] object-cover"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-950/80 via-transparent to-transparent" />
        </div>

        <motion.div
          className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full glass-strong flex items-center justify-center text-2xl"
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          💕
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="font-display text-4xl md:text-5xl font-bold mt-10 text-glow text-center"
      >
        Hi Babai ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="text-rose-200/80 text-lg md:text-xl mt-3 text-center font-light"
      >
        I made something only for you.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(244,63,94,0.6)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenHeart}
        className="mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-lg glow-pink cursor-pointer border border-rose-300/30"
      >
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center gap-2"
        >
          Open My Heart 💖
        </motion.span>
      </motion.button>
    </div>
  )
}
