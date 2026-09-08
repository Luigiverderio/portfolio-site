import { createContext, useContext, useEffect, useState } from 'react'
import { conteudo } from './data.js'

const IdiomaContext = createContext(null)
const useIdioma = () => useContext(IdiomaContext)

const ARMAZENAMENTO = 'portfolio-idioma'

function idiomaInicial() {
  try {
    const salvo = localStorage.getItem(ARMAZENAMENTO)
    if (salvo === 'pt' || salvo === 'en') return salvo
  } catch {
    // localStorage indisponível (modo privado, cookies bloqueados)
  }
  return 'en'
}

const ArrowUpRight = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

const GithubIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.71h.05c.53-.95 1.83-1.96 3.77-1.96 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21H9z" />
  </svg>
)

const SECOES = ['inicio', 'sobre', 'pesquisa', 'projetos', 'atuacao', 'skills', 'contato']

function ScrollRail() {
  const { t } = useIdioma()
  const [ativa, setAtiva] = useState(SECOES[0])

  useEffect(() => {
    const atualizar = () => {
      const meio = window.innerHeight / 2
      let atual = SECOES[0]

      for (const id of SECOES) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= meio) atual = id
      }

      setAtiva(atual)
    }

    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)

    return () => {
      window.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [])

  return (
    <nav className="rail" aria-label={t.ui.railAria}>
      {SECOES.map((id) => (
        <a
          className={ativa === id ? 'is-active' : undefined}
          href={`#${id}`}
          key={id}
          aria-current={ativa === id ? 'true' : undefined}
        >
          <span className="rail-dot" aria-hidden="true" />
          <span className="rail-label">{t.ui.rail[id]}</span>
        </a>
      ))}
    </nav>
  )
}

function SectionHeading({ label, title, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-label">{label}</p>
        <h2>{title}</h2>
      </div>
      <span className="section-number">{number}</span>
    </div>
  )
}

function Header() {
  const { t, alternar } = useIdioma()

  return (
    <header className="header">
      <a className="brand" href="#inicio" aria-label={t.ui.brand}>
        L<span>.</span>
      </a>

      <nav aria-label={t.ui.navAria}>
        <a href="#sobre">{t.ui.nav.sobre}</a>
        <a href="#pesquisa">{t.ui.nav.pesquisa}</a>
        <a href="#projetos">{t.ui.nav.projetos}</a>
        <a href="#atuacao">{t.ui.nav.atuacao}</a>
        <button className="lang-toggle" type="button" onClick={alternar} aria-label={t.ui.idioma.rotulo}>
          {t.ui.idioma.curto}
        </button>
        <a className="nav-cta" href="#contato">{t.ui.nav.cta}</a>
      </nav>
    </header>
  )
}

