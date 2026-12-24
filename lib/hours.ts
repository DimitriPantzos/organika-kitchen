import { LOCATION, type DayHours } from "@/lib/locations"

export const STORE_TIMEZONE = "America/New_York"

export type HolidayHours = {
  date: string
  label: string
  open: string | null
  close: string | null
  closed: boolean
}

/** Date-specific hours for Christmas 2026 only. Regular weekly hours stay in LOCATION.hours. */
export const HOLIDAY_HOURS: HolidayHours[] = [
  {
    date: "2026-12-24",
    label: "Christmas Eve",
    open: "8:00 AM",
    close: "4:00 PM",
    closed: false,
  },
  {
    date: "2026-12-25",
    label: "Christmas Day",
    open: null,
    close: null,
    closed: true,
  },
]

/** Visible holiday note is shown through the end of this date in America/New_York. */
export const HOLIDAY_NOTICE_LAST_DATE = "2026-12-25"

export type ZonedNow = {
  ymd: string
  weekday: string
  minutes: number
}

export type DaySchedule = {
  open: string | null
  close: string | null
  closed: boolean
  holidayLabel?: string
}

export function getZonedNow(
  date: Date = new Date(),
  timeZone: string = STORE_TIMEZONE
): ZonedNow {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value])
  )

  const hour = Number(parts.hour) % 24
  const minute = Number(parts.minute)

  return {
    ymd: `${parts.year}-${parts.month}-${parts.day}`,
    weekday: parts.weekday,
    minutes: hour * 60 + minute,
  }
}

export function isHolidayNoticeVisible(
  date: Date = new Date(),
  timeZone: string = STORE_TIMEZONE
): boolean {
  return getZonedNow(date, timeZone).ymd <= HOLIDAY_NOTICE_LAST_DATE
}

export function holidayForDate(ymd: string): HolidayHours | undefined {
  return HOLIDAY_HOURS.find((holiday) => holiday.date === ymd)
}

export function parseClockToMinutes(time: string): number {
  const [clock, period] = time.split(" ")
  const [rawHour, rawMinute] = clock.split(":")
  let hour = Number(rawHour)
  const minute = Number(rawMinute)
  if (period === "PM" && hour !== 12) hour += 12
  if (period === "AM" && hour === 12) hour = 0
  return hour * 60 + minute
}

export function regularHoursForWeekday(weekday: string): DayHours {
  const match = LOCATION.hours.find((entry) => entry.day === weekday)
  if (!match) {
    throw new Error(`No regular hours for ${weekday}`)
  }
  return match
}

export function scheduleForDate(ymd: string, weekday: string): DaySchedule {
  const holiday = holidayForDate(ymd)
  if (holiday) {
    return {
      open: holiday.open,
      close: holiday.close,
      closed: holiday.closed,
      holidayLabel: holiday.label,
    }
  }

  const regular = regularHoursForWeekday(weekday)
  return {
    open: regular.open,
    close: regular.close,
    closed: Boolean(regular.closed),
  }
}

function addDaysYmd(ymd: string, days: number): string {
  const [year, month, day] = ymd.split("-").map(Number)
  const utc = new Date(Date.UTC(year, month - 1, day + days))
  return utc.toISOString().slice(0, 10)
}

function weekdayForYmd(ymd: string): string {
  const [year, month, day] = ymd.split("-").map(Number)
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

export type OpenStatus = {
  isOpen: boolean
  label: string
}

export function getOpenStatus(
  date: Date = new Date(),
  timeZone: string = STORE_TIMEZONE
): OpenStatus {
  const now = getZonedNow(date, timeZone)
  const today = scheduleForDate(now.ymd, now.weekday)

  if (!today.closed && today.open && today.close) {
    const opens = parseClockToMinutes(today.open)
    const closes = parseClockToMinutes(today.close)
    if (now.minutes >= opens && now.minutes < closes) {
      return { isOpen: true, label: `Open now · Closes ${today.close}` }
    }
    if (now.minutes < opens) {
      return { isOpen: false, label: `Closed · Opens ${today.open}` }
    }
  }

  for (let offset = 1; offset <= 8; offset++) {
    const ymd = addDaysYmd(now.ymd, offset)
    const next = scheduleForDate(ymd, weekdayForYmd(ymd))
    if (!next.closed && next.open) {
      const when = offset === 1 ? "tomorrow" : weekdayForYmd(ymd)
      return { isOpen: false, label: `Closed · Opens ${when} ${next.open}` }
    }
  }

  return { isOpen: false, label: "Closed" }
}

export function to24Hour(time: string): string {
  const minutes = parseClockToMinutes(time)
  const hour = Math.floor(minutes / 60)
  const minute = minutes % 60
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
}
