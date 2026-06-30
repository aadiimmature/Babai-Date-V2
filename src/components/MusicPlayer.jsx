import { useEffect, useRef } from 'react'

export default function MusicPlayer({ playing }) {
  const audioRef = useRef(null)

  useEffect(() => {
    if (playing && audioRef.current) {
      audioRef.current.volume = 0.4
      audioRef.current.play().catch(() => {})
    }
  }, [playing])

  return (
    <audio ref={audioRef} loop preload="auto">
      <source src="/music.mp3" type="audio/mpeg" />
    </audio>
  )
}
