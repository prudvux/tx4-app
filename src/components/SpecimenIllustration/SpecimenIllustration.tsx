import type { ComponentProps } from 'react'
import { viewLabels, type SpecimenView } from './viewLabels'
import './SpecimenIllustration.css'

export type SpecimenProps<View extends SpecimenView> = Omit<
  ComponentProps<'img'>,
  'src' | 'width' | 'height' | 'children'
> & {
  view?: View
  /** Width and height in pixels. The drawing is square. */
  size?: number
}

/**
 * The base of the specimen illustrations. Use one of them, such as
 * FlatSpecimen. Pass `alt=""` when the drawing is only decoration.
 */
export function SpecimenIllustration({
  shape,
  view,
  src,
  size = 160,
  alt,
  className = '',
  ...props
}: Omit<SpecimenProps<SpecimenView>, 'view'> & {
  shape: string
  view: SpecimenView
  src: string
}) {
  return (
    <img
      className={`specimen-illustration ${className}`.trim()}
      src={src}
      width={size}
      height={size}
      alt={alt ?? `${shape}, ${viewLabels[view]}`}
      {...props}
    />
  )
}
