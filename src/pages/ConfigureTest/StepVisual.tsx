import clamp from './assets/clamp.svg'
import curves from './assets/curves.svg'
import gage from './assets/gage.svg'
import results from './assets/results.svg'
import separation from './assets/separation.svg'
import speed from './assets/speed.svg'
import strength from './assets/strength.svg'
import tag from './assets/tag.svg'
import yieldPoint from './assets/yield.svg'
import type { StepId } from './parameters'
import type { Values } from './values'

type Visual = { src: string; alt: string; note?: string }

function visualFor(
  step: StepId,
  values: Values,
  specimenFocused: boolean,
): Visual {
  switch (step) {
    case 'specimen':
      return specimenFocused
        ? { src: tag, alt: 'A specimen with its barcode label' }
        : { src: curves, alt: 'Stress against strain for four types of curve' }
    case 'results':
      if (values.groups.strength)
        return {
          src: strength,
          alt: 'Stress-strain curve with the tensile strength marked',
        }
      if (values.groups.yield)
        return {
          src: yieldPoint,
          alt: 'Stress-strain curve with the yield point marked',
        }
      return {
        src: results,
        alt: 'Stress-strain curve with the points the test can report',
      }
    case 'preload':
      return {
        src: separation,
        alt: 'Specimen in the grips, the distance between them marked',
        note: "The distance between the upper and lower grips at the machine's start position.",
      }
    case 'grips':
      return {
        src: clamp,
        alt: 'Specimen in the grips, the clamping direction marked',
        note: 'Clamping pressure applied by the grips to hold the specimen',
      }
    case 'execution':
      return {
        src: speed,
        alt: 'Specimen in the grips, pulled apart',
        note: 'Movement speed of the crosshead during the test',
      }
    case 'strain':
      return {
        src: gage,
        alt: 'Specimen with extensometer arms marking the gage length',
        note: 'The length of the area of the specimen that is to be measured during the test',
      }
    case 'break':
      return {
        src: speed,
        alt: 'Specimen in the grips, pulled apart',
        note: 'The threshold to cut off the force during the test',
      }
  }
}

/** Shows what the current step's parameters are about. */
export function StepVisual({
  step,
  values,
  specimenFocused,
}: {
  step: StepId
  values: Values
  specimenFocused: boolean
}) {
  const { src, alt, note } = visualFor(step, values, specimenFocused)
  return (
    <div className="step-visual">
      <img src={src} alt={alt} />
      {note && <p className="step-visual__note">{note}</p>}
    </div>
  )
}
