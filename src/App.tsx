// 1x-3x of the portrait's 6rem phone and 12rem desktop sizes, in AVIF and WebP with a JPEG fallback.
import headShot from './assets/headShot.jpeg?w=96;192;288;384;576&format=avif;webp;jpeg&as=picture'
import { about, career, intro, links, projects, strengths, type Project } from './content'

// LinkedIn and GitHub from Simple Icons (CC0), Email from Material Icons (Apache 2.0); all 24x24.
const icons: Record<(typeof links)[number]['label'], string> = {
  LinkedIn:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  GitHub:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  Email: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
}

function Links() {
  return (
    <ul className='links'>
      {links.map(({ label, href }) => (
        <li key={label}>
          {/* Profiles open in a new tab; mailto: hands off to the mail app instead. */}
          <a href={href} {...(href.startsWith('https:') && { rel: 'me noopener', target: '_blank' })}>
            <svg viewBox='0 0 24 24' aria-hidden='true'>
              <path d={icons[label]} />
            </svg>
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

// Mirrors the .portrait img widths in index.css.
const portraitSizes = '(min-width: 40rem) 12rem, 6rem'

/** A project's latest release version when it has one, otherwise its status. */
function projectTag(project: Project): string | undefined {
  return (project.href && __RELEASES__[project.href]) || project.status
}

function Tag({ text }: { text?: string }) {
  return text ? <span className='tag'>{text}</span> : null
}

function App() {
  return (
    <main className='page'>
      {/* The hero and about paragraph read as one introduction, so they sit closer than other sections. */}
      <div className='intro'>
        <header className='hero'>
          <figure className='portrait'>
            <picture>
              {Object.entries(headShot.sources).map(([format, srcSet]) => (
                <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={portraitSizes} />
              ))}
              <img
                src={headShot.img.src}
                alt='Stop-motion style figure of Jonathan holding a golf club'
                width={headShot.img.w}
                height={headShot.img.h}
              />
            </picture>
            <figcaption>
              <span>Official likeness,</span> <span>stop-motion edition.</span>
            </figcaption>
          </figure>
          <div className='hero-text'>
            <p className='eyebrow'>{intro.location}</p>
            <h1>{intro.greeting}</h1>
            <p className='lead'>{intro.lead}</p>
            <div className='hero-actions'>
              <p className='status'>
                <span className='status-dot' aria-hidden='true' />
                {intro.status}
              </p>
              <Links />
            </div>
          </div>
        </header>

        <section aria-label='About' className='about'>
          <p>{about}</p>
        </section>
      </div>

      <section aria-labelledby='career'>
        <h2 id='career'>Career, abridged</h2>
        <ol className='timeline' aria-labelledby='career'>
          {career.map((role) => (
            <li key={role.company}>
              <div className='role-heading'>
                <h3>{role.company}</h3>
                {role.years && <span className='years'>{role.years}</span>}
              </div>
              <p className='role-title'>{role.title}</p>
              {role.story && <p>{role.story}</p>}
            </li>
          ))}
        </ol>
        <div className='strengths'>
          <h3 id='strengths'>Along the way, I got good at</h3>
          <ul aria-labelledby='strengths'>
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby='projects'>
        <h2 id='projects'>Personal projects</h2>
        <ul className='projects'>
          {projects.map((project) => (
            <li key={project.name}>
              <div className='project-heading'>
                <h3>
                  {project.href ? (
                    <a href={project.href} rel='noopener' target='_blank'>
                      {project.name}
                      <span className='arrow' aria-hidden='true'>
                        ↗
                      </span>
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <Tag text={projectTag(project)} />
              </div>
              <p>{project.blurb}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className='footer'>
        <p className='fine-print'>
          © {new Date().getFullYear()} Jonathan Madden. Deployed with more Terraform than strictly
          necessary.
        </p>
      </footer>
    </main>
  )
}

export default App
