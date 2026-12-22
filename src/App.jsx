import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Projects, Experience, Contact } from './components/Sections'
import { useLanguage } from './hooks/useLanguage'
import { translations } from './data/translations'

export default function App() {
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language]

  return (
    <div className="app-shell">
      <div className="aura-bg" aria-hidden="true">
        <div className="aura-blob aura-blob-1" />
        <div className="aura-blob aura-blob-2" />
        <div className="aura-blob aura-blob-3" />
      </div>

      <div className="app-content">
        <Navbar t={t} language={language} toggleLanguage={toggleLanguage} />
        <main>
          <Hero t={t} />
          <About t={t} />
          <Skills t={t} />
          <Projects t={t} lang={language} />
          <Experience t={t} />
          <Contact t={t} />
        </main>
        <footer className="site-footer section-wrap">
          <a className="wordmark" href="#top">
            Şule Cengiz<span>.</span>
          </a>
          <span>© {new Date().getFullYear()} Şule Cengiz</span>
          <span>{t.footer}</span>
        </footer>
      </div>
    </div>
  )
}