import type { SystemConfigurationCardProps } from '@/components/SystemConfigurationCard'

// Sample content from the design, until the app has a data source.
export const currentUser = 'Rene Steiger'

export type SystemConfiguration = Pick<
  SystemConfigurationCardProps,
  'title' | 'fmax' | 'calibratedRange' | 'author' | 'extensometer' | 'highlight'
> & {
  id: string
  /** ISO local date and time. */
  created: string
  modified: string
  /** In use by a test now. */
  active: boolean
}

type Row = [
  title: string,
  fmax: number,
  range: string,
  created: string,
  modified: string,
  author: string,
  view?: 'clipOn' | 'video' | 'loadCell',
]

// prettier-ignore
const rows: Row[] = [
  ['Standard Vertical Tensile Testing Setup', 5, '1-10', '2026-11-20T14:27', '2026-11-27T14:27', 'Rene Steiger'],
  ['ZW1050 Mechanical Grip Testing Setup', 20, '1-20', '2026-11-20T13:15', '2026-11-27T13:15', 'Anna Müller', 'clipOn'],
  ['My System configuration for tensile test - Bottom', 50, '2-50', '2026-11-08T10:42', '2026-11-15T10:42', 'Lukas Weber'],
  ['ISO 527-2 Plastics Tensile - Z010 (10 kN)', 10, '0.2-10', '2026-11-10T16:08', '2026-11-17T16:08', 'Sophie Fischer', 'video'],
  ['Universal Tensile Testing Machine Setup', 5, '0.1-5', '2026-11-06T09:35', '2026-11-13T09:35', 'Max Schneider'],
  ['Precision Vertical Tensile Test Arrangement', 10, '0.2-10', '2026-11-05T14:52', '2026-11-12T14:52', 'Laura Becker'],
  ['Mechanical Grip Specimen Testing Setup', 5, '1-20', '2026-11-04T11:20', '2026-11-11T11:20', 'Rene Steiger'],
  ['My Tensile Testing Machine Setup 10kN', 10, '0.2-10', '2026-11-03T15:46', '2026-11-10T15:46', 'Rene Steiger', 'loadCell'],
  ['Central Specimen Alignment Test Setup', 10, '0.2-10', '2026-11-02T09:35', '2026-11-09T09:35', 'Anna Müller'],
  ['ZW1050 Standard Material Testing Setup', 50, '2-50', '2026-11-01T14:27', '2026-11-08T14:27', 'Lukas Weber', 'clipOn'],
  ['My System configuration for tensile test - Top', 50, '2-50', '2026-10-29T16:08', '2026-11-05T16:08', 'Max Schneider'],
  ['Upper and Lower Grip Tensile Test Setup', 50, '2-50', '2026-10-28T13:15', '2026-11-04T13:15', 'Rene Steiger'],
  ['Compact Vertical Tensile Testing Setup', 5, '0.1-5', '2026-10-27T09:35', '2026-11-03T09:35', 'Max Schneider'],
]

export const systemConfigurations: SystemConfiguration[] = rows.map(
  ([title, fmax, range, created, modified, author, view], index) => ({
    id: `configuration-${index + 1}`,
    title,
    fmax: `${fmax} kN`,
    calibratedRange: `${range} kN`,
    created,
    modified,
    author,
    active: index % 4 === 0,
    extensometer:
      view === 'clipOn'
        ? 'clipOnExtensometer'
        : view === 'video'
          ? 'videoXtens'
          : 'none',
    highlight: view === 'loadCell' ? 'loadCell' : undefined,
  }),
)

const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')

/** "2026-11-27T14:27" as "27 Nov 2026, 14:27". */
export function formatDateTime(iso: string) {
  const [date, time] = iso.split('T') as [string, string]
  const [year, month, day] = date.split('-') as [string, string, string]
  return `${day} ${months[Number(month) - 1]} ${year}, ${time}`
}
