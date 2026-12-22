import { ArrowDown, ArrowUpRight, Asterisk, Github, Linkedin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero({ t }) {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="status-dot" /> {t.hero.eyebrow}
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>
          {t.hero.titleStart}<br /><span>{t.hero.titleAccent}</span>
        </motion.h1>
        <p className="hero-description">{t.hero.description}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">{t.hero.projects} <ArrowUpRight size={17} /></a>
          <a className="text-link" href="#contact">{t.hero.contact}</a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/sulecengiz" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <span>{t.hero.location}</span>
        </div>
      </div>
      <motion.div className="portrait-wrap" initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .7 }}>
        <div className="portrait-shape" />
        <img className="portrait" src="/images/profile.jpeg" alt={t.hero.portraitAlt}
          onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextSibling.style.display = 'grid' }} />
        <div className="portrait-placeholder"><span>YOUR<br />PHOTO</span><small>public/images/profile.jpg</small></div>
        <div className="portrait-sticker">
          <Asterisk size={30} strokeWidth={1.8} />
          <small>BUILDING<br />WITH PURPOSE</small>
        </div>
        <div className="portrait-index">SC — 2026</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><ArrowDown size={16} /> SCROLL TO EXPLORE</a>
    </section>
  )
}