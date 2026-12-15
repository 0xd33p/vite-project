function CoverMedia() {
  return (
    <div className="flex h-36 items-end bg-muted p-4">
      <span className="text-sm text-muted-foreground">Workspace cover</span>
    </div>
  )
}

const workspaceBreadcrumbs = [
  { label: 'Workspace', href: '#workspace' },
  { label: 'Settings', href: '#settings' },
  { label: 'Notifications' },
]

const notificationTabs = [
  { label: 'Notifications', value: 'notifications' },
  { label: 'Projects', value: 'projects' },
  { label: 'Billing', value: 'billing' },
  { label: 'Profile', value: 'profile' },
]

export { CoverMedia, notificationTabs, workspaceBreadcrumbs }
