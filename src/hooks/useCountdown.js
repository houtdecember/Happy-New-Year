import { useEffect, useState } from 'react'

function getTimeLeft(year) {
  const difference = new Date(year, 0, 1).getTime() - Date.now()
  const totalSeconds = Math.max(0, Math.floor(difference / 1000))
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

export function useCountdown(year) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(year))

  useEffect(() => {
    const timerId = window.setInterval(() => setTimeLeft(getTimeLeft(year)), 1000)
    return () => window.clearInterval(timerId)
  }, [year])

  return timeLeft
}