import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { Icon } from '@/components/Icon'
import './Accordion.css'

export type AccordionProps = ComponentProps<'div'> & {
  header: ReactNode
  /** `filled` is a shaded box; `divided` is a title over a line, for lists of settings. */
  variant?: 'filled' | 'divided'
  subheading?: ReactNode
  /** Level of the heading around the header button, to fit the page outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Whether the content shows. Leave it out to let the accordion keep track. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** A disabled accordion is always closed. */
  disabled?: boolean
}

export function Accordion({
  header,
  variant = 'filled',
  subheading,
  headingLevel = 3,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
  ...props
}: AccordionProps) {
  const id = useId()
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  const isOpen = !disabled && (open ?? ownOpen)
  const Heading = `h${headingLevel}` as const

  const toggle = () => {
    setOwnOpen(!isOpen)
    onOpenChange?.(!isOpen)
  }

  const classes = [
    'accordion',
    `accordion--${variant}`,
    isOpen && 'accordion--open',
    className,
  ]

  return (
    <div {...props} className={classes.filter(Boolean).join(' ')}>
      <Heading className="accordion__heading">
        <button
          type="button"
          className="accordion__header"
          id={`${id}-button`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          aria-labelledby={`${id}-title`}
          aria-describedby={subheading ? `${id}-subheading` : undefined}
          disabled={disabled}
          onClick={toggle}
        >
          <span className="accordion__titles">
            <span className="accordion__title" id={`${id}-title`}>
              {header}
            </span>
            {subheading && (
              <span className="accordion__subheading" id={`${id}-subheading`}>
                {subheading}
              </span>
            )}
          </span>
          <Icon name={isOpen ? 'arrows/chevron-up' : 'arrows/chevron-down'} />
        </button>
      </Heading>
      {/* Stays mounted when closed, so what is typed in it is kept. */}
      <div
        className="accordion__panel"
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-title`}
        hidden={!isOpen}
      >
        {children}
      </div>
    </div>
  )
}
