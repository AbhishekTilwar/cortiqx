import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import BrandLogo from './BrandLogo'
import ConsultationLink from './ConsultationLink.jsx'

const navLinks = [
  { label: 'Services', to: '/#services' },
  { label: 'Why Us', to: '/#why-us' },
  { label: 'Projects', to: '/Projects' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/#contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.0005,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className={`fyw-header ${scrolled ? 'fyw-header--scrolled' : ''}`}>
      <div className="fyw-header__inner">
        <div className="fyw-header__left">
          <BrandLogo />
        </div>

        <nav className="fyw-nav fyw-nav--desktop" aria-label="Primary">
          {navLinks.map((item) => (
            <Link key={item.label} to={item.to} className="fyw-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="fyw-header__actions">
          <div className="fyw-header__auth">
            <Link to="/login" className="fyw-nav__link fyw-nav__login">
              Login
            </Link>
            <ConsultationLink className="fyw-btn fyw-btn--nav fyw-btn--consult">
              Let&apos;s Talk
            </ConsultationLink>
          </div>

          <button
            type="button"
            className={`fyw-burger ${mobileOpen ? 'is-open' : ''}`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fyw-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobile}
              aria-hidden
            />
            <motion.nav
              id="mobile-nav-drawer"
              className="fyw-mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="fyw-mobile-drawer__inner">
                <div className="fyw-mobile-drawer__links">
                  {navLinks.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="fyw-mobile-drawer__link"
                      onClick={closeMobile}
                    >
                      <span>{item.label}</span>
                      <span className="fyw-mobile-drawer__arrow" aria-hidden>→</span>
                    </Link>
                  ))}
                </div>
                <div className="fyw-mobile-drawer__actions">
                  <ConsultationLink
                    className="fyw-btn fyw-btn--accent fyw-btn--lg fyw-btn--block"
                    onClick={closeMobile}
                  >
                    Let&apos;s Talk
                  </ConsultationLink>
                  <Link
                    to="/login"
                    className="fyw-btn fyw-btn--outline fyw-btn--block"
                    onClick={closeMobile}
                  >
                    Login
                  </Link>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <motion.div
        className="fyw-header__progress"
        aria-hidden
        style={{ scaleX: scrollProgress, transformOrigin: '0% 50%' }}
      />
    </header>
  )
}
