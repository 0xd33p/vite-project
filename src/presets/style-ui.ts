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
  maia: maia as unknown as StyleUi,
  nova: nova as unknown as StyleUi,
  vega: vega as unknown as StyleUi,
  lyra: lyra as unknown as StyleUi,
  mira: mira as unknown as StyleUi,
  luma: luma as unknown as StyleUi,
  sera: sera as unknown as StyleUi,
  rhea: rhea as unknown as StyleUi,
}

export { styleUi }
