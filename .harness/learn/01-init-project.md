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

> Commit header format: `<icon> <action> <result> <related>`, max 60 characters. Allowed icons: ✨ 🐛 🚑 📝 ♻️ 🎨 ⚡ ✅ 🔧 📦 👷 ⏪ 🔥
>
> Example: `✨ Add Tailwindcss`

```bash
bun add -d @commitlint/cli @commitlint/types lefthook

cat > commitlint.config.ts <<'EOF'
import type { Rule, UserConfig } from '@commitlint/types'

const headerPattern =
  /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s+(\S.*)$/u

const allowedIcons = ['✨', '🐛', '🚑', '📝', '♻️', '🎨', '⚡', '✅', '🔧', '📦', '👷', '⏪', '🔥']

const normalizeIcon = (icon: string) => icon.replace(/\uFE0F/g, '')
const allowedIconSet = new Set(allowedIcons.map(normalizeIcon))

const graphemeSegmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

const headerIcon: Rule = ({ header }) => {
  const match = typeof header === 'string' ? headerPattern.exec(header) : null
  const icon = match?.[1]
  if (!icon) {
    return [false, 'header must follow "<icon> <action> <result> <related>"']
  }
  return [
    allowedIconSet.has(normalizeIcon(icon)),
    `icon must be one of: ${allowedIcons.join(' ')}`,
  ]
}

const headerMaxCharacters: Rule<number> = ({ header }, _when, value = 60) => {
  const count = [...graphemeSegmenter.segment(header ?? '')].length
  return [
    count <= value,
    `header must be ${value} characters or fewer (found ${count})`,
  ]
}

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
        'header-icon': headerIcon,
        'header-max-characters': headerMaxCharacters,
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

## Tailwind CSS Install

```bash
bun add -d tailwindcss @tailwindcss/vite

cat > vite.config.ts <<'EOF'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
    },
  },
})
EOF

printf '@import "tailwindcss";\n' > src/index.css

cat > tsconfig.app.json <<'EOF'
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,

    /* Path aliases */
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
EOF
```

