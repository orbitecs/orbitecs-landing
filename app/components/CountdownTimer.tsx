"use client"

import { useEffect, useState } from "react"

const TARGET_DATE = new Date("2026-12-01T00:00:00-03:00").getTime()
const EMPTY_TIME = { days: 0, hours: 0, minutes: 0, seconds: 0 }

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<typeof EMPTY_TIME | null>(null)

  useEffect(() => {
    const updateTimeLeft = () => setTimeLeft(calculateTimeLeft())
    updateTimeLeft()

    const timer = window.setInterval(updateTimeLeft, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const displayTime = timeLeft ?? EMPTY_TIME
  const blocks = [
    { label: "Días", value: displayTime.days },
    { label: "Horas", value: displayTime.hours },
    { label: "Minutos", value: displayTime.minutes },
    { label: "Segundos", value: displayTime.seconds },
  ]

  return (
    <div
      className="mt-8 grid grid-cols-4 border-y border-ink/15"
      aria-label="Tiempo restante para la entrada en vigencia"
      aria-live="off"
    >
      {blocks.map((block) => (
        <div
          key={block.label}
          className="border-r border-ink/10 px-2 py-5 last:border-r-0 sm:px-4"
        >
          <div className="font-mono text-2xl font-semibold tabular-nums sm:text-3xl">
            {timeLeft ? String(block.value).padStart(2, "0") : "—"}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[.08em] text-ink/50 sm:text-xs">
            {block.label}
          </div>
        </div>
      ))}
    </div>
  )
}

function calculateTimeLeft() {
  const difference = Math.max(0, TARGET_DATE - Date.now())
  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  }
}
