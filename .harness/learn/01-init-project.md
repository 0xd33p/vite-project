# Initialize project

> Record only installation steps using CLI commands, concisely, following the /unslop skill

## Bun Install

```bash
curl -fsSL https://bun.sh/install | bash
```

## Vite Install

```bash
# Scaffold source code in an empty directory
bun create vite .
# Select a framework: -> React
# Select a variant: -> TypeScript
# Which linter to use? -> Oxlint
# Add Vite DevTools? -> Yes
```

## Commitlint And Lefthook Install

> Commit header format: `<icon> <action> <result> <related>`, max 60 characters. Example: `✨ Add Tailwindcss`

```bash
bun add -d @commitlint/cli @commitlint/types lefthook

cat > commitlint.config.ts <<'EOF'
import type { UserConfig } from '@commitlint/types'

const headerPattern =
  /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s+(\S.*)$/u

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
        'header-icon': ({ header }) => [
          typeof header === 'string' && headerPattern.test(header),
          'header must follow "<icon> <action> <result> <related>"',
        ],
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
EOF

cat > lefthook.yml <<'EOF'
commit-msg:
  commands:
    commitlint:
      run: bunx commitlint --edit {1}
EOF

bunx lefthook install
```
