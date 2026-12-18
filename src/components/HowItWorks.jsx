import { motion } from 'framer-motion'
import { FYW_VIEWPORT, fywRevealTransition } from '../lib/fywMotion.js'

const steps = [
  {
    n: '01',
    rail: 'Discovery',
    title: 'DISCOVERY CALL',
    desc: 'First, we learn your vision and requirements to define a clear project strategy.',
  },
  {
    n: '02',
    rail: 'Design',
    title: 'DESIGN',
    desc: 'We craft the right UX and visual strategy aligned with your goals.',
  },
  {
    n: '03',
    rail: 'Development',
    title: 'DEVELOPMENT',
    desc: 'Our developers turn your designs into clean, scalable code built for the future.',
  },
  {
    n: '04',
    rail: 'Testing',
    title: 'TESTING',
    desc: 'Rigorous testing ensures your app is bug-free, responsive, and seamless across devices.',
  },
  {
    n: '05',
    rail: 'Deployment',
    title: 'DEPLOYMENT',
    desc: 'We ship to App Store & Play Store and support a smooth go-live.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="fyw-section fyw-how">
      <div className="fyw-container">
        <div className="fyw-section-head">
          <motion.span
            className="fyw-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0)}
          >
            Five stages from first call to stores
          </motion.span>
          <motion.h2
            className="fyw-section__title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.04)}
          >
            How It <span className="fyw-hero__accent">Works</span>
          </motion.h2>
          <motion.p
            className="fyw-section__lede"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.08)}
          >
            Our streamlined process for building high-quality Flutter apps.
          </motion.p>
        </div>

        <ol className="fyw-timeline" aria-label="Five delivery stages">
          {steps.map((step, i) => (
            <motion.li
              key={step.n}
              className="fyw-timeline__step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={FYW_VIEWPORT}
              transition={fywRevealTransition(0.08 + i * 0.08)}
            >
              <div className="fyw-timeline__marker" aria-hidden>
                <span className="fyw-timeline__num">{step.n}</span>
              </div>
              <div className="fyw-timeline__card">
                <span className="fyw-timeline__stage">
                  Step {step.n} · {step.rail}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
