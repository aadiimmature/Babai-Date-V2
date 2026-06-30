import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LETTER_LINES = [
  'Dear Babai,',
  '',
  'Thank you for choosing me.',
  'Every day with you feels like a dream.',
  "You're my safe place.",
  "You're my happiness.",
  "You're my favorite person.",
  '',
  'No matter what happens,',
  'I will always choose you.',
  '',
  'Forever.',
  '',
  'Love,',
  'Adi ❤️',
]

export default function LoveLetter({ onComplete }) {
  const [displayedLines, setDisplayedLines] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (currentLine >= LETTER_LINES.length) {
      setDone(true)
      const timeout = setTimeout(onComplete, 3000)
      return () => clearTimeout(timeout)
    }

    const line = LETTER_LINES[currentLine]

    if (line === '') {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, ''])
        setCurrentLine((prev) => prev + 1)
        setCurrentChar(0)
      }, 300)
      return () => clearTimeout(timeout)
    }

    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const updated = [...prev]
          updated[currentLine] = line.slice(0, currentChar + 1)
          return updated
        })
        setCurrentChar((prev) => prev + 1)
      }, 45)
      return () => clearTimeout(timeout)
    }

    const timeout = setTimeout(() => {
      setCurrentLine((prev) => prev + 1)
      setCurrentChar(0)
    }, 400)
    return () => clearTimeout(timeout)
  }, [currentLine, currentChar, onComplete])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-3xl p-8 md:p-12 w-full max-w-lg glow-pink relative"
      >
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          💌
        </motion.div>

        <div className="font-display text-base md:text-lg leading-relaxed text-rose-100/90 min-h-[400px]">
          {displayedLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`${line === '' ? 'h-4' : 'mb-1'} ${
                i === 0 ? 'text-xl font-bold text-glow mb-4' : ''
              } ${i >= displayedLines.length - 2 && line !== '' ? 'text-rose-300 font-semibold' : ''}`}
            >
              {line}
              {i === currentLine && !done && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-0.5 h-5 bg-rose-400 ml-0.5 align-middle"
                />
              )}
            </motion.p>
          ))}
        </div>

        {done && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center mt-6"
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-4xl"
            >
              💕
            </motion.span>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
