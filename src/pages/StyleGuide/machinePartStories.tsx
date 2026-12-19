import type { ComponentType } from 'react'
import { LoadFrame } from '@/components/LoadFrame'
import { UpperGrip } from '@/components/UpperGrip'
import { VideoXtens } from '@/components/VideoXtens'
import { LowerGrip } from '@/components/LowerGrip'
import { MakroXtens } from '@/components/MakroXtens'
import { Specimen } from '@/components/Specimen'
import { RemoteControl } from '@/components/RemoteControl'
import { ControlPanel } from '@/components/ControlPanel'
import { SafetyDoor } from '@/components/SafetyDoor'
import { BaseStand } from '@/components/BaseStand'
import { LoadCell } from '@/components/LoadCell'
import { Crosshead } from '@/components/Crosshead'
import { ClipOnExtensometer } from '@/components/ClipOnExtensometer'
import type { PartView, PartViewerProps } from '@/components/PartViewer'
import type { Story } from './story'

function partStory(
  name: string,
  tag: string,
  Part: ComponentType<Omit<PartViewerProps, 'part'>>,
): Story {
  return {
    name,
    description: `${name} of the testing machine, in 3D.`,
    wide: true,
    controls: {
      view: {
        type: 'select',
        initial: 'iso',
        options: ['front', 'iso', 'side'],
      },
      controls: { type: 'boolean', initial: true },
    },
    render: (args) => (
      <Part view={args.view as PartView} controls={!!args.controls} />
    ),
    code: (args) =>
      [
        `<${tag}`,
        args.view !== 'iso' && `view="${args.view}"`,
        !args.controls && 'controls={false}',
        '/>',
      ]
        .filter(Boolean)
        .join(' '),
    examples: [],
  }
}

export const machinePartStories = {
  'load-frame': partStory('Load frame', 'LoadFrame', LoadFrame),
  'upper-grip': partStory('Upper grip', 'UpperGrip', UpperGrip),
  'lower-grip': partStory('Lower grip', 'LowerGrip', LowerGrip),
  specimen: partStory('Specimen', 'Specimen', Specimen),
  'remote-control': partStory('Remote control', 'RemoteControl', RemoteControl),
  'control-panel': partStory('Control panel', 'ControlPanel', ControlPanel),
  'safety-door': partStory('Safety door', 'SafetyDoor', SafetyDoor),
  'base-and-stand': partStory('Base and stand', 'BaseStand', BaseStand),
  'load-cell': partStory('Load cell', 'LoadCell', LoadCell),
  crosshead: partStory('Crosshead', 'Crosshead', Crosshead),
  'clip-on-extensometer': partStory(
    'Clip-on extensometer',
    'ClipOnExtensometer',
    ClipOnExtensometer,
  ),
  makroxtens: partStory('makroXtens extensometer', 'MakroXtens', MakroXtens),
  videoxtens: partStory('videoXtens extensometer', 'VideoXtens', VideoXtens),
}
