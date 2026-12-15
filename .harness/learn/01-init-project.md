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
```

Add to `vite.config.ts`:

```diff
+import { resolve } from 'node:path'
+import tailwindcss from '@tailwindcss/vite'
 ...
-  plugins: [react()],
+  plugins: [react(), tailwindcss()],
+  resolve: {
+    alias: {
+      '@': resolve(import.meta.dirname, './src'),
+    },
+  },
```

Add to `src/index.css`:

```css
@import 'tailwindcss';
```

Add to `tsconfig.app.json` and `tsconfig.json` under `compilerOptions`:

```json
"paths": {
  "@/*": ["./src/*"]
}
```

## Shadcn UI Install

> Requires the `@/*` path alias in `tsconfig.json` (see Tailwind CSS Install). Without it, shadcn writes components to a literal `@/` directory at the project root.

```bash
bunx --bun shadcn@latest init -t vite
# Select a component library: -> Base UI (Recommended)
# Which preset would you like to use? -> Maia

bunx --bun shadcn@latest add --all --overwrite
```

Init creates `components.json`, `src/lib/utils.ts`, installs dependencies in `package.json`, and sets up theme tokens in `src/index.css`. `add --all --overwrite` adds all components to `src/components/ui/` and overwrites existing ones.

## Prettier Install

```bash
bun add -d prettier
```

Create `.prettierrc`:

```json
{
  "semi": false,
  "singleQuote": true
}
```

Create `.prettierignore`:

```text
dist
node_modules
bun.lock
```

Add to `package.json` scripts:

```json
"format": "prettier --write .",
"format:check": "prettier --check ."
```

Add to `lefthook.yml`:

```yaml
pre-commit:
  commands:
    prettier:
      glob: '*.{ts,tsx,js,jsx,json,css,md,html,yml,yaml}'
      run: bunx prettier --write {staged_files}
      stage_fixed: true
```

## Storybook Install

```bash
bunx --bun storybook@latest init --yes --no-dev --package-manager bun --no-agent --disable-telemetry
```

Init adds `.storybook/`, `src/stories/`, `storybook` and `build-storybook` scripts to `package.json`, Vitest browser config to `vite.config.ts`, and Storybook skill instructions to `AGENTS.md`.
