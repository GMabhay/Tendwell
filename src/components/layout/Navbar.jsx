import { useEffect, useRef, useState } from 'react'
import arrowPine from '../../assets/svgs/arrow-pine.svg'
import chevronInk from '../../assets/svgs/chevron-ink.svg'
import closeInk from '../../assets/svgs/close-ink.svg'
import heartInk from '../../assets/svgs/heart-ink.svg'
import menuInk from '../../assets/svgs/menu-ink.svg'
import { NAV_ITEMS } from '../../data/navigation'
import { BrandLogo } from '../common/BrandLogo'
import { Button } from '../common/Button'
import { UnderlineLink } from '../common/UnderlineLink'
import { RegisterDialog } from '../forms/RegisterDialog'

const ICON_TONES = {
  sage: 'bg-sage',
  mist: 'bg-mist',
  sun: 'bg-sun-soft',
  clay: 'bg-clay-soft',
}

// Same value as --breakpoint-nav in index.css.
const DESKTOP_NAV_QUERY = '(min-width: 67.5rem)'

const slugify = (label) => label.toLowerCase().replace(/\s+/g, '-')

function OverviewLink({ item, onNavigate }) {
  return (
    <UnderlineLink
      href={item.href}
      onClick={onNavigate}
      className="group/overview inline-flex items-center gap-2 py-1 font-semibold text-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
    >
      <span>Overview: {item.label}</span>
      <img
        src={arrowPine}
        alt=""
        width="20"
        height="20"
        className="h-5 w-5 transition-transform duration-350 ease-out group-hover/overview:translate-x-1"
      />
    </UnderlineLink>
  )
}

