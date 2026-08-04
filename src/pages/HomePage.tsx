import { useEffect, useState, type FormEvent } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { getProjectsByTier } from '../data/projects'
import '../App.css'

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/edward-minghao-wu/' },
  { label: 'GitHub', href: 'https://github.com/ewu47' },
  { label: 'Resume', href: 'https://resume.eddiemwu.com' },
  { label: 'Contact', href: '#contact' },
]

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mreavjkr'

const sectionNavLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Activities', href: '#activities' },
  { label: 'Fun', href: '#fun' },
  { label: 'Contact', href: '#contact' },
]

const skillGroups = [
  {
    label: 'Languages',
    skills: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg' },
      { name: 'R', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'Rust', icon: '/assets/rust.png' },
    ],
  },
  {
    label: 'Frameworks & Tools',
    skills: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Tauri', icon: 'https://cdn.simpleicons.org/tauri/24C8DB' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Storybook', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n/EA4B71' },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
      { name: 'Snowflake', icon: 'https://cdn.simpleicons.org/snowflake/29B5E8' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    ],
  },
  {
    label: 'AI / ML',
    skills: [
      { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
      { name: 'scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
      { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    ],
  },
]

const courseGroups = [
  {
    label: 'Computer Science',
    courses: [
      'Computer Science I & II',
      'Data Structures',
      'Systems Programming',
      'Theory of Algorithms',
      'Databases',
      'Discrete Mathematics',
    ],
  },
  {
    label: 'Statistics & Mathematics',
    courses: ['Applied Regression Analysis', 'Numerical Linear Algebra'],
  },
]

const projectGroups = getProjectsByTier()

export default function HomePage() {
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [isNavCompact, setIsNavCompact] = useState(false)

  useEffect(() => {
    if (contactStatus !== 'success') {
      return
    }

    const resetTimer = window.setTimeout(() => {
      setContactStatus('idle')
    }, 4500)

    return () => {
      window.clearTimeout(resetTimer)
    }
  }, [contactStatus])

  useEffect(() => {
    const handleScroll = () => {
      setIsNavCompact(window.scrollY > 90)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setContactStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (response.ok) {
        form.reset()
        setContactStatus('success')
      } else {
        setContactStatus('error')
      }
    } catch {
      setContactStatus('error')
    }
  }

  return (
    <main className="container">
      <nav className={`portfolio-nav${isNavCompact ? ' portfolio-nav--compact' : ''}`} aria-label="Portfolio sections">
        {sectionNavLinks.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <section className="hero" id="about">
        <div className="hero-photo">
          <img src="/assets/pfp26.jpg" alt="Edward Wu" />
        </div>
        <div className="hero-text">
          <h1>Edward Wu</h1>
          <p className="subtitle">CS &amp; Statistics @ UChicago &middot; NCAA D3 Soccer</p>
          <p className="bio">
            Hello there! I&apos;m Edward (Eddie) Wu, a 3rd-year studying CS (leaning towards ML) and Statistics at
            UChicago.
          </p>
          <p className="bio">
            I&apos;m currently interested in the SWE and startup space (still figuring out specifically what I like),
            and also anything to do with ML + analytics. Recently shipped{' '}
            <a href="https://make24.live" target="_blank" rel="noopener noreferrer">
              make24.live
            </a>
            — a real-time multiplayer 24 Game.
          </p>
          <nav className="nav-links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {l.label}
                {l.href.startsWith('http') && <span className="arrow">{' ↗'}</span>}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section" id="education">
        <h2>Education</h2>
        <div className="education-list">
          <div className="experience-item">
            <div className="exp-header">
              <h3 className="education-school">The University of Chicago</h3>
              <span className="exp-date">Sep 2024 — Jun 2028</span>
            </div>
            <p className="exp-role">B.S. Computer Science, B.A. Statistics</p>
            <p className="coursework-label">Relevant Coursework</p>
            <div className="coursework-groups">
              {courseGroups.map((group) => (
                <div key={group.label} className="coursework-group">
                  <h4 className="coursework-group-label">{group.label}</h4>
                  <ul className="coursework-grid">
                    {group.courses.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>Financial Markets Program</h3>
            </div>
            <p className="exp-role">Selective three-year program · Chicago Booth</p>
            <ul className="exp-bullets education-highlights">
              <li className="financial-program">
                Focused on quantitative finance through experiential workshops, mentorship, and coursework at Chicago
                Booth.
              </li>
              <li>
                Firm visits and events: IMC Trading visit, Ready State Asset Management visit, Two Sigma (on-campus),
                D.E. Shaw (on-campus), Millennium Partners (on-campus).
              </li>
              <li>
                UChicago Trading Competition — 9th / 48 teams ·{' '}
                <a href="https://github.com/ewu47/UTC-Chicago6-Case1">Github</a>
              </li>
              <li>
                IMC Prosperity 3 participant stats:
                <ul className="financial-stats">
                  <li>Overall: 1,058 / 12,620</li>
                  <li>Manual: 822nd</li>
                  <li>Algorithmic: 1,613th</li>
                  <li>United States: 285th</li>
                </ul>
              </li>
              <li>IMC Prosperity 4 — coming soon.</li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://github.com/NickRoss/2026-AI-Development" target="_blank" rel="noopener noreferrer">
                  AI Development Program
                </a>
              </h3>
            </div>
            <p className="exp-role">Career Advancement Office &amp; Data Science Institute</p>
            <ul className="exp-bullets education-highlights">
              <li className="financial-program">
                Four-part workshop series focused on practical AI development for advanced undergraduates.
              </li>
              <li>
                Covered AI coding foundations, cost estimation, context engineering, prompt optimization, and AI agent
                architecture.
              </li>
              <li>
                Built increasingly sophisticated AI systems through a resume screening case study using Python and
                Jupyter notebooks.
              </li>
              <li>
                Topics included agent loop patterns, function calling, production monitoring, safety, and
                human-in-the-loop design.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <h2>Skills</h2>
        <div className="skills-groups">
          {skillGroups.map((group) => (
            <div key={group.label} className="skill-group">
              <h3 className="skill-group-label">{group.label}</h3>
              <div className="skills-grid">
                {group.skills.map((skill) => (
                  <article key={skill.name} className="skill-chip">
                    <img src={skill.icon} alt={`${skill.name} logo`} />
                    <span>{skill.name}</span>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <h2>Experience</h2>
        <div className="experience-list">
          <div className="experience-item">
            <div className="exp-header">
              <h3>SAS</h3>
              <span className="exp-date">May 2026 — Present</span>
            </div>
            <p className="exp-role">Software Engineer Intern — Data Flows Team</p>
            <ul className="exp-bullets">
              <li>
                Collaborate with UX and testing in an Agile/Scrum environment to engineer canvas grid and alignment
                features for SAS Data and AI Studio data flows, used by analysts across 90% of Fortune 100 enterprises.
              </li>
              <li>
                Implement gridline rendering, snap-to-grid, and real-time alignment guide logic with React, TypeScript,
                and GoJS — experimenting with Storybook to improve layout precision for large-scale enterprise flows.
              </li>
              <li>
                Author 40 Jest unit tests and Playwright end-to-end integration/regression suites, securing 90%+ code
                coverage in automated CI/CD pipelines.
              </li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>North Carolina Football Club</h3>
              <span className="exp-date">Jul — Oct 2025</span>
            </div>
            <p className="exp-role">Data Analyst (Part-Time)</p>
            <ul className="exp-bullets">
              <li>
                Designed a PostgreSQL database centralizing 40 metrics for 25+ USL Championship athletes across training
                and matches.
              </li>
              <li>
                Ingested 30,000+ StatSports GPS entries in Python/R, surfacing load and recovery trends for coaching
                decisions.
              </li>
              <li>
                Cut manual reporting time by 80% via automated weekly Plotly/ggplot2 dashboards and individual analysis.
              </li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>UChicago College IT</h3>
              <span className="exp-date">Sep 2025 — Present</span>
            </div>
            <p className="exp-role">Computer Assistant</p>
            <ul className="exp-bullets">
              <li>Providing IT support for the dean of the college and supporting faculty.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <h2>Projects</h2>
        {projectGroups.map((group) => (
          <div key={group.tier} className="project-tier">
            <h3 className="project-tier-label">{group.label}</h3>
            <div className="project-grid">
              {group.projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <details className="section section-dropdown" id="activities" open>
        <summary>Extracurriculars &amp; Activities</summary>
        <div className="experience-list">
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://athletics.uchicago.edu/sports/mens-soccer">University of Chicago Men&apos;s Varsity Soccer </a>
                <a href="https://www.youtube.com/@wuhookicks/videos" target="_blank" rel="noopener noreferrer" className="youtube-link">
                  <svg className="youtube-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </h3>
            </div>
            <ul className="exp-bullets">
              <li>
                Athletic Honors: All-American 4th Team, All-Region 1st Team, UAA 1st Team, CSC Academic All-District,
                Academic All-UAA, UAA Presidents Council Scholar-Athlete (2025–26)
              </li>
              <li>Cool record: Scored the 2 fastest consecutive goals in program history (19s, 2025)</li>
              <li>Part of the leadership council, Team Impact Leadership Team, and Order of the C representative</li>
              <li>Grew up playing for NCFC Academy for 7 years</li>
              <li>NCFC USL Two player for 2 years</li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://www.uchicagosportsanalytics.com" target="_blank" rel="noopener noreferrer">
                  UChicago Sports Analytics
                </a>
              </h3>
            </div>
            <p className="exp-role">Web Developer</p>
            <ul className="exp-bullets">
              <li>
                Solely developed{' '}
                <a href="https://www.uchicagosportsanalytics.com" target="_blank" rel="noopener noreferrer">
                  the club website
                </a>{' '}
                with TypeScript/React on Vercel — 400+ page visits.
              </li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://www.marooncapitalventures.com/" target="_blank" rel="noopener noreferrer">
                  Maroon Capital Ventures
                </a>
              </h3>
            </div>
            <p className="exp-role">Associate Partner</p>
            <ul className="exp-bullets">
              <li>Still a lot more to learn in the VC space.</li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://www.algogroup.org/" target="_blank" rel="noopener noreferrer">
                  Algo Group
                </a>
              </h3>
            </div>
            <p className="exp-role">Member</p>
            <ul className="exp-bullets">
              <li>Learning a lot about system design and industry fundamentals.</li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://mc.uchicago.edu/about.html" target="_blank" rel="noopener noreferrer">
                  Maroon Capital
                </a>
              </h3>
            </div>
            <p className="exp-role">Analyst</p>
            <ul className="exp-bullets">
              <li>Premier quantitative finance organization</li>
              <li>Learning a lot about quant finance.</li>
              <li>
                Link to our{' '}
                <a href="https://docs.google.com/presentation/d/1yVVAp8s33R_kL2M4fORnC-Rg09f8YG8wceOx2IToF3s/edit?usp=sharing">
                  {' '}
                  project!{' '}
                </a>{' '}
              </li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://uchicagoktp.com/" target="_blank" rel="noopener noreferrer">
                  Kappa Theta Pi (KTP)
                </a>
              </h3>
            </div>
            <p className="exp-role">Member</p>
            <ul className="exp-bullets">
              <li>Professional technology fraternity, Theta Class 2024. </li>
            </ul>
          </div>
        </div>
      </details>

      <section className="section" id="fun">
        <h2>Other Fun Stuff/Facts</h2>
        <div className="experience-list">
          <div className="experience-item">
            <h3>
              Music Producer{' '}
              <a
                href="https://open.spotify.com/artist/1M0NT8bozrrRO9kquUIrkg?si=R6LYTbwYRb2_2SvM9llH3Q"
                target="_blank"
                rel="noopener noreferrer"
                className="spotify-link"
              >
                <img
                  src="https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Primary_Logo_RGB_Green.png"
                  alt="Spotify"
                  className="spotify-icon"
                />
              </a>
            </h3>
            <ul className="exp-bullets">
              <li>wuhoo on all platforms.</li>
              <li>Trying to get better at House/EDM</li>
              <li>10000+ streams, 4000+ listeners.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h3>Marathon (Untrained)</h3>
            <ul className="exp-bullets">
              <li>5 hr 30 min. Excited for the next!</li>
            </ul>
          </div>
          <div className="experience-item">
            <h3>Duke and Tottenham Hotspurs fan</h3>
            <ul className="exp-bullets">
              <li>NCAA Champions and Champions League incoming.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <h2>Let&apos;s Connect!</h2>
        <div className="contact-cta">
          <p>
            Open to software engineering, product-minded internships, startup opportunities, research, and cool
            projects.
          </p>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">
                Name <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input id="contact-name" type="text" name="name" required autoComplete="name" />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">
                Email <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input id="contact-email" type="email" name="email" required autoComplete="email" />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                Description <span className="required-star" aria-hidden="true">*</span>
              </label>
              <textarea id="contact-message" name="message" rows={5} required />
            </div>

            <input type="text" name="_gotcha" className="contact-honeypot" tabIndex={-1} autoComplete="off" />

            <div className="contact-form-footer">
              <button
                type="submit"
                className={`contact-submit${contactStatus === 'success' ? ' contact-submit--success' : ''}`}
                disabled={contactStatus === 'sending'}
              >
                {contactStatus === 'sending' ? 'Sending...' : contactStatus === 'success' ? 'Sent!' : 'Send Message'}
              </button>
              {contactStatus === 'success' && (
                <p className="contact-feedback contact-feedback--success">
                  Message sent. I&apos;ll contact you soon. Thanks!
                </p>
              )}
              {contactStatus === 'error' && (
                <p className="contact-feedback contact-feedback--error">
                  Something went wrong. Please try again or email me directly at (emwu@uchicago.edu).
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>
          Edward Wu &middot;{' '}
          <a href="mailto:emwu@uchicago.edu">emwu@uchicago.edu</a>
        </p>
      </footer>
    </main>
  )
}
