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
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'Rust', icon: '/assets/rust.png' },
      { name: 'R', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg' },
    ],
  },
  {
    label: 'Frameworks',
    skills: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'Three.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg' },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Snowflake', icon: 'https://cdn.simpleicons.org/snowflake/29B5E8' },
      { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
    ],
  },
  {
    label: 'Tools & Cloud',
    skills: [
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
      { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n/EA4B71' },
      { name: 'Tableau', icon: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v11/icons/tableau.svg' },
    ],
  },
]

const courseGroups = [
  {
    label: 'Computer Science',
    courses: [
      'Introduction to Computer Science I & II',
      'Systems Programming I & II',
      'Theory of Algorithms',
      'Intro to Database Systems',
      'Discrete Mathematics',
    ],
  },
  {
    label: 'Statistics & Mathematics',
    courses: [
      'Applied Regression Analysis',
      'Numerical Linear Algebra',
      'Linear Algebra',
      'Calculus II & III',
      'Mathematical Probability',
    ],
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
          Hello there! I'm Edward (Eddie) Wu, a 2nd year sophomore studying CS (spec. leaning towards ML) and Statistics at UChicago.

         
          </p>
          <p className="bio">
          I'm currently interested in the SWE and startup space (still figuring out specifically what I like), and also anything to do with ML + analytics.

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
                UChicago Trading Competition —{' '}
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
              <span className="exp-date">May 2026 - Aug 2026</span>
            </div>
            <p className="exp-role">Software Developer &amp; Testing Intern</p>
            <ul className="exp-bullets">
              <li>Flow Team — SAS Studio web application on SAS Viya.</li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>
                <a href="https://mergeworks.org/" target="_blank" rel="noopener noreferrer">
                  MergeWorks
                </a>
              </h3>
              <span className="exp-date">May 2026 — Present</span>
            </div>
            <p className="exp-role">AI Agent &amp; Automation Co-Builder · Pod 1</p>
            <ul className="exp-bullets">
              <li>
                Shipped human-in-the-loop inventory decision-support for Colon B Dental Clinic (Thailand) — staff
                forms, owner dashboard, and n8n automation for a live clinic client.
              </li>
              <li>
                Built Next.js owner dashboard (8 tabs) and React staff client wired to 5 authenticated n8n webhooks.
              </li>
              <li>
                Implemented hybrid data reads — Google Sheets via service-account JWT with n8n webhook fallback.
              </li>
              <li>
                Designed reusable hooks for trigger, async job polling, and live dashboard refresh; separated
                deterministic inventory math from LLM narrative so reorder quantities cannot be hallucinated.
              </li>
              <li>
                Authored production-readiness docs covering GPT timeouts, Sheets outages, and concurrent submissions.
              </li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>North Carolina Football Club</h3>
              <span className="exp-date">Jul — Oct 2025</span>
            </div>
            <p className="exp-role">Part-Time Data Analyst</p>
            <ul className="exp-bullets">
              <li>Analyzed GPS data for 25+ professional athletes</li>
              <li>Sent weekly visual analysis reports to coaches</li>
              <li>Also trained with the professional team at times when needed. Super fun.</li>
            </ul>
          </div>
          <div className="experience-item">
            <div className="exp-header">
              <h3>UChicago College IT</h3>
              <span className="exp-date">Sep 2025 — Present</span>
            </div>
            <p className="exp-role">Computer Assistant</p>
            <ul className="exp-bullets">
              <li>Providing IT support for the dean of the college and the faculty that support.</li>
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
                Athletic Honors: All-American 4th Team, All-Region 1st Team, UAA 1st Team, Academic All-District, UAA All
                Academic
                <li>Cool record: Scored the 2 fastest consecutive goals in program history (19s, 2025)</li>
              </li>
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
            <p className="exp-role">Webmaster</p>
            <ul className="exp-bullets">
              <li>
                Solely developed{' '}
                <a href="https://www.uchicagosportsanalytics.com" target="_blank" rel="noopener noreferrer">
                  the club website
                </a>{' '}
                using TypeScript, React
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
