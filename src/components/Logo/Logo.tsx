import type { ComponentProps } from 'react'
import { logos } from './logos.generated'

export type LogoName = keyof typeof logos

export type LogoProps = Omit<ComponentProps<'svg'>, 'name' | 'children'> & {
  name: LogoName
}

const labels: Record<LogoName, string> = {
  'roell-logo': 'ZwickRoell',
  'testxpert-logo': 'testXpert',
  'test-data-management': 'Test Data Management',
}

/** Brand logos keep their own colours. Set `height` to scale one. */
export function Logo({ name, height, width, ...props }: LogoProps) {
  const art: (typeof logos)[LogoName] & { image?: string } = logos[name]

  return (
    <svg
      viewBox={`0 0 ${art.width} ${art.height}`}
      height={height ?? art.height}
      width={width ?? (Number(height ?? art.height) * art.width) / art.height}
      role="img"
      aria-label={labels[name]}
      {...props}
    >
      {art.image && (
        <image href={art.image} width={art.width} height={art.height} />
      )}
      {art.shapes.map((shape, i) => (
        <path key={i} d={shape.d} fill={shape.colour} />
      ))}
    </svg>
  )
}