function Hero() {
  const { t } = useIdioma()

  return (
    <section className="hero" id="inicio">
      <div className="hero-text">
        <h1>
          {t.ui.hero.saudacao} <em>{t.profile.firstName}</em>.
          <br />{t.ui.hero.frase}
        </h1>
        <p>{t.profile.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">
            {t.ui.hero.verProjetos} <ArrowUpRight />
          </a>
          <a className="button button-ghost" href={`mailto:${t.profile.email}`}>
            {t.ui.hero.contato}
          </a>
        </div>
      </div>
      <div className="hero-photo">
        <img src={`${import.meta.env.BASE_URL}foto.jpg`} alt={t.ui.hero.fotoAlt} />
      </div>
      <div className="scroll-hint" aria-hidden="true"><span /> {t.ui.hero.explore}</div>
    </section>
  )
}

function About() {
  const { t } = useIdioma()

  return (
    <section className="section" id="sobre">
      <SectionHeading label={t.ui.secoes.sobre.label} title={t.ui.secoes.sobre.title} number="01" />

      <div className="about-grid">
        <div>
          <p className="about-lead">{t.profile.aboutLead}</p>
          {t.profile.aboutParagraphs.map((paragraph) => (
            <p className="about-copy" key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <aside className="about-side">
          <p className="subsection-label">{t.ui.rotulos.trajetoria}</p>
          <ol className="timeline">
            {t.timeline.map((item) => (
              <li className={item.current ? 'is-current' : undefined} key={item.title}>
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  )
}

function Research() {
  const { t } = useIdioma()

  return (
    <section className="section" id="pesquisa">
      <SectionHeading label={t.ui.secoes.pesquisa.label} title={t.ui.secoes.pesquisa.title} number="02" />

      <div className="research-card">
        <div className="research-badge">{t.research.badge}</div>
        <h3>{t.research.title}</h3>
        <p>{t.research.description}</p>
        <span className="research-org">{t.research.org}</span>
      </div>
    </section>
  )
}

function Lightbox({ image, onClose }) {
  const { t } = useIdioma()

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <button className="lightbox-close" type="button" aria-label={t.ui.rotulos.fechar} onClick={onClose}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>

      <figure onClick={(event) => event.stopPropagation()}>
        <img src={image.src} alt={image.alt} />
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
    </div>
  )
}

function FeaturedProject({ project }) {
  const { t } = useIdioma()
  const [expanded, setExpanded] = useState(null)
  const [failed, setFailed] = useState(() => new Set())

  const images = project.images.filter((image) => !failed.has(image.src))
  const hasGallery = images.length > 0

  return (
    <article className={hasGallery ? 'featured has-gallery' : 'featured'}>
      <div className="featured-body">
        <div className="featured-top">
          <h3>{project.title}</h3>
          <span>{project.year}</span>
        </div>

        {project.overview.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}

        <ul className="featured-highlights">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>

        <ul className="tags" aria-label={t.ui.rotulos.tecnologias}>
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>

        {project.link !== '#' && (
          <a className="featured-link" href={project.link} target="_blank" rel="noreferrer">
            {t.ui.rotulos.verGithub} <ArrowUpRight />
          </a>
        )}
      </div>

      {hasGallery && (
        <div className="featured-gallery">
          {images.map((image) => (
            <figure key={image.src}>
              <button
                className="gallery-item"
                type="button"
                aria-label={`${t.ui.rotulos.ampliar}: ${image.alt}`}
                onClick={() => setExpanded(image)}
              >
                <img
                  className={image.fit === 'contain' ? 'is-contain' : undefined}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  onError={() => setFailed((prev) => new Set(prev).add(image.src))}
                />
              </button>
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {expanded && <Lightbox image={expanded} onClose={() => setExpanded(null)} />}
    </article>
  )
}

function Projects() {
  const { t } = useIdioma()
  const featured = t.projects.filter((project) => project.featured)
  const rest = t.projects.filter((project) => !project.featured)

  return (
    <section className="section" id="projetos">
      <SectionHeading label={t.ui.secoes.projetos.label} title={t.ui.secoes.projetos.title} number="03" />

      {featured.map((project) => (
        <FeaturedProject project={project} key={project.title} />
      ))}

      <div className="project-grid">
        {rest.map((project, index) => (
          <a className="project-card" href={project.link} key={project.title}>
            <div className={`project-visual visual-${(index % 3) + 1}`}>
              <span>0{index + 1}</span>
              <span className="project-year">{project.year}</span>
              <div className="window-shape" />
            </div>
            <div className="project-info">
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <ArrowUpRight />
            </div>
            <ul className="tags" aria-label={t.ui.rotulos.tecnologias}>
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </a>
        ))}
      </div>
    </section>
  )
}

function Leadership() {
  const { t } = useIdioma()

  return (
    <section className="section" id="atuacao">
      <SectionHeading label={t.ui.secoes.atuacao.label} title={t.ui.secoes.atuacao.title} number="04" />

      <div className="leadership-grid">
        {t.leadership.map((item) => (
          <div
            className={item.highlight ? 'leadership-item is-highlight' : 'leadership-item'}
            key={item.title}
          >
            <p className="leadership-org">{item.org}</p>
            <div className="leadership-top">
              <h3>{item.title}</h3>
              <span>{item.period}</span>
            </div>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  const { t } = useIdioma()

  return (
    <section className="section" id="skills">
      <SectionHeading label={t.ui.secoes.skills.label} title={t.ui.secoes.skills.title} number="05" />

      <div className="skills-grid">
        <div>
          <div className="skills-block">
            <span>{t.ui.rotulos.linguagens}</span>
            <ul className="pill-list">
              {t.skills.languages.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div className="skills-block">
            <span>{t.ui.rotulos.ferramentas}</span>
            <ul className="pill-list">
              {t.skills.tools.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div className="skills-block">
            <span>{t.ui.rotulos.interesses}</span>
            <ul className="pill-list">
              {t.skills.interests.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>

        <div>
          <p className="subsection-label">{t.ui.rotulos.idiomas}</p>
          <ul className="language-list">
            {t.skills.languagesSpoken.map((lang) => (
              <li key={lang.name}>
                <span>{lang.name}</span>
                <strong>{lang.level}</strong>
              </li>
            ))}
          </ul>

          <p className="subsection-label">{t.ui.rotulos.honras}</p>
          <ul className="honors-list">
            {t.honors.map((h) => (
              <li className={h.placement ? 'is-award' : undefined} key={h.title}>
                <span className="honor-mark">{h.placement || t.ui.rotulos.certificado}</span>
                <div className="honor-body">
                  <strong>{h.title}</strong>
                  {h.detail && <p>{h.detail}</p>}
                </div>
                <span className="honor-year">{h.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const { t } = useIdioma()

  return (
    <section className="contact" id="contato">
      <p className="section-label">{t.ui.contato.label}</p>
      <h2>{t.ui.contato.linha1}<br /><em>{t.ui.contato.destaque}</em></h2>
      <a className="contact-mail" href={`mailto:${t.profile.email}`}>
        {t.profile.email} <ArrowUpRight />
      </a>

      <div className="social-links">
        <a href={t.profile.links.github} target="_blank" rel="noreferrer">
          <GithubIcon />
          <span>
            <strong>GitHub</strong>
            <em>@Luigiverderio</em>
          </span>
          <ArrowUpRight />
        </a>
        <a href={t.profile.links.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon />
          <span>
            <strong>LinkedIn</strong>
            <em>in/luigiverderio</em>
          </span>
          <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useIdioma()

  return (
    <footer>
      <p>© {new Date().getFullYear()} {t.profile.name}</p>
      <div>
        <a href={t.profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={t.profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </footer>
  )
}

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial)

  useEffect(() => {
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en'
    try {
      localStorage.setItem(ARMAZENAMENTO, idioma)
    } catch {
      // sem persistência quando o navegador bloqueia armazenamento
    }
  }, [idioma])

  const valor = {
    idioma,
    t: conteudo[idioma],
    alternar: () => setIdioma((atual) => (atual === 'pt' ? 'en' : 'pt')),
  }

  return (
    <IdiomaContext.Provider value={valor}>
      <div className="page-shell">
        <ScrollRail />
        <Header />
        <main>
          <Hero />
          <About />
          <Research />
          <Projects />
          <Leadership />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </IdiomaContext.Provider>
  )
}
