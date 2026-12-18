import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ConsultationButton } from './ConsultationLink.jsx'
import { BRAND } from '../seo/brand.js'
import { HERO_GIF_SOURCES, HERO_RABBIT_PNG } from '../data/heroAssets.js'

const RABBIT_QUOTES = [
  "Find me if you can! 🔍",
  "Dare to find me? 🐇",
  "Have you found me? 👀",
]

export default function Hero() {
  const containerRef = useRef(null)
  const hoveredBoxRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [gifs, setGifs] = useState(HERO_GIF_SOURCES)
  const [rabbitPos, setRabbitPos] = useState({ x: 20, y: 30 })
  const [isHookHidden, setIsHookHidden] = useState(false)
  const [quoteIndex, setQuoteIndex] = useState(0)
  const [mobileHopCount, setMobileHopCount] = useState(0)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const heroBgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 44])

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    const shuffleInterval = setInterval(() => {
      setGifs((prev) => {
        const arr = [...prev]
        const lockedIndex = hoveredBoxRef.current
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          if (lockedIndex !== i && lockedIndex !== j) {
            ;[arr[i], arr[j]] = [arr[j], arr[i]]
          }
        }
        return arr
      })
    }, 1000)

    const rabbitInterval = setInterval(() => {
      setRabbitPos({
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
      })
    }, 2500)

    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % RABBIT_QUOTES.length)
    }, 3000)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearInterval(shuffleInterval)
      clearInterval(rabbitInterval)
      clearInterval(quoteInterval)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (!containerRef.current || isMobile) return
    const rect = containerRef.current.getBoundingClientRect()
    const relX = e.clientX - rect.left
    const relY = e.clientY - rect.top
    mouseX.set(relX)
    mouseY.set(relY)

    const cols = 3
    const rows = 2
    const col = Math.floor((relX / rect.width) * cols)
    const row = Math.floor((relY / rect.height) * rows)
    const safeCol = Math.max(0, Math.min(col, cols - 1))
    const safeRow = Math.max(0, Math.min(row, rows - 1))
    hoveredBoxRef.current = safeRow * cols + safeCol

    const rabbitX = (rabbitPos.x / 100) * rect.width
    const rabbitY = (rabbitPos.y / 100) * rect.height
    const dist = Math.hypot(relX - rabbitX, relY - rabbitY)
    const lensRadius = 120

    if (dist < lensRadius) {
      setRabbitPos({
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
      })
    }

    if (!isHookHidden) {
      const hookX = 0.85 * rect.width
      const hookY = 0.35 * rect.height
      const hookDist = Math.hypot(relX - hookX, relY - hookY)
      if (hookDist < 130) {
        setIsHookHidden(true)
      }
    }
  }

  const handleMobileRabbitTap = () => {
    setMobileHopCount((c) => c + 1)
    setQuoteIndex((prev) => (prev + 1) % RABBIT_QUOTES.length)
  }

  return (
    <section
      id="home"
      className="fyw-hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        hoveredBoxRef.current = null
      }}
    >
      <svg className="fyw-hero__defs" aria-hidden>
        <defs>
          <mask id="mag-mask">
            <rect width="100%" height="100%" fill="black" />
            <motion.circle
              cx={x}
              cy={y}
              r="118"
              fill="white"
              initial={{ scale: 0 }}
              animate={{ scale: isHovered ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            />
          </mask>

          <linearGradient id="sherlock-brass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="30%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#AA6C39" />
            <stop offset="70%" stopColor="#F3E5AB" />
            <stop offset="100%" stopColor="#5C4033" />
          </linearGradient>

          <linearGradient id="sherlock-brass-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#AA6C39" />
            <stop offset="100%" stopColor="#3E2723" />
          </linearGradient>

          <linearGradient id="mahogany-wood" x1="0%" y1="0%" x2="20%" y2="0%" spreadMethod="repeat">
            <stop offset="0%" stopColor="#4A1C05" />
            <stop offset="50%" stopColor="#5E2608" />
            <stop offset="100%" stopColor="#3E1504" />
          </linearGradient>

          <filter id="lens-inner-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feOffset dx="-10" dy="10" />
            <feGaussianBlur stdDeviation="10" result="offset-blur" />
            <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
            <feFlood floodColor="black" floodOpacity="0.8" result="color" />
            <feComposite operator="in" in="color" in2="inverse" result="shadow" />
            <feComposite operator="over" in="shadow" in2="SourceGraphic" />
          </filter>
        </defs>
      </svg>

      {/* LAYER 0: Warm Editorial Base */}
      <div className="fyw-hero__base" aria-hidden />

      {/* LAYER 1: Subtle Parallax Grid & Warm Glow */}
      <motion.div
        aria-hidden
        className="fyw-hero__backdrop"
        style={{
          y: heroBgY,
          willChange: reduceMotion ? undefined : 'transform',
        }}
      >
        <div className="fyw-hero__bg" />
        <div className="fyw-hero__grid" />
      </motion.div>

      {/* LAYER 2: Desktop Secret GIF Grid + Hopping Rabbit (Revealed inside Magnifying Glass) */}
      {!isMobile && (
        <div
          className="fyw-hero__lens-layer"
          style={{
            mask: 'url(#mag-mask)',
            WebkitMask: 'url(#mag-mask)',
          }}
        >
          {gifs.map((src, index) => (
            <img
              key={`gif-slot-${index}`}
              src={src}
              alt="coding"
              decoding="async"
              fetchPriority={index < 3 ? 'high' : 'low'}
              className="fyw-hero__gif"
            />
          ))}

          <motion.div
            animate={{
              left: `${rabbitPos.x}%`,
              top: `${rabbitPos.y}%`,
              scale: [1, 1.35, 1],
              y: [0, -20, 0],
            }}
            transition={{
              left: { duration: 0.8, ease: 'easeInOut' },
              top: { duration: 0.8, ease: 'easeInOut' },
              y: { duration: 0.4, repeat: 1, ease: 'easeOut' },
            }}
            className="fyw-hero__hidden-rabbit"
          >
            <img
              src={HERO_RABBIT_PNG}
              alt="Hidden Rabbit"
              decoding="async"
              fetchPriority="low"
            />
          </motion.div>
        </div>
      )}

      {/* LAYER 3: Photorealistic Magnifying Glass */}
      {!isMobile && (
        <svg className="fyw-hero__glass" aria-hidden>
          <motion.g
            style={{ x, y }}
            initial={{ scale: 0 }}
            animate={{ scale: isHovered ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          >
            <g transform="rotate(-45)">
              <rect x="-12" y="115" width="24" height="40" fill="url(#sherlock-brass-dark)" />
              <rect x="-10" y="155" width="20" height="140" rx="6" fill="url(#mahogany-wood)" />
              <rect x="-12" y="280" width="24" height="15" rx="4" fill="url(#sherlock-brass)" />
              <rect x="-8" y="155" width="3" height="140" rx="1.5" fill="rgba(255,255,255,0.15)" />
              <rect x="4" y="155" width="5" height="140" rx="2.5" fill="rgba(0,0,0,0.5)" />
              <circle cx="0" cy="0" r="126" fill="none" stroke="url(#sherlock-brass)" strokeWidth="16" />
              <circle cx="0" cy="0" r="134" fill="none" stroke="url(#sherlock-brass-dark)" strokeWidth="2" />
              <circle cx="0" cy="0" r="118" fill="none" stroke="url(#sherlock-brass-dark)" strokeWidth="3" />
              <path d="M -85 -85 A 120 120 0 0 1 85 -85" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="10" strokeLinecap="round" filter="blur(1px)" />
              <path d="M -75 -100 A 130 130 0 0 1 60 -115" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="4" strokeLinecap="round" />
              <circle cx="0" cy="0" r="118" fill="rgba(255, 255, 255, 0.02)" filter="url(#lens-inner-shadow)" />
            </g>
          </motion.g>
        </svg>
      )}

      {/* LAYER 4: Editorial Hero Content + Prominent Rabbit Stage */}
      <div className="fyw-container fyw-hero__layout">
        <motion.div
          className="fyw-hero__copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="fyw-hero__eyebrow">
            <span className="fyw-hero__eyebrow-dot" aria-hidden />
            {BRAND.tagline}
          </p>

          <h1 className="fyw-hero__title">
            Stop Planning. Start <span className="fyw-hero__accent">Launching.</span>
            <br />
            We Build Apps &amp; Software
            <br />
            That Go Live Fast
          </h1>

          <p className="fyw-hero__sub">{BRAND.heroSub}</p>

          <div className="fyw-hero__actions">
            <ConsultationButton className="fyw-btn fyw-btn--primary fyw-btn--lg">
              Book Free Consultation
            </ConsultationButton>
            <a href="#portfolio" className="fyw-btn fyw-btn--outline fyw-btn--lg">
              View Portfolio
            </a>
          </div>
        </motion.div>

        {/* Prominent Rabbit Feature — Desktop Only */}
        {!isMobile && (
          <div className="fyw-hero__rabbit-stage">
            <motion.div
              className="fyw-hero__rabbit-card"
              animate={
                reduceMotion
                  ? { opacity: isHookHidden ? 0.25 : 1 }
                  : {
                      y: [0, -10, 0],
                      rotate: [0, -3, 3, 0],
                      opacity: isHookHidden ? 0 : 1,
                    }
              }
              transition={{
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.3 },
              }}
            >
              <div className="fyw-hero__rabbit-bubble">
                {RABBIT_QUOTES[quoteIndex]}
              </div>
              <div className="fyw-hero__rabbit-figure">
                <img
                  src={HERO_RABBIT_PNG}
                  alt="CortiqX Rabbit"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <span className="fyw-hero__rabbit-hint">Move cursor to search</span>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  )
}
