import { expect } from 'storybook/test'

function getSlot(canvasElement: HTMLElement, name: string) {
  return canvasElement.querySelector<HTMLElement>(`[data-slot="${name}"]`)
}

function getSlots(canvasElement: HTMLElement, name: string) {
  return Array.from(
    canvasElement.querySelectorAll<HTMLElement>(`[data-slot="${name}"]`),
  )
}

function getContentRight(canvasElement: HTMLElement) {
  const card = getSlot(canvasElement, 'banner-card')
  if (card) {
    const border = parseFloat(getComputedStyle(card).borderRightWidth) || 0
    return card.getBoundingClientRect().right - border - 16
  }
  const container = getSlot(canvasElement, 'container')
  expect(container).toBeTruthy()
  const style = getComputedStyle(container!)
  return (
    container!.getBoundingClientRect().right - parseFloat(style.paddingRight)
  )
}

function expectSurface(canvasElement: HTMLElement, boxed: boolean) {
  const banner = getSlot(canvasElement, 'banner')
  expect(banner).toBeTruthy()
  expect(banner).toHaveAttribute('data-surface', boxed ? 'card' : 'plain')
  const card = getSlot(canvasElement, 'banner-card')
  if (boxed) {
    expect(card).toBeTruthy()
    expect(getComputedStyle(card!).boxShadow).not.toBe('none')
  } else {
    expect(card).toBeNull()
  }
  return card
}

function expectInlineLayout(canvasElement: HTMLElement, boxed: boolean) {
  const banner = getSlot(canvasElement, 'banner')
  expect(banner).toHaveAttribute('data-layout', 'inline')
  const card = expectSurface(canvasElement, boxed)
  if (card && window.innerWidth >= 1024) {
    const height = card.getBoundingClientRect().height
    expect(height).toBeGreaterThanOrEqual(78)
    expect(height).toBeLessThanOrEqual(82)
  }

  const icon = getSlot(canvasElement, 'banner-icon')
  const copy = getSlot(canvasElement, 'banner-copy')
  const controls = getSlot(canvasElement, 'banner-controls')
  expect(icon).toBeTruthy()
  expect(copy).toBeTruthy()
  expect(controls).toBeTruthy()
  const iconRect = icon!.getBoundingClientRect()
  expect(Math.round(iconRect.width)).toBe(48)
  expect(Math.round(iconRect.height)).toBe(48)
  expect(getComputedStyle(icon!).borderTopWidth).not.toBe('0px')
  expect(
    copy!.getBoundingClientRect().left - iconRect.right,
  ).toBeGreaterThanOrEqual(14)
  expect(
    copy!.getBoundingClientRect().left - iconRect.right,
  ).toBeLessThanOrEqual(18)

  if (window.innerWidth < 1024) {
    return
  }
  const controlsRect = controls!.getBoundingClientRect()
  const copyRect = copy!.getBoundingClientRect()
  expect(controlsRect.left).toBeGreaterThan(copyRect.left)
  expect(controlsRect.left).toBeGreaterThanOrEqual(copyRect.right - 1)
  expect(
    Math.abs(controlsRect.right - getContentRight(canvasElement)),
  ).toBeLessThanOrEqual(1.5)

  const dismiss = getSlot(canvasElement, 'banner-dismiss')
  if (dismiss) {
    const rect = dismiss.getBoundingClientRect()
    expect(Math.round(rect.width)).toBe(24)
    expect(Math.round(rect.height)).toBe(24)
    expect(dismiss.querySelector('svg')).toBeTruthy()
  }
}

function expectNewsletterForm(canvasElement: HTMLElement) {
  const form = getSlot(canvasElement, 'banner-form')
  expect(form).toBeTruthy()
  const input = form!.querySelector<HTMLInputElement>('input[type="email"]')
  const submit = form!.querySelector<HTMLButtonElement>('button[type="submit"]')
  expect(input).toBeTruthy()
  expect(submit).toBeTruthy()
  const submitIcon = getSlot(canvasElement, 'banner-submit-icon')
  expect(submitIcon).toBeTruthy()
  expect(submitIcon!.querySelector('svg')).toBeTruthy()
  if (window.innerWidth >= 1024) {
    expect(Math.round(input!.getBoundingClientRect().width)).toBe(224)
    expect(Math.round(input!.getBoundingClientRect().height)).toBe(32)
    expect(Math.round(submit!.getBoundingClientRect().height)).toBe(32)
  }
}

function expectActionOrder(
  canvasElement: HTMLElement,
  expected: { kind: string; label: string; href: string }[],
) {
  const actions = getSlots(canvasElement, 'banner-action')
  expect(actions).toHaveLength(expected.length)
  expected.forEach((item, index) => {
    const action = actions[index]!
    expect(action).toHaveAttribute('data-action', item.kind)
    expect(action).toHaveAttribute('href', item.href)
    expect(action).toHaveTextContent(item.label)
  })
  return actions
}

function expectCookieActions(canvasElement: HTMLElement) {
  const actions = expectActionOrder(canvasElement, [
    { kind: 'tertiary', label: 'Preferences', href: '#preferences' },
    { kind: 'secondary', label: 'Decline', href: '#decline' },
    { kind: 'primary', label: 'Accept All', href: '#accept' },
  ])
  const tertiaryBackground = getComputedStyle(actions[0]!).backgroundColor
  const secondaryBackground = getComputedStyle(actions[1]!).backgroundColor
  const primaryBackground = getComputedStyle(actions[2]!).backgroundColor
  expect(
    tertiaryBackground === 'rgba(0, 0, 0, 0)' ||
      tertiaryBackground === 'transparent',
  ).toBe(true)
  expect(secondaryBackground).not.toBe('rgba(0, 0, 0, 0)')
  expect(primaryBackground).not.toBe('rgba(0, 0, 0, 0)')
  expect(secondaryBackground).not.toBe(primaryBackground)
}

