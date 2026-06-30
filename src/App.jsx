import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Loading from './components/Loading'
import Welcome from './components/Welcome'
import DatePicker from './components/DatePicker'
import ProposalGame from './components/ProposalGame'
import LoveLetter from './components/LoveLetter'
import Ending from './components/Ending'
import Background from './components/Background'
import MusicPlayer from './components/MusicPlayer'

const PAGES = {
  LOADING: 'loading',
  WELCOME: 'welcome',
  DATE: 'date',
  PROPOSAL: 'proposal',
  LETTER: 'letter',
  ENDING: 'ending',
}

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
}

export default function App() {
  const [page, setPage] = useState(PAGES.LOADING)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)

  const startMusic = useCallback(() => {
    setMusicPlaying(true)
  }, [])

  const restart = useCallback(() => {
    setPage(PAGES.WELCOME)
    setSelectedDate(null)
    setSelectedTime(null)
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Background />
      <MusicPlayer playing={musicPlaying} />

      <AnimatePresence mode="wait">
        {page === PAGES.LOADING && (
          <motion.div key="loading" {...pageVariants} className="relative z-10">
            <Loading onComplete={() => setPage(PAGES.WELCOME)} />
          </motion.div>
        )}

        {page === PAGES.WELCOME && (
          <motion.div key="welcome" {...pageVariants} className="relative z-10">
            <Welcome
              onOpenHeart={() => {
                startMusic()
                setPage(PAGES.DATE)
              }}
            />
          </motion.div>
        )}

        {page === PAGES.DATE && (
          <motion.div key="date" {...pageVariants} className="relative z-10">
            <DatePicker
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
              onContinue={() => setPage(PAGES.PROPOSAL)}
            />
          </motion.div>
        )}

        {page === PAGES.PROPOSAL && (
          <motion.div key="proposal" {...pageVariants} className="relative z-10">
            <ProposalGame onYes={() => setPage(PAGES.LETTER)} />
          </motion.div>
        )}

        {page === PAGES.LETTER && (
          <motion.div key="letter" {...pageVariants} className="relative z-10">
            <LoveLetter onComplete={() => setPage(PAGES.ENDING)} />
          </motion.div>
        )}

        {page === PAGES.ENDING && (
          <motion.div key="ending" {...pageVariants} className="relative z-10">
            <Ending onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
