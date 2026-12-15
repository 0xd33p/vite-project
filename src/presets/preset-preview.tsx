import { useContext } from 'react'
import {
  StylePresetContext,
  type StylePreset,
} from '../../.storybook/style-preset-context'
import * as maia from './styles/maia'
import * as nova from './styles/nova'
import * as vega from './styles/vega'
import * as lyra from './styles/lyra'
import * as mira from './styles/mira'
import * as luma from './styles/luma'
import * as sera from './styles/sera'
import * as rhea from './styles/rhea'

type StyleUi = typeof maia

const styleUi: Record<StylePreset, StyleUi> = {
  maia,
  nova: nova as unknown as StyleUi,
  vega: vega as unknown as StyleUi,
  lyra: lyra as unknown as StyleUi,
  mira: mira as unknown as StyleUi,
  luma: luma as unknown as StyleUi,
  sera: sera as unknown as StyleUi,
  rhea: rhea as unknown as StyleUi,
}

const styleLabels: Record<StylePreset, string> = {
  maia: 'Maia',
  nova: 'Nova',
  vega: 'Vega',
  lyra: 'Lyra',
  mira: 'Mira',
  luma: 'Luma',
  sera: 'Sera',
  rhea: 'Rhea',
}

function PresetPreview() {
  const style = useContext(StylePresetContext)
  const ui = styleUi[style]
  const label = styleLabels[style]

  return (
    <main
      data-slot="preset-preview"
      data-style={style}
      className="min-h-screen bg-background text-foreground"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-2">
          <ui.Badge variant="secondary" className="w-fit">
            {label} style
          </ui.Badge>
          <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Preset preview
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Use the Style, Preset, and Theme controls in the toolbar to compare
            shadcn styles, token presets, and dark mode on the same layout.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <ui.Card>
            <ui.CardHeader>
              <ui.CardTitle>Workspace settings</ui.CardTitle>
              <ui.CardDescription>
                Preview fields, tabs, buttons, and surfaces in the {label}{' '}
                style.
              </ui.CardDescription>
              <ui.CardAction>
                <ui.Badge variant="outline">{label}</ui.Badge>
              </ui.CardAction>
            </ui.CardHeader>
            <ui.CardContent>
              <ui.Tabs defaultValue="general" className="w-full">
                <ui.TabsList>
                  <ui.TabsTrigger value="general">General</ui.TabsTrigger>
                  <ui.TabsTrigger value="billing">Billing</ui.TabsTrigger>
                  <ui.TabsTrigger value="members">Members</ui.TabsTrigger>
                </ui.TabsList>
                <ui.TabsContent
                  value="general"
                  className="flex flex-col gap-4 pt-3"
                >
                  <div className="grid gap-2">
                    <ui.Label htmlFor="workspace-name">Workspace name</ui.Label>
                    <ui.Input id="workspace-name" defaultValue="Acme Studio" />
                  </div>
                  <div className="grid gap-2">
                    <ui.Label htmlFor="workspace-slug">Workspace slug</ui.Label>
                    <ui.Input id="workspace-slug" defaultValue="acme-studio" />
                  </div>
                </ui.TabsContent>
                <ui.TabsContent
                  value="billing"
                  className="flex flex-col gap-2 pt-3"
                >
                  <h2 className="font-heading text-base font-medium">
                    Plan and invoices
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Manage the subscription and download past invoices.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <ui.Badge>Pro plan</ui.Badge>
                    <ui.Badge variant="outline">Annual billing</ui.Badge>
                  </div>
                </ui.TabsContent>
                <ui.TabsContent
                  value="members"
                  className="flex flex-col gap-2 pt-3"
                >
                  <h2 className="font-heading text-base font-medium">
                    Team members
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Invite teammates and control access to this workspace.
                  </p>
                </ui.TabsContent>
              </ui.Tabs>
            </ui.CardContent>
            <ui.CardFooter className="justify-end gap-2">
              <ui.Button variant="outline">Cancel</ui.Button>
              <ui.Button>Save changes</ui.Button>
            </ui.CardFooter>
          </ui.Card>

          <div className="flex flex-col gap-6">
            <ui.Card>
              <ui.CardHeader>
                <ui.CardTitle>Notifications</ui.CardTitle>
                <ui.CardDescription>
                  Check switches, checkboxes, and sliders.
                </ui.CardDescription>
              </ui.CardHeader>
              <ui.CardContent className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4">
                  <ui.Label htmlFor="weekly-digest">Weekly digest</ui.Label>
                  <ui.Switch
                    id="weekly-digest"
                    defaultChecked
                    aria-label="Weekly digest"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <ui.Checkbox
                    id="product-updates"
                    defaultChecked
                    aria-label="Product updates"
                  />
                  <ui.Label htmlFor="product-updates">Product updates</ui.Label>
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <ui.Label id="digest-size-label">Digest size</ui.Label>
                    <span className="text-xs text-muted-foreground">60%</span>
                  </div>
                  <ui.Slider
                    defaultValue={[60]}
                    aria-labelledby="digest-size-label"
                  />
                </div>
              </ui.CardContent>
            </ui.Card>

            <ui.Card>
              <ui.CardHeader>
                <ui.CardTitle>Actions and feedback</ui.CardTitle>
                <ui.CardDescription>
                  Compare buttons, badges, and alerts.
                </ui.CardDescription>
              </ui.CardHeader>
              <ui.CardContent className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  <ui.Button>Primary</ui.Button>
                  <ui.Button variant="secondary">Secondary</ui.Button>
                  <ui.Button variant="outline">Outline</ui.Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <ui.Badge>New</ui.Badge>
                  <ui.Badge variant="secondary">Beta</ui.Badge>
                  <ui.Badge variant="outline">Draft</ui.Badge>
                </div>
                <ui.Alert>
                  <ui.AlertTitle>Style preview active</ui.AlertTitle>
                  <ui.AlertDescription>
                    Components on this page use the {label} style from the
                    shadcn registry.
                  </ui.AlertDescription>
                </ui.Alert>
              </ui.CardContent>
            </ui.Card>
          </div>
        </div>
      </div>
    </main>
  )
}

export { PresetPreview }