function expectCookieDescriptionLines(
  canvasElement: HTMLElement,
  wrapped: boolean,
) {
  if (window.innerWidth < 1024) {
    return
  }
  const description = getSlot(canvasElement, 'banner-description')
  expect(description).toBeTruthy()
  const height = description!.getBoundingClientRect().height
  if (wrapped) {
    expect(height).toBeGreaterThanOrEqual(36)
  } else {
    expect(height).toBeLessThanOrEqual(26)
  }
}

type StripExpectations = {
  boxed: boolean
  align: 'start' | 'center'
  underlined: boolean
  fullBleed?: boolean
  accent?: boolean
  icon?: boolean
  dismiss?: boolean
  actionLabel: string
  actionHref: string
  actionIcon?: boolean
}

function expectStripLayout(
  canvasElement: HTMLElement,
  options: StripExpectations,
) {
  const banner = getSlot(canvasElement, 'banner')
  expect(banner).toBeTruthy()
  expect(banner).toHaveAttribute('data-layout', 'strip')
  expect(banner).toHaveAttribute('data-align', options.align)
  expect(banner).toHaveAttribute(
    'data-variant',
    options.accent ? 'accent' : options.fullBleed ? 'muted' : 'default',
  )
  const card = expectSurface(canvasElement, options.boxed)
  if (card && window.innerWidth >= 1024) {
    const height = card.getBoundingClientRect().height
    expect(height).toBeGreaterThanOrEqual(54)
    expect(height).toBeLessThanOrEqual(60)
  }

  const content = getSlot(canvasElement, 'banner-strip-content')
  expect(content).toBeTruthy()
  const justifyContent = getComputedStyle(content!).justifyContent
  if (options.align === 'center') {
    expect(justifyContent).toBe('center')
  } else {
    expect(justifyContent).not.toBe('center')
  }

  const title = getSlot(canvasElement, 'banner-title')
  const action = getSlot(canvasElement, 'banner-action')
  expect(title).toBeTruthy()
  expect(action).toBeTruthy()
  expect(action).toHaveAttribute('href', options.actionHref)
  expect(action).toHaveTextContent(options.actionLabel)
  expect(
    Boolean(action!.querySelector('[data-slot="banner-action-icon"] svg')),
  ).toBe(Boolean(options.actionIcon))
  const decoration = getComputedStyle(action!).textDecorationLine
  if (options.underlined) {
    expect(decoration).toContain('underline')
  } else {
    expect(decoration).not.toContain('underline')
  }

  if (window.innerWidth >= 1024) {
    const titleRect = title!.getBoundingClientRect()
    const actionRect = action!.getBoundingClientRect()
    expect(actionRect.left).toBeGreaterThanOrEqual(titleRect.right)
    expect(
      Math.abs(
        titleRect.top +
          titleRect.height / 2 -
          (actionRect.top + actionRect.height / 2),
      ),
    ).toBeLessThanOrEqual(2)
  }

  const icon = getSlot(canvasElement, 'banner-icon')
  if (options.icon) {
    expect(icon).toBeTruthy()
    const iconRect = icon!.getBoundingClientRect()
    expect(Math.round(iconRect.width)).toBeLessThanOrEqual(20)
    expect(Math.round(iconRect.height)).toBeLessThanOrEqual(20)
  } else {
    expect(icon).toBeNull()
  }

  const dismiss = getSlot(canvasElement, 'banner-dismiss')
  if (options.dismiss) {
    expect(dismiss).toBeTruthy()
    if (window.innerWidth >= 1024) {
      expect(
        Math.abs(
          dismiss!.getBoundingClientRect().right -
            getContentRight(canvasElement),
        ),
      ).toBeLessThanOrEqual(1.5)
    }
  } else {
    expect(dismiss).toBeNull()
  }

  if (options.fullBleed && window.innerWidth >= 1024) {
    const rect = banner!.getBoundingClientRect()
    expect(Math.abs(rect.left)).toBeLessThanOrEqual(1)
    expect(Math.abs(rect.right - window.innerWidth)).toBeLessThanOrEqual(1)
    expect(getComputedStyle(banner!).backgroundColor).not.toBe(
      'rgba(0, 0, 0, 0)',
    )
    const height = rect.height
    if (options.accent) {
      expect(height).toBeGreaterThanOrEqual(46)
      expect(height).toBeLessThanOrEqual(50)
    } else {
      expect(height).toBeGreaterThanOrEqual(54)
      expect(height).toBeLessThanOrEqual(58)
    }
  }

  if (window.innerWidth >= 1024) {
    const contentRect = content!.getBoundingClientRect()
    const children = Array.from(content!.children).filter(
      (child) => child.getBoundingClientRect().width > 0,
    )
    const first = children[0]!.getBoundingClientRect()
    const last = children[children.length - 1]!.getBoundingClientRect()
    if (options.align === 'center') {
      const leftGap = first.left - contentRect.left
      const rightGap = contentRect.right - last.right
      expect(Math.abs(leftGap - rightGap)).toBeLessThanOrEqual(2)
    } else {
      expect(first.left - contentRect.left).toBeLessThanOrEqual(1.5)
    }
  }
}

export {
  expectActionOrder,
  expectCookieActions,
  expectCookieDescriptionLines,
  expectInlineLayout,
  expectNewsletterForm,
  expectStripLayout,
  getSlot,
}
