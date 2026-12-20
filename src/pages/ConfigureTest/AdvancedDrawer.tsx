import { Accordion } from '@/components/Accordion'
import { Checkbox } from '@/components/Checkbox'
import { DetailDrawer } from '@/components/DetailDrawer'
import { EmptyState } from '@/components/EmptyState'
import { ParameterField } from './ParameterField'
import { symbolLabel } from './symbolLabel'
import { resultGroups, type TestStep } from './parameters'
import type { Values } from './values'

export type AdvancedDrawerProps = {
  step: TestStep
  values: Values
  onChange: (values: Values) => void
  /** The result group shown open. */
  openGroup: string | null
  onOpenGroupChange: (id: string | null) => void
  onClose: () => void
}

/** The current step's further parameters, beside the test's essential ones. */
export function AdvancedDrawer({
  step,
  values,
  onChange,
  openGroup,
  onOpenGroupChange,
  onClose,
}: AdvancedDrawerProps) {
  const groups =
    step.id === 'results'
      ? resultGroups.filter((group) => values.groups[group.id])
      : []
  const empty = step.advanced.length === 0 && groups.length === 0

  return (
    <DetailDrawer
      className="configure__drawer"
      open
      onClose={onClose}
      title={step.title}
    >
      {empty && (
        <EmptyState
          size="card"
          illustration={null}
          headingLevel={3}
          title="No Parameters Found"
          description={
            step.id === 'results'
              ? 'Toggle on the sections to configure advanced parameters'
              : 'This step has no further parameters.'
          }
        />
      )}
      {step.advanced.map((parameter) => (
        <ParameterField
          key={parameter.id}
          parameter={parameter}
          values={values}
          onChange={onChange}
        />
      ))}
      {groups.map((group) => (
        <Accordion
          key={group.id}
          variant="divided"
          header={group.label}
          open={openGroup === group.id}
          onOpenChange={(open) => onOpenGroupChange(open ? group.id : null)}
        >
          {group.results.map((result) => (
            <div
              key={result.id}
              className="configure-check"
              data-parameter={result.id}
            >
              <Checkbox
                label={symbolLabel(result.label)}
                aria-label={result.label}
                checked={values.results[result.id]}
                onChange={(event) =>
                  onChange({
                    ...values,
                    results: {
                      ...values.results,
                      [result.id]: event.target.checked,
                    },
                  })
                }
              />
            </div>
          ))}
          {group.parameters.map((parameter) => (
            <ParameterField
              key={parameter.id}
              parameter={parameter}
              values={values}
              onChange={onChange}
            />
          ))}
        </Accordion>
      ))}
    </DetailDrawer>
  )
}
