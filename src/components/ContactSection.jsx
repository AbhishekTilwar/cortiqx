import { motion } from 'framer-motion'
import { ConsultationButton } from './ConsultationLink.jsx'
import { FYW_VIEWPORT, fywRevealTransition } from '../lib/fywMotion.js'

export default function ContactSection() {
  return (
    <section id="contact" className="fyw-section fyw-contact">
      <div className="fyw-container">
        <div className="fyw-section-head">
          <motion.span
            className="fyw-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0)}
          >
            Start a Conversation
          </motion.span>
          <motion.h2
            className="fyw-section__title fyw-contact__title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.04)}
          >
            CONTACT US
          </motion.h2>
          <motion.p
            className="fyw-section__lede"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.08)}
          >
            Don&apos;t wait! Build your product now and transform your vision into reality.
          </motion.p>
        </div>

        <div className="fyw-contact__grid">
          <motion.div
            className="fyw-contact__cta-block"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.1)}
          >
            <h3>
              LET&apos;S BUILD SOMETHING
              <br />
              <span className="fyw-hero__accent">AMAZING TOGETHER</span>
            </h3>
            <p>Ready to bring your app idea to life? Book Free Consultation to speak with our experts.</p>
            <ConsultationButton className="fyw-btn fyw-btn--primary fyw-btn--lg">
              Book Free Consultation
            </ConsultationButton>
            <ol className="fyw-contact__steps">
              <li>
                <span>01</span> Share your app idea with us
              </li>
              <li>
                <span>02</span> Get a free project assessment
              </li>
              <li>
                <span>03</span> Receive a tailored development plan
              </li>
            </ol>
          </motion.div>

          <motion.div
            className="fyw-contact__details"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.16)}
          >
            <h3>GET IN TOUCH</h3>
            <ul>
              <li>
                <strong>Website</strong>
                <a href="https://cortiqx.in" target="_blank" rel="noreferrer">
                  cortiqx.in
                </a>
              </li>
              <li>
                <strong>Email</strong>
                <a href="mailto:hello@cortiqx.in">hello@cortiqx.in</a>
              </li>
              <li>
                <strong>Company</strong>
                <span>CortiqX Labs — software, AI &amp; digital solutions</span>
              </li>
              <li>
                <strong>Delivery</strong>
                <span>Trusted partner in digital delivery · remote-friendly teams</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
