import { useState } from 'react'
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  GraduationCap,
  BriefcaseBusiness,
  CalendarDays,
  Wallet,
  Building2,
  Images,
  Globe,
  Lock,
  Code2,
  Server,
  Database,
  LayoutTemplate,
  BarChart3,
  Wrench,
  Asterisk,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { ScreenshotLightbox } from './ScreenshotLightbox'

const icons = {
  messageSquare: MessageSquare,
  building: Building2,
  calendar: CalendarDays,
  wallet: Wallet,
}

export function About({ t }) {
  return (
    <section className="about-section section-wrap" id="about">
      <div className="section-kicker">
        {t.about.label} <span>01 / 04</span>
      </div>
      <div className="about-grid">
        <h2>{t.about.title}</h2>
        <div>
          <p className="body-large">{t.about.body}</p>
          <div className="focus-card">
            <span>{t.about.note}</span>
            <strong>{t.about.focus}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

const skillIcons = [Code2, Server, Database, LayoutTemplate, BarChart3, Wrench]

export function Skills({ t }) {
  return (
    <section className="skills-section section-wrap" id="skills">
      <div className="section-kicker">
        {t.skills.label} <span>02 / 04</span>
      </div>
      <h2>{t.skills.title}</h2>
      <div className="skills-grid">
        {t.skills.categories.map((group, index) => {
          const Icon = skillIcons[index] || Wrench
          return (
            <div className="skill-group" key={group.name}>
              <div className="skill-head">
                <div className="skill-icon-box">
                  <Icon size={18} strokeWidth={1.8} />
                </div>
                <span className="skill-index">0{index + 1}</span>
              </div>
              <h3>{group.name}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function Projects({ t, lang = 'en' }) {
  const [galleryState, setGalleryState] = useState({ screenshots: [], index: null })

  const openGallery = (screenshots, startIndex = 0) => {
    setGalleryState({ screenshots, index: startIndex })
  }

  const closeGallery = () => {
    setGalleryState({ screenshots: [], index: null })
  }

  return (
    <section className="projects-section section-wrap" id="projects">
      <div className="section-kicker">
        {t.projects.label} <span>03 / 04</span>
      </div>
      <div className="section-heading-row">
        <h2>{t.projects.title}</h2>
        <p>{t.projects.subtitle}</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const item = t.projects.items[index]
          const Icon = icons[project.icon] || Building2
          const hasScreenshots = project.screenshots && project.screenshots.length > 0

          return (
            <motion.article
              className={`project-card ${project.color}`}
              key={project.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="project-top">
                <span>{project.number} / 04</span>
                <Icon size={25} strokeWidth={1.5} />
              </div>

              <div className="project-art">
                <div className="art-orbit orbit-one" />
                <div className="art-orbit orbit-two" />
                <Icon size={54} strokeWidth={1.1} />
              </div>

              <div className="project-info">
                <span className="project-type">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="project-stack">{item.stack}</div>

                {project.isPrivate && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Lock size={14} className="shrink-0" />
                    <span>{t.projects.privateNote}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 mt-4">
                  {project.liveUrl && (
                    <a
                      className="project-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Globe size={16} /> {t.projects.live} <ArrowUpRight size={16} />
                    </a>
                  )}

                  {hasScreenshots && (
                    <button
                      type="button"
                      className="project-link cursor-pointer"
                      onClick={() => openGallery(project.screenshots, 0)}
                    >
                      <Images size={16} /> {t.projects.gallery} ({project.screenshots.length})
                    </button>
                  )}

                  {project.repo && (
                    <a
                      className="project-link"
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={16} /> {t.projects.code} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>

      <ScreenshotLightbox
        screenshots={galleryState.screenshots}
        currentIndex={galleryState.index}
        lang={lang}
        labels={{
          close: t.projects.close,
          prev: t.projects.prev,
          next: t.projects.next,
        }}
        onClose={closeGallery}
        onNavigate={(newIndex) => setGalleryState((prev) => ({ ...prev, index: newIndex }))}
      />
    </section>
  )
}

export function Experience({ t }) {
  return (
    <section className="experience-section section-wrap" id="experience">
      <div className="section-kicker">
        {t.experience.label} <span>04 / 04</span>
      </div>
      <h2>{t.experience.title}</h2>
      <div className="timeline">
        {t.experience.internships.map((internship) => (
          <article className="timeline-item" key={internship.company}>
            <div className="timeline-icon">
              <BriefcaseBusiness />
            </div>
            <div>
              <span className="timeline-meta">INTERNSHIP · {internship.location}</span>
              <h3>{internship.role}</h3>
              <strong>{internship.company}</strong>
              <p>{internship.description}</p>
            </div>
            <span className="timeline-date">{internship.dates}</span>
          </article>
        ))}

        <article className="timeline-item">
          <div className="timeline-icon">
            <GraduationCap />
          </div>
          <div>
            <span className="timeline-meta">EDUCATION · {t.experience.educationGpa}</span>
            <h3>{t.experience.educationTitle}</h3>
            <strong>{t.experience.educationPlace}</strong>
            <p>{t.experience.educationDescription}</p>
          </div>
          <span className="timeline-date">{t.experience.educationDates}</span>
        </article>
      </div>
    </section>
  )
}

export function Contact({ t }) {
  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-card">
        <div className="section-kicker">{t.contact.label}</div>
        <h2>{t.contact.title}</h2>
        <p>{t.contact.body}</p>
        <a className="button button-light" href={`mailto:${t.contact.emailAddress}`}>
          <Mail size={17} /> {t.contact.email} <ArrowUpRight size={17} />
        </a>
        <div className="contact-links">
          <a href={t.contact.githubUrl} target="_blank" rel="noreferrer">
            <Github size={17} /> {t.contact.github}
          </a>
          <a href={t.contact.linkedinUrl} target="_blank" rel="noreferrer">
            <Linkedin size={17} /> {t.contact.linkedin}
          </a>
        </div>
        <span className="contact-spark" aria-hidden="true">
          <Asterisk size={170} strokeWidth={1.1} />
        </span>
      </div>
    </section>
  )
}