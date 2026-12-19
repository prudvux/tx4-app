/** "System Configuration_Z010_2026-11-08", numbered if that name is taken. */
export function newConfigurationTitle(
  date: Date,
  taken: readonly string[] = [],
  machine = 'Z010',
) {
  const two = (n: number) => String(n).padStart(2, '0')
  const day = `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
  const base = `System Configuration_${machine}_${day}`
  let title = base
  for (let n = 2; taken.includes(title); n++) title = `${base}_${n}`
  return title
}
