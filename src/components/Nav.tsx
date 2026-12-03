import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#home"
          className="font-display text-xl tracking-wide text-charcoal"
        >
          Minh Huyền
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1)
            if ('isButton' in item && item.isButton) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="bg-charcoal px-5 py-2 text-sm tracking-wide text-ivory transition-colors hover:bg-burgundy"
                >
                  {item.label}
                </a>
              )
            }
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative text-sm tracking-wide transition-colors ${
                  isActive ? 'text-charcoal' : 'text-charcoal/80 hover:text-charcoal'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-burgundy transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-charcoal md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-charcoal/10 bg-ivory px-6 pb-6 pt-2 md:hidden">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-3 text-base tracking-wide transition-colors ${
                  isActive ? 'text-charcoal' : 'text-charcoal/80 hover:text-charcoal'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
