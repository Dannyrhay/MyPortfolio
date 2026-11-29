import { useEffect, useRef, useState, type MouseEvent } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import "./mobile-menu.css"

type NavigationItem = { label: string; href: string }

const mobileBreakpoint = "(max-width: 44rem)"

export function MobileMenu({ items }: { items: readonly NavigationItem[] }) {
  const [open, setOpen] = useState(false)
  const pendingHref = useRef<string | null>(null)

  useEffect(() => {
    const viewport = window.matchMedia(mobileBreakpoint)

    function handleViewportChange(event: MediaQueryListEvent) {
      if (!event.matches) setOpen(false)
    }

    viewport.addEventListener("change", handleViewportChange)
    return () => viewport.removeEventListener("change", handleViewportChange)
  }, [])

  function chooseDestination(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !href.startsWith("#")) return

    event.preventDefault()
    pendingHref.current = href
    setOpen(false)
  }

  function finishDismissal(event: Event) {
    const href = pendingHref.current
    pendingHref.current = null

    if (href) {
      event.preventDefault()
      const section = document.getElementById(href.slice(1))

      if (location.hash === href) section?.scrollIntoView()
      else location.hash = href

      const heading = section?.querySelector<HTMLElement>("h1, h2, h3") ?? section
      if (heading) {
        if (!heading.hasAttribute("tabindex")) {
          heading.setAttribute("tabindex", "-1")
          heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true })
        }
        heading.focus({ preventScroll: true })
      }
      return
    }

    if (!window.matchMedia(mobileBreakpoint).matches) {
      event.preventDefault()
      document.querySelector<HTMLElement>(".site-nav a")?.focus({ preventScroll: true })
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button className="mobile-menu-trigger" variant="outline" size="icon" aria-label="Open navigation">
          <Menu aria-hidden="true" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="mobile-menu-overlay" />
        <Dialog.Content className="mobile-menu-panel" aria-describedby={undefined} onCloseAutoFocus={finishDismissal}>
          <div className="mobile-menu-heading">
            <Dialog.Title>Menu</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close navigation">
                <X aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>
          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            <ul>
              {items.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={location.hash === item.href ? "location" : undefined}
                    onClick={event => chooseDestination(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
