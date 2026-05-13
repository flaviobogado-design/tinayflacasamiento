import { useEffect, useState } from 'react'

// Live countdown to an ISO timestamp. Updates every second.
export function useCountdown(targetISO) {
  const target = new Date(targetISO).getTime()
  const calc = () => {
    const ms = Math.max(0, target - Date.now())
    return {
      d: Math.floor(ms / 86_400_000),
      h: Math.floor((ms % 86_400_000) / 3_600_000),
      m: Math.floor((ms % 3_600_000) / 60_000),
      s: Math.floor((ms % 60_000) / 1000),
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetISO])
  return t
}

export const pad = (n) => String(n).padStart(2, '0')
