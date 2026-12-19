/** Calendar arithmetic on local dates, with the time of day dropped. */
export type DateRange = { start: Date; end: Date }

export const day = (year: number, month: number, date: number) => {
  const result = new Date(year, month, date)
  // The constructor reads years below 100 as 19xx.
  result.setFullYear(year, month, date)
  return result
}

export const startOfDay = (d: Date) =>
  day(d.getFullYear(), d.getMonth(), d.getDate())

export const addDays = (d: Date, count: number) =>
  day(d.getFullYear(), d.getMonth(), d.getDate() + count)

/** Keeps the day of the month, or the last one of a shorter month. */
export const addMonths = (d: Date, count: number) => {
  const last = day(d.getFullYear(), d.getMonth() + count + 1, 0)
  return day(
    last.getFullYear(),
    last.getMonth(),
    Math.min(d.getDate(), last.getDate()),
  )
}

export const isSameDay = (a: Date, b: Date) =>
  startOfDay(a).getTime() === startOfDay(b).getTime()

export const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()

/** The weeks, Sunday first, that cover a month. */
export const weeksOf = (month: Date) => {
  const first = day(month.getFullYear(), month.getMonth(), 1)
  const last = day(month.getFullYear(), month.getMonth() + 1, 0)
  const weeks: Date[][] = []
  for (
    let sunday = addDays(first, -first.getDay());
    sunday <= last;
    sunday = addDays(sunday, 7)
  ) {
    weeks.push(Array.from({ length: 7 }, (_, i) => addDays(sunday, i)))
  }
  return weeks
}

/** Week 1 is the week, starting on Sunday, that holds 1 January. */
export const weekNumber = (week: Date[]) => {
  const saturday = week[6]
  const newYear = day(saturday.getFullYear(), 0, 1)
  const firstSunday = addDays(newYear, -newYear.getDay())
  const days = (week[0].getTime() - firstSunday.getTime()) / 86_400_000
  return Math.round(days / 7) + 1
}
