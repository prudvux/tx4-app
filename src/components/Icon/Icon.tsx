import type { ComponentProps } from 'react'
import { icons, type IconArt, type IconSize } from './icons.generated'

export type IconName = keyof typeof icons

export type IconProps = Omit<ComponentProps<'svg'>, 'name' | 'children'> & {
  name: IconName
  size?: IconSize
  /** Names the icon for screen readers. Leave out when it is decorative. */
  label?: string
}

const pixels: Record<IconSize, number> = { small: 16, medium: 24, large: 32 }

export function Icon({ name, size = 'medium', label, ...props }: IconProps) {
  const sizes: Partial<Record<IconSize, IconArt>> = icons[name]
  // A few icons are drawn in one size only; it scales to the others.
  const art = sizes[size] ?? sizes.medium ?? sizes.large ?? sizes.small!

  return (
    <svg
      viewBox={art.box}
      width={pixels[size]}
      height={pixels[size]}
      fill="currentColor"
      {...(label
        ? { role: 'img', 'aria-label': label }
        : { 'aria-hidden': true })}
      {...props}
    >
      {art.paths.map(([d, evenOdd, colour], i) => (
        <path
          key={i}
          d={String(d)}
          fill={colour ? String(colour) : undefined}
          fillRule={evenOdd ? 'evenodd' : undefined}
        />
      ))}
    </svg>
  )
}
