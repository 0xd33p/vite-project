import type { StylePreset } from '../../.storybook/style-preset-context'
import type { StyleUi } from '../components/block-ui-context'
import * as luma from './styles/luma'
import * as lyra from './styles/lyra'
import * as maia from './styles/maia'
import * as mira from './styles/mira'
import * as nova from './styles/nova'
import * as rhea from './styles/rhea'
import * as sera from './styles/sera'
import * as vega from './styles/vega'

const styleUi: Record<StylePreset, StyleUi> = {
  maia: maia,
  nova: nova,
  vega: vega,
  lyra: lyra,
  mira: mira,
  luma: luma,
  sera: sera,
  rhea: rhea,
}

export { styleUi }
