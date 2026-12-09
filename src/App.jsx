import React, { useEffect, useState } from 'react';

const navigation = [
  ['#home', '#home'],
  ['#works', '#works'],
  ['#about-me', '#about-me'],
  ['#contacts', '#contacts'],
];

const projects = [
  {
    stack: 'Python · Groq API · Pydantic',
    title: 'AI Resume Parser & Candidate Ranking System',
    description: 'LLM-powered extraction from PDF/DOCX resumes, validated JSON output, skill-gap analysis, and job-based candidate ranking.',
    image: `${import.meta.env.BASE_URL}ai-resume-parser.png`,
    imageAlt: 'AI resume parser dashboard preview',
    links: [{ label: 'GitHub', href: 'https://github.com/kalash123e-cmd/AI-Resume-Parser' }],
  },
  {
    stack: 'HTML · CSS · JavaScript',
    title: 'DSA Problem Tracker',
    description: 'Log solved problems, filter by topic and difficulty, and keep progress saved locally in the browser.',
    image: `${import.meta.env.BASE_URL}dsa-tracker.png`,
    imageAlt: 'DSA problem tracker dashboard preview',
    links: [
      { label: 'GitHub', href: 'https://github.com/kalash123e-cmd/DSA-Problem-Tracker' },
      { label: 'Live site', href: 'https://kalash123e-cmd.github.io/DSA-Problem-Tracker/' },
    ],
  },
  {
    stack: 'HTML · CSS · JavaScript',
    title: 'Personal Portfolio Website',
    description: 'A responsive, mobile-first portfolio with smooth navigation, deployed on GitHub Pages.',
    image: `${import.meta.env.BASE_URL}portfolio-preview.png`,
    imageAlt: 'Personal portfolio website preview',
    links: [
      { label: 'GitHub', href: 'https://github.com/kalash123e-cmd/portfolio' },
      { label: 'Live site', href: 'https://kalash123e-cmd.github.io/portfolio/' },
    ],
  },
];

const skillGroups = [
  {
    title: 'Languages',
    skills: ['C++', 'Python (Basics)', 'SQL (MySQL)', 'JavaScript'],
  },
  {
    title: 'AI / LLM',
    skills: ['Groq API', 'Prompt Engineering', 'NLP extraction', 'Pydantic', 'JSON Schema Validation'],
  },
  {
    title: 'AI toolkit',
    skills: ['RAG', 'LangChain', 'LangGraph', 'Vector Databases'],
  },
  {
    title: 'Web / APIs',
    skills: ['HTML', 'CSS', 'JavaScript', 'REST API Fundamentals', 'API Integration', 'React (exposure)', 'Node.js (exposure)', 'MongoDB (exposure)'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'python-dotenv', 'PyPDF', 'python-docx'],
  },
  {
    title: 'Core CS',
    skills: ['Data Structures & Algorithms', 'OOP', 'SDLC', 'Problem Solving'],
  },
];

const awards = [
  ['Smart India Hackathon 2024', 'Nationally shortlisted among top student teams.'],
  ['NPTEL Elite Certificate', 'Object-Oriented Programming through C++.'],
  ['Microsoft AI-900', 'AI Fundamentals: Azure cognitive services and ML concepts.'],
  ['FutureSkills Prime — IoT', 'Internet of Things fundamentals and applications.'],
];

function ExternalLink({ href, children, className = '', ...attributes }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" {...attributes}>
      {children}
    </a>
  );
}