// Navigation uses the "disclosure" pattern: a button toggles a list of links.
// (ARIA role="menu" is for application menus with arrow-key control, not for site navigation.)
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [panelTop, setPanelTop] = useState(0)
  const [registerOpen, setRegisterOpen] = useState(false)
  const registerButtonRef = useRef(null)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const triggerRefs = useRef({})

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Escape closes whatever is open. If the keyboard focus was inside the header,
  // it returns to the button that opened the menu instead of being lost.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      const focusIsInHeader = headerRef.current?.contains(document.activeElement)

      if (mobileMenuOpen) {
        setMobileMenuOpen(false)
        if (focusIsInHeader) menuButtonRef.current?.focus()
      }
      if (openDropdown) {
        setOpenDropdown(null)
        if (focusIsInHeader) triggerRefs.current[openDropdown]?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen, openDropdown])

  // Crossing the desktop breakpoint closes any open menu, so the page never stays scroll-locked.
  useEffect(() => {
    const desktopNav = window.matchMedia(DESKTOP_NAV_QUERY)
    const closeMenus = () => {
      setMobileMenuOpen(false)
      setMobileExpanded(null)
      setOpenDropdown(null)
    }
    desktopNav.addEventListener('change', closeMenus)
    return () => desktopNav.removeEventListener('change', closeMenus)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const toggleMobileMenu = () => {
    // The panel fills the screen below the header, so measure where the header ends.
    if (!mobileMenuOpen && headerRef.current) {
      setPanelTop(headerRef.current.getBoundingClientRect().bottom)
    }
    setMobileMenuOpen((open) => !open)
  }

  const closeMobileMenu = () => setMobileMenuOpen(false)

  const openRegister = () => {
    setMobileMenuOpen(false)
    setOpenDropdown(null)
    setRegisterOpen(true)
  }

  // Focus goes back to the Register button on close. Browsers do this themselves when the button had focus,
  // but Safari does not focus a button on mouse click, so it is done here to cover every case.
  const closeRegister = () => {
    setRegisterOpen(false)
    registerButtonRef.current?.focus()
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b bg-cream/94 backdrop-blur-[14px] transition-colors duration-350 ${
        isScrolled ? 'border-ink/14' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex min-h-18 max-w-page items-center gap-3 px-gutter max-[480px]:gap-2 nav:min-h-20 nav:gap-8">
        <BrandLogo className="mr-auto" />

        {/* Desktop navigation (1080px and up) */}
        <nav aria-label="Main navigation" className="hidden nav:block">
          <ul role="list" className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item, index) => {
              const hasDropdown = Boolean(item.dropdown?.length)
              const isOpen = openDropdown === item.label
              const panelId = `nav-panel-${slugify(item.label)}`
              // The last two items open their panel leftward so it stays on screen.
              const alignEnd = index >= NAV_ITEMS.length - 2

              if (!hasDropdown) {
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-[1.0625rem] font-medium whitespace-nowrap text-ink transition-colors duration-350 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                    >
                      {item.label}
                    </a>
                  </li>
                )
              }

              return (
                // Only a real mouse opens it on hover; on touch screens a tap on the button does it,
                // so the emulated hover can't open and instantly close it again.
                <li
                  key={item.label}
                  className="relative"
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setOpenDropdown(item.label)
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === 'mouse') setOpenDropdown(null)
                  }}
                  onBlur={(event) => {
                    // Tabbing out of the panel closes it.
                    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null)
                    }
                  }}
                >
                  <button
                    ref={(node) => {
                      triggerRefs.current[item.label] = node
                    }}
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? panelId : undefined}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[1.0625rem] font-medium whitespace-nowrap text-ink transition-colors duration-350 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                      isOpen ? 'bg-sand' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <img
                      src={chevronInk}
                      alt=""
                      width="16"
                      height="16"
                      className={`h-4 w-4 transition-transform duration-350 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    // pt-3 bridges the gap below the button so hover isn't lost on the way down.
                    <div
                      className={`absolute top-full z-50 pt-3 ${alignEnd ? '-right-6' : '-left-6'}`}
                    >
                      <div
                        id={panelId}
                        className="w-160 animate-dropdown-in rounded-[28px] border border-ink/14 bg-ivory p-3 shadow-soft motion-reduce:animate-none"
                      >
                        <ul role="list" className="grid grid-cols-2 gap-1">
                          {item.dropdown.map((subItem) => (
                            <li key={subItem.title}>
                              <a
                                href={subItem.href}
                                onClick={() => setOpenDropdown(null)}
                                className="grid h-full grid-cols-[auto_1fr] items-center gap-x-3 rounded-[18px] px-3 py-2.5 text-ink transition-colors duration-350 hover:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pine"
                              >
                                <span
                                  className={`row-span-2 grid h-10 w-10 place-items-center rounded-full ${ICON_TONES[subItem.tone] ?? 'bg-cream'}`}
                                >
                                  <img src={subItem.icon} alt="" width="20" height="20" className="h-5 w-5" />
                                </span>
                                <span className="leading-[1.3] font-semibold">{subItem.title}</span>
                                <span className="text-[0.9375rem] leading-[1.35] text-ink-muted">
                                  {subItem.description}
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-3 flex rounded-[18px] bg-sand px-6 py-4 text-[0.9375rem]">
                          <OverviewLink item={item} onNavigate={() => setOpenDropdown(null)} />
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <Button
          ref={registerButtonRef}
          variant="primary"
          size="sm"
          aria-haspopup="dialog"
          onClick={openRegister}
          className="max-[480px]:px-[1.125rem]"
        >
          <img
            src={heartInk}
            alt=""
            width="18"
            height="18"
            className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110"
          />
          <span>Register</span>
        </Button>

        {/* Menu button (below 1080px). The label stays "Menu"; aria-expanded announces open or closed. */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Menu"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink/28 transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine nav:hidden"
        >
          <img
            src={mobileMenuOpen ? closeInk : menuInk}
            alt=""
            width="20"
            height="20"
            className="h-5 w-5"
          />
        </button>
      </div>

      {/* Menu panel (below 1080px): drops down over the page and scrolls on its own.
          It's always in the page but hidden, so aria-controls always points at a real element. */}
      <div
        id="mobile-menu"
        hidden={!mobileMenuOpen}
        style={{ '--panel-top': `${panelTop}px` }}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--panel-top))] overflow-y-auto border-t border-ink/14 bg-cream px-gutter pt-4 pb-12 shadow-[0_30px_40px_-30px_rgba(22,48,42,0.35)] nav:hidden"
      >
        <nav aria-label="Main navigation" className="mx-auto max-w-page">
          <ul role="list" className="grid">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length)
              const isExpanded = mobileExpanded === item.label
              const subId = `mobile-panel-${slugify(item.label)}`

              if (!hasDropdown) {
                return (
                  <li key={item.label} className="border-b border-ink/14">
                    <a
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="flex min-h-14 items-center font-display text-[1.375rem] text-ink transition-colors hover:text-pine focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pine"
                    >
                      {item.label}
                    </a>
                  </li>
                )
              }

              return (
                <li key={item.label} className="border-b border-ink/14">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                    aria-expanded={isExpanded}
                    aria-controls={subId}
                    className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-2 text-left font-display text-[1.375rem] text-ink transition-colors hover:text-pine focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pine"
                  >
                    <span>{item.label}</span>
                    <img
                      src={chevronInk}
                      alt=""
                      width="24"
                      height="24"
                      className={`h-6 w-6 transition-transform duration-350 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div id={subId} hidden={!isExpanded} className="pb-4">
                    <ul role="list" className="grid gap-1">
                      {item.dropdown.map((subItem) => (
                        <li key={subItem.title}>
                          <a
                            href={subItem.href}
                            onClick={closeMobileMenu}
                            className="grid grid-cols-[auto_1fr] items-center gap-x-3 rounded-[18px] px-3 py-2.5 text-ink transition-colors duration-350 hover:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pine"
                          >
                            <span
                              className={`row-span-2 grid h-10 w-10 place-items-center rounded-full ${ICON_TONES[subItem.tone] ?? 'bg-cream'}`}
                            >
                              <img src={subItem.icon} alt="" width="20" height="20" className="h-5 w-5" />
                            </span>
                            <span className="leading-[1.3] font-semibold">{subItem.title}</span>
                            <span className="text-[0.9375rem] leading-[1.35] text-ink-muted">
                              {subItem.description}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 px-3 pt-3 text-[0.9375rem]">
                      <OverviewLink item={item} onNavigate={closeMobileMenu} />
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <RegisterDialog open={registerOpen} onClose={closeRegister} />
    </header>
  )
}
