"use client"

import { useEffect, useState } from "react"
import {
  HOLIDAY_HOURS,
  getOpenStatus,
  isHolidayNoticeVisible,
} from "@/lib/hours"

type Tone = "default" | "footer" | "onDark"

const TONE_CLASS: Record<Tone, string> = {
  default: "text-foreground",
  footer: "text-white/70",
  onDark: "text-white",
}

export function HolidayHoursNotice({ tone = "default" }: { tone?: Tone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const update = () => setVisible(isHolidayNoticeVisible())
    update()
    const id = window.setInterval(update, 60_000)
    return () => window.clearInterval(id)
  }, [])

  if (!visible) return null

  return (
    <div
      className={`holiday-hours-note mt-2 text-sm ${TONE_CLASS[tone]}`}
      data-holiday-hours="christmas-2026"
    >
      <p className="font-semibold">Holiday hours</p>
      <ul className="mt-1 space-y-0.5">
        {HOLIDAY_HOURS.map((holiday) => (
          <li key={holiday.date}>
            {holiday.label},{" "}
            {holiday.date === "2026-12-24" ? "December 24" : "December 25"}:{" "}
            {holiday.closed ? "Closed" : `${holiday.open} – ${holiday.close}`}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function OpenClosedStatus({ tone = "default" }: { tone?: Tone }) {
  const [label, setLabel] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      const status = getOpenStatus()
      setLabel(status.label)
      setIsOpen(status.isOpen)
    }
    update()
    const id = window.setInterval(update, 30_000)
    return () => window.clearInterval(id)
  }, [])

  if (!label) return null

  return (
    <p
      className={`mt-2 text-sm font-semibold ${
        isOpen
          ? tone === "footer"
            ? "text-garden-300"
            : "text-garden-700"
          : TONE_CLASS[tone]
      }`}
      data-open-status={isOpen ? "open" : "closed"}
    >
      {label}
    </p>
  )
}

export function HoursExtras({ tone = "default" }: { tone?: Tone }) {
  return (
    <>
      <HolidayHoursNotice tone={tone} />
      <OpenClosedStatus tone={tone} />
    </>
  )
}
