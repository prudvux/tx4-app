import type { TestCardProps } from '@/components/TestCard'

// Sample content from the design, until the app has a data source.
export const userName = 'Manfred'

type Recent = Extract<TestCardProps, { variant: 'series' | 'program' }> & {
  id: string
}

export const recentTests: Recent[] = [
  {
    id: 'series-261108',
    variant: 'series',
    testType: 'tensile',
    title: 'Tensile Tests_261108_ISO 527-2 (2019)',
    date: 'Yesterday, 16:25',
    author: 'You',
    specimenCount: 4,
  },
  {
    id: 'program-plastics',
    variant: 'program',
    testType: 'tensile',
    title: 'Tensile tests on plastic materials',
    standard: 'ISO 527-2 (2019)',
    date: '15 Nov, 10:42',
    author: 'R. Steiger',
  },
  {
    id: 'zwickroell-compression',
    variant: 'program',
    source: 'zwickroell',
    locked: true,
    testType: 'compression',
    title: 'Compression tests on plastic materials',
    standard: 'ISO 527-2 (2019)',
  },
]
