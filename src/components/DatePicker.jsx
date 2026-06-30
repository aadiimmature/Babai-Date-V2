import { useState } from 'react'
import { motion } from 'framer-motion'

const TIME_SLOTS = [
  {
    id: 'morning',
    label: 'Morning',
    emoji: '🌅',
    color: 'from-amber-400 to-orange-400',
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    emoji: '☀️',
    color: 'from-yellow-400 to-amber-500',
  },
  {
    id: 'evening',
    label: 'Evening',
    emoji: '🌆',
    color: 'from-rose-400 to-pink-500',
  },
  {
    id: 'night',
    label: 'Night',
    emoji: '🌙',
    color: 'from-indigo-400 to-purple-500',
  },
]

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

export default function DatePicker({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  onContinue,
}) {
  const today = new Date()
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [viewYear, setViewYear] = useState(today.getFullYear())

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanks = Array.from({ length: firstDay }, (_, i) => i)

  const isSelected = (day) =>
    selectedDate &&
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === viewMonth &&
    selectedDate.getFullYear() === viewYear

  const isPast = (day) => {
    const d = new Date(viewYear, viewMonth, day)
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return d < t
  }

  const canContinue = selectedDate && selectedTime

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-glow">
          Pick Our Date 📅
        </h2>
        <p className="text-rose-200/70 mt-2">When shall we meet, Babai?</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-strong rounded-3xl p-6 w-full max-w-md glow-pink"
      >
        <div className="flex items-center justify-between mb-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              if (viewMonth === 0) {
                setViewMonth(11)
                setViewYear(viewYear - 1)
              } else {
                setViewMonth(viewMonth - 1)
              }
            }}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-rose-300 cursor-pointer"
          >
            ‹
          </motion.button>
          <h3 className="font-display text-xl font-semibold">
            {MONTHS[viewMonth]} {viewYear}
          </h3>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              if (viewMonth === 11) {
                setViewMonth(0)
                setViewYear(viewYear + 1)
              } else {
                setViewMonth(viewMonth + 1)
              }
            }}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-rose-300 cursor-pointer"
          >
            ›
          </motion.button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div
              key={d}
              className="text-center text-xs text-rose-300/60 py-2 font-medium"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {blanks.map((b) => (
            <div key={`blank-${b}`} />
          ))}
          {days.map((day) => {
            const past = isPast(day)
            const selected = isSelected(day)
            return (
              <motion.button
                key={day}
                whileHover={!past ? { scale: 1.15 } : {}}
                whileTap={!past ? { scale: 0.9 } : {}}
                disabled={past}
                onClick={() => onDateChange(new Date(viewYear, viewMonth, day))}
                className={`
                  aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all cursor-pointer
                  ${past ? 'text-white/20 cursor-not-allowed' : 'text-white/80 hover:bg-rose-500/20'}
                  ${selected ? 'bg-gradient-to-br from-rose-500 to-pink-500 text-white glow-pink scale-110' : ''}
                `}
              >
                {day}
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 w-full max-w-md"
      >
        <p className="text-center text-rose-200/70 mb-4 text-sm">Choose a time</p>
        <div className="grid grid-cols-2 gap-3">
          {TIME_SLOTS.map((slot, i) => {
            const active = selectedTime === slot.id
            return (
              <motion.button
                key={slot.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onTimeChange(slot.id)}
                className={`
                  glass rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all
                  ${active ? `bg-gradient-to-br ${slot.color} glow-pink border-rose-300/40` : 'hover:bg-white/5'}
                `}
              >
                <span className="text-2xl">{slot.emoji}</span>
                <span className="text-sm font-medium">{slot.label}</span>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: canContinue ? 1 : 0.4 }}
        whileHover={canContinue ? { scale: 1.05 } : {}}
        whileTap={canContinue ? { scale: 0.95 } : {}}
        disabled={!canContinue}
        onClick={onContinue}
        className="mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 font-semibold text-lg glow-pink cursor-pointer disabled:cursor-not-allowed border border-rose-300/30"
      >
        Continue 💕
      </motion.button>
    </div>
  )
}
