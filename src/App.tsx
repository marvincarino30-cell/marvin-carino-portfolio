import { useEffect, useState } from 'react'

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

const experience = [
  { role: 'AI Context Operations Specialist', company: 'Kinetic Talents LLC', dates: 'May 2026 – Present', duties: [
    'Review client documents, folders, exports, and knowledge sources; maintain source inventories and identify duplicate, outdated, incomplete, conflicting, sensitive, or restricted materials.',
    'Clean spreadsheets, CSVs, and structured exports; standardize fields and prepare reliable data for upload, import, review, and system use.',
    'Apply metadata and classification standards, maintain source traceability, and structure business knowledge for AI retrieval.',
    'Prepare business documents and knowledge resources for AI use, including company snapshots, strategy briefs, playbooks, support guides, and AI rules documents.',
    'Evaluate AI assistants using benchmark questions, check source retrieval, flag hallucinations or stale information, log issues, and retest fixes.',
    'Document workflows, support automation testing, track issues, and help maintain current and useful client context libraries.'
  ]},
  { role: 'Data Entry Specialist', company: 'Infinit-O · Pasay, Philippines', dates: 'June 2022 – May 2026', duties: [
    'Research websites and capture information according to client requirements.',
    'Audit vendor-based and in-house work against client specifications, including collaboration with the Machine Learning team on process automation.',
    'Create process instructions, attend client meetings about new processes, and communicate project status to clients and team members.',
    'Monitor team progress, productivity trackers, schedules, task assignments, and project documentation.',
    'Coordinate project preparation and delivery, recheck completed work, and confirm deliverables are complete before submission.',
    'Provide project support and reinforcement to other teams when needed.'
  ]},
  { role: 'Team Leader Quality Inspector', company: 'Straive · Carmelray II, Calamba City, Laguna', dates: 'January 2006 – January 2022', duties: [
    'Led and monitored Quality Inspectors to meet productivity, accuracy, quality, and schedule requirements.',
    'Conducted team orientation and training on procedures, project instructions, and job requirements.',
    'Distributed assignments based on priorities, resolved specification questions, and escalated unresolved issues.',
    'Reviewed and maintained project instructions, communications, reports, and quality documentation.',
    'Investigated client feedback, monitored project status, and recommended cost-effective process improvements.',
    'Prepared handover reports, ensured file backups and documentation, and monitored quality programs and applicable accreditations.'
  ]},
  { role: 'Team Leader Data Technician', company: 'Straive · Carmelray II, Calamba City, Laguna', dates: 'January 2004 – January 2006', duties: [
    'Led Data Technicians in meeting productivity, accuracy, and schedule standards.',
    'Monitored data transmissions, attendance, project files, and movement of source documents between departments.',
    'Handled new projects, distributed assignments, and prepared and maintained work instructions.',
    'Coordinated project reviews, checked revised programs before production, and prepared daily team statistics.'
  ]},
  { role: 'Data Technician', company: 'Straive · Carmelray II, Calamba City, Laguna', dates: 'October 2001 – January 2004', duties: [
    'Analyzed, encoded, verified, and modified records according to job standards and client specifications.',
    'Produced accurate database outputs through careful data capture and quality checking.'
  ]}
]

const training = [
  'Data Entry 101 Training – The VA Ladder (May 5, 2026)',
  'Asana and Trello Training – The VA Ladder (May 11, 2026)',
  'Introduction to Bookkeeping – TESDA (April 24, 2026)',
  'Virtual Assistant Tools Training – The VA Ladder (April 14, 2026)',
  'Executive Assistant 101 – The VA Ladder (April 13, 2026)',
  'How to Become a Virtual Assistant – The VA Ladder (April 1, 2026)',
  'Microsoft 365 Excel: Basic, Intermediate, and Introduction to Macros – IO Learning Management System (April 21, 2026)',
  'English Proficiency Program (Speaking and Writing) – Straive (November 24, 2006)',
  'Problem Solving and Decision Making – Straive (March 22, 2007)',
  'Motivating for Results – Straive (June 15, 2012)',
  'Time and Stress Management Workshop – Straive (May 4, 2012)',
  'Effective and Proper Emails – Straive (April 20, 2012)',
  'Building Strong Customer Relations – Straive (April 27, 2012)',
  'Active Listening – Straive (June 29, 2012)',
  'Silver Program Yellow Belt – Straive (June 23, 2016)'
]

const toolGroups = [
  {
    title: 'Data entry & research',
    tools: ['Google Sheets', 'Microsoft Excel', 'Google Drive', 'Microsoft 365', 'Google Workspace', 'ChatGPT'],
  },
  {
    title: 'Software testing & AI operations',
    tools: ['GitHub', 'Supabase', 'ChatGPT', 'Claude', 'Gemini', 'Lovable', 'Perplexity', 'Jira', 'Slack', 'Gather'],
  },
  {
    title: 'Data conversion & quality control',
    tools: ['UltraEdit', 'Notepad++', 'Adobe Acrobat', 'Photoshop', 'Canva', 'FileZilla', 'WinSCP', 'Altap Salamander', 'JSON Crack', 'Zoom', 'Webex', 'Fly.io', 'Docker', 'Vector', 'Hunter.io', 'Apollo.io', 'In-house software'],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return window.localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' }
    catch { return 'light' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { window.localStorage.setItem('portfolio-theme', theme) } catch { /* storage may be unavailable */ }
  }, [theme])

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
          {['About', 'Skills', 'Experience', 'Projects', 'Training', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' mode'} aria-pressed={theme === 'dark'}>
            {theme === 'light' ? '☾ Dark' : '☀ Light'}
          </button>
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
            <p className="lead">25 years of BPO experience across AI context operations, data entry, research, data processing, and quality leadership.</p>
            <p>The roles below and their dates are taken from my detailed career record.</p>
            <div className="experience-list">
              {experience.map((job) => (
                <article className="experience-card" key={job.role + job.dates}>
                  <div className="experience-card-heading">
                    <div><h3>{job.role}</h3><p>{job.company}</p></div>
                    <span>{job.dates}</span>
                  </div>
                  <ul>{job.duties.map((duty) => <li key={duty}>{duty}</li>)}</ul>
                </article>
              ))}
            </div>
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

        <section className="additional-section section-wrap" id="training">
          <div className="section-heading">
            <p className="eyebrow">05 / PROFESSIONAL DEVELOPMENT</p>
            <h2>Training and<br /><span>education.</span></h2>
          </div>
          <div className="additional-content">
            <div><h3>Seminars &amp; training</h3><ul className="training-list">{training.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="education-card">
              <h3>Educational background</h3>
              <p><strong>Bachelor of Science in Commerce</strong><br />Major in Management<br />Colegio de San Juan de Letran–Calamba · 1997–2001</p>
              <p><strong>High School</strong><br />Colegio de San Juan de Letran–Calamba · 1993–1997</p>
              <p><strong>Elementary</strong><br />Liceo de Calamba · 1987–1993</p>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow eyebrow-light">06 / LET'S CONNECT</p>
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
