import { useState } from 'react'

const skills = [
  'Data entry & verification',
  'Online research',
  'PDF-to-XML conversion',
  'Quality auditing',
  'AI software testing',
  'Error tracking & reporting',
  'Automation requirements',
  'Process improvement',
]

const projects = [
  {
    number: '01',
    category: 'RESEARCH & DATA MANAGEMENT',
    title: 'Data Research and Spreadsheet Management',
    description:
      'Researched and collected information, entered approximately 400 records into spreadsheets, reviewed and verified accuracy, updated task statuses, and maintained supporting references.',
    tools: 'Google Sheets · Microsoft Excel · Google Drive · ChatGPT',
    detail: 'Approx. 400 records',
  },
  {
    number: '02',
    category: 'SOFTWARE TESTING',
    title: 'AI Software Testing — GitHub Project',
    description:
      'Tested software features, checked for errors and unexpected behavior, and verified fixes after updates. This project is presented separately from the Veralus website testing work.',
    tools: 'GitHub · ChatGPT · Supabase',
    detail: 'Feature and fix verification',
  },
  {
    number: '03',
    category: 'WEBSITE TESTING · STAGING',
    title: 'Veralus Website Testing',
    description:
      'Tested website buttons and features in a staging environment, checked page and function behavior, identified problems, reported findings, and retested updates to verify corrections.',
    tools: 'ChatGPT · Veralus website',
    detail: 'Buttons and features tested',
  },
  {
    number: '04',
    category: 'DATA CONVERSION & QUALITY',
    title: 'PDF-to-XML Conversion and Quality Auditing',
    description:
      'Converted PDF files into XML, checked converted data, corrected formatting errors, and verified output against required formats. Also audited team files, tracked recurring issues, and documented process improvements.',
    tools: 'UltraEdit · Notepad++ · In-house software',
    detail: 'Approx. 100 files per batch',
  },
  {
    number: '05',
    category: 'QUALITY PROCESS SUPPORT',
    title: 'Automated Quality-Checking Requirements',
    description:
      'Identified repeatable errors and checking steps that could be automated, documented checking rules and specifications for developers, and tested automated quality checks after development.',
    tools: 'Requirements documentation · Quality testing',
    detail: 'Rules, specifications and validation',
  },
]

