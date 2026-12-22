import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ t, language, toggleLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['about', '#about'], ['projects', '#projects'],
    ['experience', '#experience'], ['contact', '#contact'],
  ]

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Şule Cengiz home">Şule Cengiz<span>.</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {links.map(([key, href]) => (
          <a key={key} href={href} onClick={() => setMenuOpen(false)}>{t.nav[key]}</a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="language-switch" onClick={toggleLanguage} aria-label="Switch language">
          {language === 'tr' ? 'EN' : 'TR'} <span>↗</span>
        </button>
        <a className="nav-contact" href="#contact">{t.nav.contact} <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
