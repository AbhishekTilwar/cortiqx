import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase/config'
import { DOMAINS } from '../data/portfolioData'
import {
  liveUrlHref,
  normalizePortfolioDoc,
  portfolioGalleryImages,
  portfolioWebsitePreviewUrls,
} from '../utils/portfolioNormalize'
import { preloadImageUrls } from '../lib/preloadImages.js'
import { FYW_VIEWPORT, fywRevealTransition } from '../lib/fywMotion.js'
import PortfolioPreview from './PortfolioPreview.jsx'
import './PortfolioSection.css'

const HOME_LIMIT = 6

function usePortfolioProjects() {
  const [projects, setProjects] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const q = query(collection(db, 'portfolio'), orderBy('order', 'asc'))
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => {
          const data = d.data()
          return {
            ...normalizePortfolioDoc(data, d.id),
            projectStatus: data.projectStatus === 'ongoing' ? 'ongoing' : 'delivered',
          }
        })
        const preload = []
        list.forEach((row) => {
          const gallery = portfolioGalleryImages(row)
          if (gallery.length) preload.push(...gallery.slice(0, 3))
          else {
            const shots = portfolioWebsitePreviewUrls(row)
            if (shots[0]) preload.push(shots[0])
          }
        })
        preloadImageUrls(preload.filter(Boolean), 12)
        setProjects(list)
        setReady(true)
      },
      (err) => {
        console.warn('[Portfolio section]', err?.code, err?.message)
        setProjects([])
        setReady(true)
      }
    )
    return () => unsub()
  }, [])

  return { projects, ready }
}

export default function PortfolioSection() {
  const { projects, ready } = usePortfolioProjects()

  if (!ready) return null
  if (projects.length === 0) return null

  const visible = projects.slice(0, HOME_LIMIT)
  const hasMore = projects.length > HOME_LIMIT

  return (
    <section id="portfolio" className="fyw-section fyw-portfolio" aria-labelledby="fyw-portfolio-heading">
      <div className="fyw-container">
        <div className="fyw-section-head">
          <motion.span
            className="fyw-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0)}
          >
            Selected Work
          </motion.span>
          <motion.h2
            id="fyw-portfolio-heading"
            className="fyw-section__title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.04)}
          >
            Portfolio
          </motion.h2>
          <motion.p
            className="fyw-section__lede fyw-portfolio__lede"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.08)}
          >
            Work we ship across web, mobile, product design, and custom software.
          </motion.p>
        </div>

        <ul className="fyw-portfolio__grid">
          {visible.map((p, index) => {
            const domainMeta = DOMAINS[p.domain] || { label: p.domain || 'Project', color: 'var(--cx-accent)' }
            const href = liveUrlHref(p.url)
            const eager = index < 4

            return (
              <motion.li
                key={p.id}
                className="fyw-portfolio__card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={FYW_VIEWPORT}
                transition={fywRevealTransition(0.06 + index * 0.05)}
              >
                <article className="fyw-portfolio__card-inner">
                  <div className="fyw-portfolio__preview">
                    <PortfolioPreview
                      project={p}
                      domainColor={domainMeta.color}
                      eager={eager}
                      fetchPriority={index < 2 ? 'high' : index >= 4 ? 'low' : undefined}
                    />
                  </div>
                  <div className="fyw-portfolio__body">
                    <div className="fyw-portfolio__meta-row">
                      <span className="fyw-portfolio__domain">{domainMeta.label}</span>
                      {p.projectStatus === 'ongoing' ? (
                        <span className="fyw-portfolio__status-badge">Ongoing</span>
                      ) : null}
                    </div>
                    <h3 className="fyw-portfolio__card-title">{p.title || 'Untitled'}</h3>
                    <p className="fyw-portfolio__card-desc">{p.shortDescription || p.fullDescription || '—'}</p>
                    {(p.technologies || []).length > 0 && (
                      <ul className="fyw-portfolio__tech">
                        {p.technologies.slice(0, 5).map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    <div className="fyw-portfolio__card-footer">
                      <span className="fyw-portfolio__takeaway">
                        {p.projectStatus === 'ongoing' ? 'In active delivery' : 'Shipped & live'}
                      </span>
                      {href ? (
                        <a
                          className="fyw-portfolio__visit-link"
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit site <span aria-hidden>→</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </ul>

        {hasMore ? (
          <motion.div
            className="fyw-portfolio__footer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FYW_VIEWPORT}
            transition={fywRevealTransition(0.2)}
          >
            <Link to="/Projects" className="fyw-btn fyw-btn--primary fyw-btn--lg fyw-portfolio__view-all">
              View all projects
            </Link>
          </motion.div>
        ) : null}
      </div>
    </section>
  )
}
