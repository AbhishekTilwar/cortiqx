import { motion } from 'framer-motion'
import { Rocket, Layers, Sparkles, Check } from 'lucide-react'
import { FYW_VIEWPORT, fywRevealTransition } from '../lib/fywMotion.js'

const items = [
  {
    num: '01',
    icon: Rocket,
    tag: 'STARTUP & MVP DEVELOPMENT',
    title: 'STARTUP & MVP DEVELOPMENT',
    desc: 'Quickly validate your concept with a market-ready MVP that captures your core idea.',
    highlights: ['Rapid prototype to launch', 'Core user flows first', 'Built to iterate fast'],
    status: 'Ready to ship',
  },
  {
    num: '02',
    icon: Layers,
    tag: 'FULL-CYCLE DEVELOPMENT',
    title: 'FULL-CYCLE DEVELOPMENT',
    desc: 'End-to-end app creation: design, development, testing, and store deployment.',
    highlights: ['Product UX & UI design', 'Cross-platform engineering', 'App Store & Play Store delivery'],
    status: 'End-to-end',
  },
  {
    num: '03',
    icon: Sparkles,
    tag: 'CUSTOM SOLUTION',
    title: 'CUSTOM SOLUTION',
    desc: 'Bespoke applications tailored to your unique business challenges and goals.',
    highlights: ['Tailored architecture', 'Workflow & AI integration', 'Long-term scalability'],
    status: 'Tailored fit',
  },
]

export default function Services() {
  return (
    <section id="services" className="fyw-section fyw-services">
      <div className="fyw-container">
        <div className="fyw-section-head">
          <motion.span
            className="fyw-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0)}
          >
            Capabilities
          </motion.span>
          <motion.h2
            className="fyw-section__title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.04)}
          >
            Services We Provide
          </motion.h2>
          <motion.p
            className="fyw-section__lede"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.08)}
          >
            We build robust apps through collaborative development that turns your vision into reality.
          </motion.p>
        </div>

        <div className="fyw-cap-grid">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.tag}
                className="fyw-cap-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={FYW_VIEWPORT}
                transition={fywRevealTransition(0.06 + i * 0.07)}
              >
                <div className="fyw-cap-card__head">
                  <span className="fyw-cap-row__num">{item.num}</span>
                  <span className="fyw-cap-panel__pill">{item.status}</span>
                  <span className="fyw-cap-panel__icon" aria-hidden>
                    <Icon size={16} strokeWidth={1.85} />
                  </span>
                </div>

                <h3 className="fyw-cap-card__title">{item.title}</h3>
                <p className="fyw-cap-card__desc">{item.desc}</p>

                <ul className="fyw-cap-row__list">
                  {item.highlights.map((h) => (
                    <li key={h}>
                      <span className="fyw-cap-row__check" aria-hidden>
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
