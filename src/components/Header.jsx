import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../data/content'
import BrandMark from './BrandMark'

export default function Header() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const transparent = location.pathname === '/' && !scrolled && !mobileOpen

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/' && !location.hash
    const [path, hash] = to.split('#')
    if (path && path !== '/' && location.pathname !== path) return false
    return Boolean(hash) && location.hash === `#${hash}`
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        transparent
          ? 'border-b border-white/15 bg-transparent text-ivory'
          : 'border-b border-charcoal/8 bg-ivory/95 text-charcoal shadow-[0_10px_40px_-30px_rgba(27,26,24,0.5)] backdrop-blur-xl'
      }`}
    >
      <div className="shell flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <BrandMark light={transparent} />

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`group relative py-2 font-body text-[11px] font-medium uppercase tracking-[0.19em] transition-colors duration-300 ${
                transparent ? 'text-ivory/80 hover:text-ivory' : 'text-charcoal/75 hover:text-charcoal'
              } ${isActive(item.to) ? (transparent ? '!text-blush' : '!text-blush-deep') : ''}`}
            >
              {item.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-px bg-blush-deep transition-all duration-500 group-hover:w-full ${
                  isActive(item.to) ? 'w-full' : 'w-0'
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/#collections"
            className={`${
              transparent ? 'btn-light' : 'btn-dark'
            } !hidden px-6 !py-3 sm:!inline-flex xl:px-7`}
          >
            Explore Collection
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            className={`grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${
              transparent ? 'border-white/35 text-ivory' : 'border-charcoal/15 text-charcoal'
            }`}
          >
            {mobileOpen ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`absolute left-0 right-0 top-full z-40 max-h-[80vh] overflow-hidden border-t border-charcoal/8 bg-ivory text-charcoal shadow-[0_30px_50px_-30px_rgba(27,26,24,0.4)] transition-[max-height,opacity] duration-500 lg:hidden ${
          mobileOpen ? 'max-h-[80vh] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <div>
          <nav aria-label="Mobile navigation" className="shell flex flex-col py-6">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-charcoal/8 py-4 font-display text-3xl"
              >
                <span>{item.label}</span>
                <span className="text-[10px] tracking-[0.2em] text-stone">
                  0{index + 1}
                </span>
              </Link>
            ))}
            <Link to="/#collections" onClick={() => setMobileOpen(false)} className="btn-dark mt-7 w-full">
              Explore Collection
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
