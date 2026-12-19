/** Times are 24-hour strings, as native time inputs use: "14:32" or "14:32:22". */
export type TimeParts = [hours: number, minutes: number, seconds: number]

const pad = (n: number) => String(n).padStart(2, '0')

export const parseTime = (time: string): TimeParts => {
  const [h = 0, m = 0, s = 0] = time.split(':').map(Number)
  return [h, m, s]
}

export const formatTime = (parts: TimeParts) => parts.map(pad).join(':')

/** "14:32" as "2:32 PM". */
export const twelveHour = (time: string) => {
  const [h, m] = parseTime(time)
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`
}

/** Every quarter of an hour of the day. */
export const quarterHours = Array.from({ length: 96 }, (_, i) =>
  formatTime([Math.floor(i / 4), (i % 4) * 15, 0]),
)