function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Social profiles">
      <span className="rail-rule" />
      <ExternalLink href="https://github.com/kalash123e-cmd" className="social-link" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.76-1.31-3.76-1.31-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.73.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.06 1.15a10.7 10.7 0 0 1 5.57 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.55.23 2.7.11 2.98.72.78 1.15 1.78 1.15 3.01 0 4.3-2.61 5.24-5.1 5.52.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" /></svg>
      </ExternalLink>
      <ExternalLink href="https://linkedin.com/in/kalash-hayaran" className="social-link social-linkedin" aria-label="LinkedIn">in</ExternalLink>
    </aside>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            <span className="mark" aria-hidden="true"><i /><i /></span>
            <span>Kalash</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a className={activeSection === href ? 'active' : ''} href={href} key={href}>{label}</a>
            ))}
            <span className="language">EN <span aria-hidden="true">⌄</span></span>
          </nav>
          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' active' : ''}`}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>
        <nav id="mobile-nav" className={`mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
          {navigation.map(([label, href]) => (
            <a href={href} key={href} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>{label}</a>
          ))}
        </nav>
      </header>

      <SocialRail />

      <main className="page-shell">
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow reveal">B.Tech CSE &rsquo;27 <span>·</span> Bhopal, India</p>
            <h1 className="reveal">
              Kalash Hayaran builds<br />
              <span>practical AI applications</span>
            </h1>
            <p className="hero-description reveal">
              LLM integration, DSA and web development. Seeking an AI Engineer / SDE internship.
            </p>
            <a className="outline-button reveal" href="#contacts">Contact me!! <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-portrait reveal">
            <div className="geometry geometry-large" aria-hidden="true"><span /></div>
            <img src={`${import.meta.env.BASE_URL}profile-transparent.png`} alt="Kalash Hayaran" />
            <div className="dot-pattern" aria-hidden="true" />
            <div className="availability"><span />Open to AI / SDE internships</div>
          </div>
        </section>

        <section className="leetcode-section" aria-label="Competitive programming">
          <div className="quote-card reveal">
            <span className="quote-mark quote-open" aria-hidden="true">&ldquo;</span>
            <p>350+ DSA problems solved on LeetCode</p>
            <span className="quote-mark quote-close" aria-hidden="true">&rdquo;</span>
            <span className="quote-caption">— Problem solving, every day</span>
          </div>
        </section>

        <section className="content-section" id="works">
          <div className="section-heading reveal">
            <h2><span>#</span>projects</h2>
            <span className="heading-rule" />
            <ExternalLink href="https://github.com/kalash123e-cmd" className="view-all">View all ↝</ExternalLink>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.title} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="project-content">
                  <p className="project-stack">{project.stack}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <ExternalLink href={link.href} key={link.label} className="outline-button project-link">{link.label} ↗</ExternalLink>
                    ))}
                  </div>
                </div>
                <div className="project-preview">
                  <img src={project.image} alt={project.imageAlt} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="skills">
          <div className="section-heading reveal">
            <h2><span>#</span>skills</h2>
            <span className="heading-rule" />
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card reveal" key={group.title} style={{ transitionDelay: `${index * 70}ms` }}>
                <h3>{group.title}</h3>
                <p>{group.skills.join(' · ')}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section about-section" id="about-me">
          <div className="section-heading reveal">
            <h2><span>#</span>about-me</h2>
            <span className="heading-rule" />
          </div>
          <div className="about-grid">
            <div className="about-copy reveal">
              <p>
                I&apos;m a Computer Science student at <strong>Bansal Group of Institutions, Bhopal</strong>, graduating in 2027. I enjoy building useful tools at the intersection of AI and software engineering.
              </p>
              <p>
                I built an LLM-powered NLP pipeline for structured candidate data extraction and ranking, and was shortlisted nationally at Smart India Hackathon 2024. I&apos;m looking for an internship where I can turn ideas into practical applications.
              </p>
              <p className="soft-skills">Analytical Thinking <span>·</span> Complex Problem-Solving <span>·</span> Adaptability <span>·</span> Team Collaboration <span>·</span> Effective Communication</p>
            </div>
            <div className="education-list reveal">
              <article className="education-item">
                <p className="item-meta">2023 — 2027</p>
                <h3>Bansal Group of Institutions</h3>
                <p>B.Tech, Computer Science &amp; Engineering</p>
                <p className="item-meta">4th Year · 7th Semester · Bhopal</p>
              </article>
              <article className="education-item">
                <p className="item-meta">School education</p>
                <h3>Sagar Public School</h3>
                <p>Senior Secondary (12th), CBSE — 75%</p>
                <p>High School (10th), CBSE — 87%</p>
              </article>
            </div>
          </div>
          <div className="awards-grid">
            {awards.map(([title, description]) => (
              <article className="award-item reveal" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section contact-section" id="contacts">
          <div className="section-heading reveal">
            <h2><span>#</span>contacts</h2>
            <span className="heading-rule" />
          </div>
          <div className="contact-layout">
            <p className="contact-copy reveal">Open to AI Engineer and SDE internship opportunities. Reach out if you&apos;d like to connect.</p>
            <div className="contact-details reveal">
              <ExternalLink href="mailto:kalash123e@gmail.com">kalash123e@gmail.com</ExternalLink>
              <ExternalLink href="https://linkedin.com/in/kalash-hayaran">LinkedIn ↗</ExternalLink>
              <ExternalLink href="https://github.com/kalash123e-cmd">GitHub ↗</ExternalLink>
              <a href="tel:+916265205125">+91 6265205125</a>
            </div>
          </div>
          <a className="outline-button resume-button reveal" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Kalash-Hayaran-Resume.pdf">Download resume ↓</a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="wordmark" href="#home"><span className="mark" aria-hidden="true"><i /><i /></span><span>Kalash</span></a>
          <span>AI Engineer · Software Developer</span>
          <span>&copy; {new Date().getFullYear()} Kalash Hayaran</span>
        </div>
      </footer>
    </>
  );
}

export default App;