const toolGroups = [
  {
    title: 'Data entry & research',
    tools: ['Google Sheets', 'Microsoft Excel', 'Google Drive', 'ChatGPT'],
  },
  {
    title: 'Software testing & AI operations',
    tools: ['GitHub', 'Supabase', 'ChatGPT', 'Veralus website'],
  },
  {
    title: 'Data conversion & quality control',
    tools: ['UltraEdit', 'Notepad++', 'In-house software'],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Marvin Cariño home">
          <span className="brand-mark">MC</span>
          <span>MARVIN CARIÑO<span className="brand-sub">PROFESSIONAL PORTFOLIO</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <button className="nav-print" type="button" onClick={() => window.print()}>
            Save as PDF <span aria-hidden="true">↗</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> OPEN TO REMOTE OPPORTUNITIES</p>
            <h1>Reliable operations.<br /><span>Accurate results.</span></h1>
            <p className="hero-role">AI Operations Assistant <i>|</i> Data Entry &amp; Quality Assurance Specialist</p>
            <p className="hero-summary">
              I support business operations through accurate data processing, online research,
              AI software testing, quality auditing, and process improvement. With 25 years of
              BPO experience, I have worked across different projects, followed client
              specifications, verified data quality, and helped improve work processes.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↘</span></a>
              <a className="button button-outline" href="mailto:marvincarino30@gmail.com">Get in touch <span>↗</span></a>
            </div>
            <div className="hero-facts">
              <div><strong>25</strong><span>Years in BPO</span></div>
              <div><strong>400</strong><span>Research records handled</span></div>
              <div><strong>100</strong><span>Files per XML batch</span></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract portfolio graphic">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-monogram">MC<span>.</span></div>
            <div className="floating-card card-top"><span className="mini-icon">✓</span><span>Quality first</span></div>
            <div className="floating-card card-bottom"><span className="mini-icon mini-blue">⌘</span><span>Process minded</span></div>
            <div className="hero-caption">DETAIL-ORIENTED<br />PROCESS-DRIVEN</div>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of focus">
          <div>DATA PROCESSING <span>✳</span> QUALITY ASSURANCE <span>✳</span> AI SOFTWARE TESTING <span>✳</span> ONLINE RESEARCH <span>✳</span> PROCESS IMPROVEMENT <span>✳</span></div>
        </div>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT</p>
            <h2>Experience built on<br /><span>accuracy and adaptability.</span></h2>
          </div>
          <div className="about-content">
            <p className="lead">
              I bring a detail-focused approach to data, quality, and digital operations.
            </p>
            <p>
              I have 25 years of experience in the BPO industry, working across data processing,
              quality inspection, research, and data entry projects. My experience includes
              converting PDF files into XML, verifying information, auditing work, testing AI
              software, and documenting requirements for automated quality checks.
            </p>
            <p>
              I adapt to different project instructions and workflows while maintaining accuracy
              and following required specifications. I also work remotely and have a reliable
              home setup with backup internet and power options.
            </p>
            <div className="principles">
              {['Clear communication', 'Accuracy & quality', 'Adaptability', 'Accountability', 'Continuous improvement'].map((item) => (
                <span key={item}><b>↗</b> {item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="dark-section" id="skills">
          <div className="section-wrap skills-layout">
            <div className="section-heading">
              <p className="eyebrow eyebrow-light">02 / CAPABILITIES</p>
              <h2>What I can<br /><span>help you with.</span></h2>
              <p className="section-intro">Practical support for teams that need dependable execution, careful checking, and organized information.</p>
            </div>
            <div className="skill-list">
              {skills.map((skill, index) => (
                <div className="skill-row" key={skill}>
                  <span className="skill-index">0{index + 1}</span>
                  <span>{skill}</span>
                  <span className="skill-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
          <div className="section-wrap tools-area" id="tools">
            <div className="tools-heading"><p className="eyebrow eyebrow-light">TOOLS I WORK WITH</p><span>Familiarity shaped by hands-on project work</span></div>
            <div className="tool-groups">
              {toolGroups.map((group) => (
                <div className="tool-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tool-tags">{group.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap experience-section" id="experience">
          <div className="section-heading">
            <p className="eyebrow">03 / PROFESSIONAL EXPERIENCE</p>
            <h2>A career shaped by<br /><span>quality and responsibility.</span></h2>
          </div>
          <div className="experience-content">
            <p className="lead">25 years of BPO experience across data and quality-focused roles.</p>
            <p>My career progression includes these roles:</p>
            <div className="career-path">
              {['Data Technician', 'Lead Data Technician', 'Lead Quality Inspector', 'Data Entry Specialist', 'AI Context Operations Specialist'].map((role, index) => (
                <div className="career-item" key={role}>
                  <span className="career-marker">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{role}</strong>
                  <span className="career-line" />
                </div>
              ))}
            </div>
            <p className="fine-print">Employer names and employment dates are not displayed because they have not been provided for this portfolio.</p>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap">
            <div className="projects-heading">
              <div className="section-heading">
                <p className="eyebrow">04 / SELECTED WORK</p>
                <h2>Projects that show<br /><span>how I work.</span></h2>
              </div>
              <p>Examples of real tasks and project activities from my experience. Each summary focuses on the work performed and the tools used.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-top"><span>{project.number}</span><span className="project-symbol">↗</span></div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-footer">
                    <p>{project.tools}</p>
                    <span>{project.detail}</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="work-note">Project descriptions are provided for professional overview. Client-confidential records, source files, and private work materials are not published.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow eyebrow-light">05 / LET'S CONNECT</p>
              <h2>Good work starts<br />with a <span>conversation.</span></h2>
              <p className="contact-copy">Available for remote opportunities in data entry, online research, data conversion, quality assurance, AI software testing, and AI operations support.</p>
            </div>
            <div className="contact-card">
              <span className="contact-label">CONTACT</span>
              <h3>Marvin Cariño</h3>
              <p>AI Operations Assistant<br />Data Entry &amp; Quality Assurance Specialist</p>
              <a href="mailto:marvincarino30@gmail.com">marvincarino30@gmail.com <span>↗</span></a>
              <a href="tel:+639308721919">Mobile: +63 930 872 1919 <span>↗</span></a>
              <a href="https://wa.me/639308721919" target="_blank" rel="noreferrer">WhatsApp: +63 930 872 1919 <span>↗</span></a>
              <a href="https://www.linkedin.com/in/marvincarino45" target="_blank" rel="noreferrer">LinkedIn: linkedin.com/in/marvincarino45 <span>↗</span></a>
              <div className="contact-divider" />
              <span className="remote-label"><i /> REMOTE OPPORTUNITIES</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">MC<span>.</span></a>
        <p>© {new Date().getFullYear()} Marvin Cariño. Professional portfolio.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
