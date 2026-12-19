import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Card, CardFooter, CardHeader } from '@/components/Card'
import './StepCard.css'

export type StepCardProps = Omit<
  ComponentProps<'article'>,
  'title' | 'children'
> & {
  title: string
  headingLevel?: 2 | 3 | 4
  /** Trailing actions in the header, such as icon buttons. */
  actions?: ReactNode
  /** The content, usually fields. */
  children?: ReactNode
  /** Shows the Previous button. */
  onPrevious?: () => void
  /** Shows the main button: Next, or Save on a last step. */
  onNext?: () => void
  previousLabel?: string
  nextLabel?: string
  nextDisabled?: boolean
}

/** One step of a task: a title, its content and the buttons to move on. */
export function StepCard({
  title,
  headingLevel = 3,
  actions,
  children,
  onPrevious,
  onNext,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  nextDisabled = false,
  className,
  ...props
}: StepCardProps) {
  return (
    <Card
      {...props}
      className={['step-card', className].filter(Boolean).join(' ')}
      colorStrip={false}
      header={
        <CardHeader
          title={title}
          headingLevel={headingLevel}
          actions={actions}
        />
      }
      footer={
        (onPrevious || onNext) && (
          <CardFooter
            actions={
              <>
                {onPrevious && (
                  <Button
                    severity="secondary"
                    size="large"
                    onClick={onPrevious}
                  >
                    {previousLabel}
                  </Button>
                )}
                {onNext && (
                  <Button size="large" disabled={nextDisabled} onClick={onNext}>
                    {nextLabel}
                  </Button>
                )}
              </>
            }
          />
        )
      }
    >
      {children}
    </Card>
  )
}
