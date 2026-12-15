import type { UserConfig } from '@commitlint/types'

const headerPattern =
  /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s+(\S.*)$/u

const allowedIcons = ['✨', '🐛', '🚑', '📝', '♻️', '🎨', '⚡', '✅', '🔧', '📦', '👷', '⏪', '🔥']

const normalizeIcon = (icon: string) => icon.replace(/\uFE0F/g, '')
const allowedIconSet = new Set(allowedIcons.map(normalizeIcon))

const graphemeSegmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

const config: UserConfig = {
  parserPreset: {
    parserOpts: {
      headerPattern,
      headerCorrespondence: ['type', 'subject'],
    },
  },
  plugins: [
    {
      rules: {
        'header-icon': ({ header }) => {
          const match = typeof header === 'string' ? headerPattern.exec(header) : null
          const icon = match?.[1]
          if (!icon) {
            return [false, 'header must follow "<icon> <action> <result> <related>"']
          }
          return [
            allowedIconSet.has(normalizeIcon(icon)),
            `icon must be one of: ${allowedIcons.join(' ')}`,
          ]
        },
        'header-max-characters': ({ header }, _when, value) => {
          const count = [...graphemeSegmenter.segment(header ?? '')].length
          return [
            count <= value,
            `header must be ${value} characters or fewer (found ${count})`,
          ]
        },
      },
    },
  ],
  rules: {
    'header-icon': [2, 'always'],
    'header-max-characters': [2, 'always', 60],
  },
}

export default config
