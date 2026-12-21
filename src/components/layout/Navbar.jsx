import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS, UTILITY_LINKS } from '../../data/navigation'
import { BrandLogo } from '../common/BrandLogo'
import { Button } from '../common/Button'
import { UnderlineLink } from '../common/UnderlineLink'

const ICON_TONES = {
  sage: 'bg-sage',
  mist: 'bg-mist',
  sun: 'bg-sun-soft',
  clay: 'bg-clay-soft',
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-line bg-cream/95 backdrop-blur-md'
          : 'border-b border-line/70 bg-cream'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:h-[82px] sm:px-8 lg:px-10">
        <BrandLogo />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-3 lg:flex xl:gap-5">
          <nav aria-label="Main navigation" className="flex items-center gap-0.5 xl:gap-1">
            {NAV_ITEMS.map((item, index) => {
              const hasDropdown = Boolean(item.dropdown?.length)
              const isOpen = openDropdown === item.label
              // Menus in the right half of the nav open leftward so they stay on screen.
              const alignEnd = index >= NAV_ITEMS.length / 2

              if (!hasDropdown) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium whitespace-nowrap text-ink transition-colors duration-200 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    {item.label}
                  </a>
                )
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-medium whitespace-nowrap text-ink transition-colors duration-200 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                      isOpen ? 'bg-sand' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <img
                      src="/svgs/chevron-ink.svg"
                      alt=""
                      width="15"
                      height="15"
                      className={`h-[15px] w-[15px] opacity-80 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    // pt-3 bridges the gap below the trigger so hover isn't lost on the way down.
                    <div
                      className={`absolute top-full z-50 pt-3 ${alignEnd ? '-right-6' : '-left-6'}`}
                    >
                      <div
                        role="menu"
                        aria-label={item.label}
                        className="w-[636px] animate-dropdown-in motion-reduce:animate-none rounded-[22px] border border-line/70 bg-ivory p-3 shadow-[var(--shadow-dropdown)]"
                      >
                        <div className="grid grid-cols-2 gap-y-0.5">
                          {item.dropdown.map((subItem) => (
                            <a
                              key={subItem.title}
                              role="menuitem"
                              href={subItem.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center gap-3.5 rounded-2xl px-3 py-3 transition-colors duration-200 hover:bg-sand/55 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pine"
                            >
                              <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${ICON_TONES[subItem.tone] ?? 'bg-cream'}`}
                              >
                                <img
                                  src={subItem.icon}
                                  alt=""
                                  width="19"
                                  height="19"
                                  className="h-[19px] w-[19px]"
                                />
                              </span>
                              <span className="flex min-w-0 flex-col">
                                <span className="text-[1rem] leading-[1.3] font-semibold text-ink">
                                  {subItem.title}
                                </span>
                                <span className="mt-0.5 text-[0.875rem] leading-[1.35] text-ink-muted">
                                  {subItem.description}
                                </span>
                              </span>
                            </a>
                          ))}
                        </div>

                        <div className="mt-2.5 rounded-2xl bg-sand px-6 py-4">
                          <UnderlineLink
                            role="menuitem"
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="group/overview inline-flex items-center gap-2.5 pb-1 text-[0.9rem] font-semibold text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
                          >
                            <span>Overview: {item.label}</span>
                            <img
                              src="/svgs/arrow-pine.svg"
                              alt=""
                              width="18"
                              height="18"
                              className="h-[18px] w-[18px] transition-transform duration-200 ease-out group-hover/overview:translate-x-1"
                            />
                          </UnderlineLink>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <Button href="#donate" variant="primary" size="sm" className="ml-1">
            <img
              src="/svgs/heart-ink.svg"
              alt=""
              width="17"
              height="17"
              className="h-[17px] w-[17px] transition-transform duration-200 group-hover:scale-110"
            />
            <span>Donate</span>
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Button href="#donate" variant="primary" size="sm" className="px-4 py-2 text-[0.875rem]">
            <img
              src="/svgs/heart-ink.svg"
              alt=""
              width="15"
              height="15"
              className="h-[15px] w-[15px]"
            />
            <span>Donate</span>
          </Button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <img
              src={mobileMenuOpen ? '/svgs/close-ink.svg' : '/svgs/menu-ink.svg'}
              alt=""
              width="22"
              height="22"
              className="h-[22px] w-[22px]"
            />
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-line bg-cream lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-h-[calc(100dvh-76px)] max-w-[1280px] overflow-y-auto px-5 py-5 sm:px-8"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.dropdown?.length)
                const isExpanded = mobileExpanded === item.label

                if (!hasDropdown) {
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-xl px-3.5 py-3 text-[1rem] font-medium text-ink transition-colors hover:bg-sand"
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                }

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      aria-expanded={isExpanded}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 text-left text-[1rem] font-medium text-ink transition-colors hover:bg-sand"
                    >
                      <span>{item.label}</span>
                      <img
                        src="/svgs/chevron-ink.svg"
                        alt=""
                        width="16"
                        height="16"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <ul className="mt-1 mb-2 ml-3 flex flex-col gap-1 border-l border-ink/12 pl-3">
                        {item.dropdown.map((subItem) => (
                          <li key={subItem.title}>
                            <a
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.93rem] text-ink transition-colors hover:bg-sand/80"
                            >
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${ICON_TONES[subItem.tone] ?? 'bg-cream'}`}
                              >
                                <img
                                  src={subItem.icon}
                                  alt=""
                                  width="16"
                                  height="16"
                                  className="h-4 w-4"
                                />
                              </span>
                              <span className="flex flex-col">
                                <span className="font-medium">{subItem.title}</span>
                                <span className="text-[0.8rem] text-ink-muted">
                                  {subItem.description}
                                </span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mt-5 border-t border-ink/10 pt-5 md:hidden">
              <div className="flex flex-wrap gap-x-5 gap-y-2.5 px-3.5 text-[0.875rem] text-ink-muted">
                {UTILITY_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-medium transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
