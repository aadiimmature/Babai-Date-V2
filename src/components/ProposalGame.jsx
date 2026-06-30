import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

const NO_MESSAGES = [
  'Are you sure?',
  'Think again 🥺',
  'Please Babai ❤️',
  "Don't break my heart 😭",
  "I'll buy you ice cream 🍦",
  "You're too cute to press NO",
  'Last chance',
]

export default function ProposalGame({ onYes }) {
  const [noAttempts, setNoAttempts] = useState(0)
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const [noVisible, setNoVisible] = useState(true)
  const [celebrating, setCelebrating] = useState(false)
  const [shaking, setShaking] = useState(false)
  const containerRef = useRef(null)
  const noBtnRef = useRef(null)

  const yesScale = 1 + noAttempts * 0.15
  const noScale = Math.max(0.3, 1 - noAttempts * 0.12)
  const message = NO_MESSAGES[Math.min(noAttempts, NO_MESSAGES.length - 1)]

  const moveNoButton = useCallback(() => {
    if (!containerRef.current || !noBtnRef.current) return
    if (noAttempts >= NO_MESSAGES.length) {
      setNoVisible(false)
      return
    }

    const container = containerRef.current.getBoundingClientRect()
    const btn = noBtnRef.current.getBoundingClientRect()
    const maxX = Math.max(container.width - btn.width - 20, 100)
    const maxY = Math.max(container.height - btn.height - 20, 100)

    let newX = 0
    let newY = 0
    let attempts = 0

    do {
      newX = Math.random() * maxX - maxX / 2
      newY = Math.random() * maxY - maxY / 2
      attempts++
    } while (Math.abs(newX) < 80 && Math.abs(newY) < 40 && attempts < 20)

    setNoPos({ x: newX, y: newY })
    setNoAttempts((prev) => {
      const next = prev + 1
      if (next >= NO_MESSAGES.length) {
        setTimeout(() => setNoVisible(false), 300)
      }
      return next
    })
  }, [noAttempts])

  const fireConfetti = () => {
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#fff'],
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#fff'],
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#fb7185', '#fda4af', '#ec4899', '#fff'],
    })
  }

  const handleYes = () => {
    setCelebrating(true)
    setShaking(true)
    fireConfetti()

    setTimeout(() => setShaking(false), 500)
    setTimeout(onYes, 2500)
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden ${shaking ? 'shake' : ''}`}
    >
      {celebrating && (
        <motion.div
          className="fixed inset-0 z-50 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            background:
              'radial-gradient(circle, rgba(244,63,94,0.3) 0%, transparent 70%)',
          }}
        />
      )}

      {celebrating &&
        Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="fixed text-rose-400 pointer-events-none z-40"
            initial={{
              left: '50%',
              top: '50%',
              scale: 0,
              opacity: 1,
            }}
            animate={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              scale: [0, 1.5, 0],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 1.5, delay: i * 0.05 }}
            style={{ fontSize: Math.random() * 20 + 15, position: 'fixed' }}
          >
            ❤️
          </motion.div>
        ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong rounded-3xl p-8 md:p-12 w-full max-w-lg text-center glow-pink relative"
      >
        <motion.div
          animate={celebrating ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: celebrating ? 3 : 0 }}
        >
          <motion.span
            className="text-5xl block mb-6"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💝
          </motion.span>

          <h2 className="font-display text-2xl md:text-3xl font-bold text-glow mb-4">
            Will you always stay with me?
          </h2>

          <AnimatePresence mode="wait">
            <motion.p
              key={message}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-rose-200/80 text-sm md:text-base mb-10 h-6"
            >
              {noAttempts > 0 ? message : ''}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        <div className="relative flex items-center justify-center gap-6 min-h-[140px] flex-wrap">
          <motion.button
            whileHover={{ scale: yesScale * 1.05 }}
            whileTap={{ scale: yesScale * 0.95 }}
            onClick={handleYes}
            style={{ scale: noVisible ? yesScale : yesScale * 1.2 }}
            className="px-10 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 font-bold text-lg glow-pink cursor-pointer border border-rose-300/30 z-10"
          >
            YES 💖
          </motion.button>

          <AnimatePresence>
            {noVisible && (
              <motion.button
                ref={noBtnRef}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                animate={{ x: noPos.x, y: noPos.y, scale: noScale }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                style={{ scale: noScale }}
                className="px-8 py-3 rounded-full glass text-rose-200/80 font-medium cursor-pointer"
              >
                NO
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
